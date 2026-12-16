
import express from "express";

import { protectAdmin } from "../middleware/authMiddleware.js";
import { uploadGuestDocuments } from "../middleware/uploadGuestDocument.js";

import {
  createGuestRecord,
  getAllGuestRecords,
  getGuestRecordById,
  viewGuestDocument,
  updateGuestRecord,
  deleteGuestRecord,
} from "../controllers/guestRecordController.js";

const router = express.Router();

// Every endpoint requires admin authentication
router.use(protectAdmin);

// Create guest with ID documents
router.post(
  "/",
  uploadGuestDocuments,
  createGuestRecord
);

// Search and list guest records
router.get("/", getAllGuestRecords);

// Get one guest record
router.get("/:id", getGuestRecordById);

// View encrypted ID proof after admin authentication
router.get("/:id/document/:side", viewGuestDocument);

// Update guest details and optionally replace documents
router.patch(
  "/:id",
  uploadGuestDocuments,
  updateGuestRecord
);

// Delete guest and associated documents
router.delete("/:id", deleteGuestRecord);

export default router;
