
import express from "express";

import {
  createBooking,
  getAllBookings,
  updateBookingStatus,
} from "../controllers/bookingController.js";

import { protectAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public route
router.post("/", createBooking);

// Protected admin routes
router.get("/", protectAdmin, getAllBookings);
router.patch("/:id/status", protectAdmin, updateBookingStatus);

export default router;
