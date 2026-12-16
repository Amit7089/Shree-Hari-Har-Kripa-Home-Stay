
import express from "express";

import {
  createReview,
  getApprovedReviews,
  getAllReviews,
  updateReviewStatus,
  deleteReview,
} from "../controllers/reviewController.js";

import { protectAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// PUBLIC ROUTES
router.get("/", getApprovedReviews);
router.post("/", createReview);

// ADMIN ROUTES
router.get("/admin/all", protectAdmin, getAllReviews);
router.patch("/:id/status", protectAdmin, updateReviewStatus);
router.delete("/:id", protectAdmin, deleteReview);

export default router;
