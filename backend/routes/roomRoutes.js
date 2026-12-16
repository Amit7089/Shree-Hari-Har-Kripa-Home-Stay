
import express from "express";

import {
  createRoom,
  getAvailableRooms,
  getSingleRoom,
  getAllRoomsAdmin,
  updateRoom,
  deleteRoom,
} from "../controllers/roomController.js";

import { protectAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public Routes
router.get("/", getAvailableRooms);
router.get("/:id", getSingleRoom);

// Protected Admin Routes
router.get("/admin/all", protectAdmin, getAllRoomsAdmin);
router.post("/", protectAdmin, createRoom);
router.put("/:id", protectAdmin, updateRoom);
router.delete("/:id", protectAdmin, deleteRoom);

export default router;
