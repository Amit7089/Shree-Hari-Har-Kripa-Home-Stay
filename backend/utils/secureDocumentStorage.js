
import mongoose from "mongoose";
import { GridFSBucket, ObjectId } from "mongodb";
import crypto from "crypto";
import { Readable } from "stream";

const getEncryptionKey = () => {
  const key = process.env.GUEST_DOCUMENT_ENCRYPTION_KEY;

  if (!key || !/^[a-fA-F0-9]{64}$/.test(key)) {
    throw new Error(
      "GUEST_DOCUMENT_ENCRYPTION_KEY must be a valid 64-character hex key."
    );
  }

  return Buffer.from(key, "hex");
};

const getBucket = () => {
  const db = mongoose.connection.db;

  if (!db) {
    throw new Error("MongoDB connection is not ready.");
  }

  return new GridFSBucket(db, {
    bucketName: "guestDocuments",
  });
};

// Encrypt file using AES-256-GCM
const encryptBuffer = (buffer) => {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv(
    "aes-256-gcm",
    getEncryptionKey(),
    iv
  );

  const encrypted = Buffer.concat([
    cipher.update(buffer),
    cipher.final(),
  ]);

  const authTag = cipher.getAuthTag();

  return {
    buffer: encrypted,
    metadata: {
      encryption: "aes-256-gcm",
      iv: iv.toString("hex"),
      authTag: authTag.toString("hex"),
    },
  };
};

// Decrypt encrypted file
const decryptBuffer = (buffer, metadata) => {
  if (
    metadata?.encryption !== "aes-256-gcm" ||
    !metadata?.iv ||
    !metadata?.authTag
  ) {
    throw new Error("Invalid encrypted document metadata.");
  }

  const decipher = crypto.createDecipheriv(
    "aes-256-gcm",
    getEncryptionKey(),
    Buffer.from(metadata.iv, "hex")
  );

  decipher.setAuthTag(Buffer.from(metadata.authTag, "hex"));

  return Buffer.concat([
    decipher.update(buffer),
    decipher.final(),
  ]);
};

// Save encrypted document in private GridFS
export const saveEncryptedDocument = async (file) => {
  if (!file?.buffer || !Buffer.isBuffer(file.buffer)) {
    throw new Error("Invalid file.");
  }

  const { buffer, metadata } = encryptBuffer(file.buffer);
  const bucket = getBucket();

  const fileId = new ObjectId();

  await new Promise((resolve, reject) => {
    const uploadStream = bucket.openUploadStreamWithId(
      fileId,
      `guest-${crypto.randomUUID()}.enc`,
      {
        metadata: {
          ...metadata,
          originalMimeType: file.mimetype,
          originalSize: file.size,
        },
      }
    );

    Readable.from(buffer)
      .pipe(uploadStream)
      .on("error", reject)
      .on("finish", resolve);
  });

  return fileId;
};

// Read and decrypt document
export const getDecryptedDocument = async (fileId) => {
  if (!ObjectId.isValid(String(fileId))) {
    throw new Error("Invalid document ID.");
  }

  const bucket = getBucket();
  const id = new ObjectId(String(fileId));

  const files = await bucket.find({ _id: id }).toArray();

  if (!files.length) {
    return null;
  }

  const fileInfo = files[0];

  if (fileInfo.metadata?.encryption !== "aes-256-gcm") {
    throw new Error("Document encryption metadata is invalid.");
  }

  const chunks = [];

  await new Promise((resolve, reject) => {
    bucket.openDownloadStream(id)
      .on("data", (chunk) => chunks.push(chunk))
      .on("error", reject)
      .on("end", resolve);
  });

  const encryptedBuffer = Buffer.concat(chunks);
  const decryptedBuffer = decryptBuffer(
    encryptedBuffer,
    fileInfo.metadata
  );

  return {
    buffer: decryptedBuffer,
    mimeType: fileInfo.metadata.originalMimeType,
    size: fileInfo.metadata.originalSize,
  };
};

// Permanently delete document and its GridFS chunks
export const deleteEncryptedDocument = async (fileId) => {
  if (!ObjectId.isValid(String(fileId))) {
    return;
  }

  const bucket = getBucket();

  try {
    await bucket.delete(new ObjectId(String(fileId)));
  } catch (error) {
    if (error.code !== 26) {
      throw error;
    }
  }
};
