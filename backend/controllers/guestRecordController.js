
import mongoose from "mongoose";
import Booking from "../models/Booking.js";
import GuestRecord from "../models/GuestRecord.js";

import {
  saveEncryptedDocument,
  getDecryptedDocument,
  deleteEncryptedDocument,
} from "../utils/secureDocumentStorage.js";

const allowedFields = [
  "fullName",
  "age",
  "gender",
  "nationality",
  "country",
  "phone",
  "email",
  "address",
  "city",
  "state",
  "pincode",
  "idProofType",
  "idLastFour",
  "ownerNotes",
];

const getUploadedFile = (req, field) =>
  req.files?.[field]?.[0] || null;

const cleanupFiles = async (fileIds) => {
  await Promise.allSettled(
    fileIds.filter(Boolean).map(deleteEncryptedDocument)
  );
};

const escapeRegex = (value) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// CREATE GUEST RECORD
export const createGuestRecord = async (req, res) => {
  const savedFileIds = [];

  try {
    const {
      bookingId,
      fullName,
      age,
      gender,
      nationality,
      country,
      phone,
      email,
      address,
      city,
      state,
      pincode,
      idProofType,
      idLastFour,
      ownerNotes,
    } = req.body;

    if (!bookingId || !fullName || age === undefined || !gender || !idProofType) {
      return res.status(400).json({
        success: false,
        message: "Booking ID, name, age, gender and ID proof type are required.",
      });
    }

    if (!Number.isInteger(Number(age)) || Number(age) < 0 || Number(age) > 120) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid guest age.",
      });
    }

    if (!["Male", "Female", "Other"].includes(gender)) {
      return res.status(400).json({
        success: false,
        message: "Invalid gender.",
      });
    }

    const booking = await Booking.findOne({
      bookingId: bookingId.trim(),
    }).select("_id bookingId");

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found.",
      });
    }

    const frontFile = getUploadedFile(req, "front");
    const backFile = getUploadedFile(req, "back");

    if (!frontFile) {
      return res.status(400).json({
        success: false,
        message: "Front side of ID proof is required.",
      });
    }

    const frontFileId = await saveEncryptedDocument(frontFile);
    savedFileIds.push(frontFileId);

    let backFileId = null;

    if (backFile) {
      backFileId = await saveEncryptedDocument(backFile);
      savedFileIds.push(backFileId);
    }

    const guest = await GuestRecord.create({
      booking: booking._id,
      bookingId: booking.bookingId,

      fullName,
      age: Number(age),
      gender,
      nationality: nationality || "Indian",
      country: country || "India",
      phone,
      email,
      address,
      city,
      state,
      pincode,

      idProofType,
      idLastFour,
      ownerNotes,

      documents: {
        frontFileId,
        backFileId,
      },

      registeredBy:
        req.admin?.email ||
        req.admin?.id ||
        req.admin?.sub ||
        "admin",
    });

    return res.status(201).json({
      success: true,
      message: "Guest registered successfully.",
      guest,
    });
  } catch (error) {
    await cleanupFiles(savedFileIds);

    console.error("Create guest record error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to register guest.",
    });
  }
};

// GET ALL GUEST RECORDS WITH SEARCH AND PAGINATION
export const getAllGuestRecords = async (req, res) => {
  try {
    const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
    const limit = Math.min(
      100,
      Math.max(1, Number.parseInt(req.query.limit, 10) || 20)
    );

    const search = String(req.query.search || "").trim();

    const filter = {};

    if (search) {
      const safeSearch = escapeRegex(search);

      filter.$or = [
        { fullName: { $regex: safeSearch, $options: "i" } },
        { bookingId: { $regex: safeSearch, $options: "i" } },
        { phone: { $regex: safeSearch, $options: "i" } },
      ];
    }

    const [guests, total] = await Promise.all([
      GuestRecord.find(filter)
        .select("-documents.frontFileId -documents.backFileId")
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),

      GuestRecord.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      guests,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Get guest records error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch guest records.",
    });
  }
};

// GET SINGLE GUEST RECORD
export const getGuestRecordById = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid guest record ID.",
      });
    }

    const guest = await GuestRecord.findById(req.params.id)
      .select("-documents.frontFileId -documents.backFileId")
      .lean();

    if (!guest) {
      return res.status(404).json({
        success: false,
        message: "Guest record not found.",
      });
    }

    return res.status(200).json({
      success: true,
      guest,
    });
  } catch (error) {
    console.error("Get guest record error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch guest record.",
    });
  }
};

