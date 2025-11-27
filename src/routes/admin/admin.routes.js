import express from "express";
import { getAdminDashboardData } from "../../controller/admin/adminDashboard.controller.js";
import { verifyToken } from "../../middleware/auth.middleware.js";

const router = express.Router();

router.get("/dashboard", verifyToken, getAdminDashboardData);

export default router;
