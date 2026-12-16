
import multer from "multer";

const allowedMimeTypes = [
  "image/jpeg",
  "image/png",
  "application/pdf",
];

const storage = multer.memoryStorage();

const upload = multer({
  storage,

  limits: {
    fileSize: 5 * 1024 * 1024, // 5 MB per file
    files: 2,
  },

  fileFilter: (req, file, cb) => {
    if (!allowedMimeTypes.includes(file.mimetype)) {
      return cb(
        new Error("Only JPG, PNG and PDF documents are allowed.")
      );
    }

    cb(null, true);
  },
});

const verifyFileSignature = (file) => {
  const buffer = file.buffer;

  if (!buffer || buffer.length < 4) return false;

  if (file.mimetype === "image/jpeg") {
    return (
      buffer[0] === 0xff &&
      buffer[1] === 0xd8 &&
      buffer[2] === 0xff
    );
  }

  if (file.mimetype === "image/png") {
    return buffer
      .subarray(0, 8)
      .equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  }

  if (file.mimetype === "application/pdf") {
    return buffer.subarray(0, 5).toString() === "%PDF-";
  }

  return false;
};

const uploadFields = upload.fields([
  { name: "front", maxCount: 1 },
  { name: "back", maxCount: 1 },
]);

export const uploadGuestDocuments = (req, res, next) => {
  uploadFields(req, res, (error) => {
    if (error) {
      return res.status(400).json({
        success: false,
        message: error.message || "Document upload failed.",
      });
    }

    const files = Object.values(req.files || {}).flat();

    const invalidFile = files.find(
      (file) => !verifyFileSignature(file)
    );

    if (invalidFile) {
      return res.status(400).json({
        success: false,
        message: "File content does not match its file type.",
      });
    }

    next();
  });
};