// VIEW / DOWNLOAD DECRYPTED ID DOCUMENT
export const viewGuestDocument = async (req, res) => {
  try {
    const { id, side } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid guest record ID.",
      });
    }

    if (!["front", "back"].includes(side)) {
      return res.status(400).json({
        success: false,
        message: "Invalid document side.",
      });
    }

    const guest = await GuestRecord.findById(id).select("documents");

    if (!guest) {
      return res.status(404).json({
        success: false,
        message: "Guest record not found.",
      });
    }

    const fileId =
      side === "front"
        ? guest.documents?.frontFileId
        : guest.documents?.backFileId;

    if (!fileId) {
      return res.status(404).json({
        success: false,
        message: "Document not found.",
      });
    }

    const document = await getDecryptedDocument(fileId);

    if (!document) {
      return res.status(404).json({
        success: false,
        message: "Stored document not found.",
      });
    }

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "application/pdf",
    ];

    if (!allowedTypes.includes(document.mimeType)) {
      return res.status(415).json({
        success: false,
        message: "Unsupported document type.",
      });
    }

    res.set({
      "Content-Type": document.mimeType,
      "Content-Length": document.buffer.length,
      "Content-Disposition": "inline",
      "Cache-Control": "private, no-store, no-cache, must-revalidate",
      Pragma: "no-cache",
      "X-Content-Type-Options": "nosniff",
      "Cross-Origin-Resource-Policy": "same-origin",
    });

    return res.status(200).send(document.buffer);
  } catch (error) {
    console.error("View guest document error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to open guest document.",
    });
  }
};

// UPDATE GUEST RECORD
export const updateGuestRecord = async (req, res) => {
  const newFileIds = [];

  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid guest record ID.",
      });
    }

    const guest = await GuestRecord.findById(req.params.id);

    if (!guest) {
      return res.status(404).json({
        success: false,
        message: "Guest record not found.",
      });
    }

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        guest[field] = req.body[field];
      }
    }

    if (req.body.age !== undefined) {
      const age = Number(req.body.age);

      if (!Number.isInteger(age) || age < 0 || age > 120) {
        return res.status(400).json({
          success: false,
          message: "Please enter a valid guest age.",
        });
      }

      guest.age = age;
    }

    if (req.body.gender !== undefined &&
        !["Male", "Female", "Other"].includes(req.body.gender)) {
      return res.status(400).json({
        success: false,
        message: "Invalid gender.",
      });
    }

    const oldFileIds = [];
    const frontFile = getUploadedFile(req, "front");
    const backFile = getUploadedFile(req, "back");

    if (frontFile) {
      const newId = await saveEncryptedDocument(frontFile);
      newFileIds.push(newId);

      if (guest.documents?.frontFileId) {
        oldFileIds.push(guest.documents.frontFileId);
      }

      guest.documents.frontFileId = newId;
    }

    if (backFile) {
      const newId = await saveEncryptedDocument(backFile);
      newFileIds.push(newId);

      if (guest.documents?.backFileId) {
        oldFileIds.push(guest.documents.backFileId);
      }

      guest.documents.backFileId = newId;
    }

    await guest.save();

    await cleanupFiles(oldFileIds);

    return res.status(200).json({
      success: true,
      message: "Guest record updated successfully.",
      guest,
    });
  } catch (error) {
    await cleanupFiles(newFileIds);

    console.error("Update guest record error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update guest record.",
    });
  }
};

// DELETE GUEST RECORD AND ITS DOCUMENTS
export const deleteGuestRecord = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid guest record ID.",
      });
    }

    const guest = await GuestRecord.findById(req.params.id);

    if (!guest) {
      return res.status(404).json({
        success: false,
        message: "Guest record not found.",
      });
    }

    const fileIds = [
      guest.documents?.frontFileId,
      guest.documents?.backFileId,
    ];

    await guest.deleteOne();
    await cleanupFiles(fileIds);

    return res.status(200).json({
      success: true,
      message: "Guest record and its documents deleted successfully.",
    });
  } catch (error) {
    console.error("Delete guest record error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to delete guest record.",
    });
  }
};
