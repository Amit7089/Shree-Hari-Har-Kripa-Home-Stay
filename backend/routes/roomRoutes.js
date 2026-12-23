import express from "express";

import {
  createRoom,
  getAvailableRooms,
  getSingleRoom,
  getAllRoomsAdmin,
  updateRoom,
  deleteRoom,
} from "../controllers/roomController.js";

import { uploadRoomImages } from "../controllers/roomImageController.js";
import upload from "../middleware/uploadMiddleware.js";
import { protectAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public Routes
router.get("/", getAvailableRooms);
router.get("/:id", getSingleRoom);

// Protected Admin Routes
router.get("/admin/all", protectAdmin, getAllRoomsAdmin);

// Upload images to Cloudinary
router.post(
  "/upload",
  protectAdmin,
  upload.array("images", 10),
  uploadRoomImages
);

// Room CRUD
router.post("/", protectAdmin, createRoom);
router.put("/:id", protectAdmin, updateRoom);
router.delete("/:id", protectAdmin, deleteRoom);

export default router;