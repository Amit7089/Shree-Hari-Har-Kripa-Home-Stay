
import express from "express";

import { adminLogin } from "../controllers/adminController.js";
import { getDashboardStats } from "../controllers/dashboardController.js";
import { protectAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public Admin Login
router.post("/login", adminLogin);

// Protected Admin Dashboard
router.get("/dashboard", protectAdmin, getDashboardStats);

export default router;
