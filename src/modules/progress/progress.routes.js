import express from "express";
import { getDashboardProgress } from "./progress.controller.js";
import { protect } from "../../middlewares/auth.middleware.js";

const router = express.Router();

// 🔐 everything below is protected
router.use(protect);

router.get("/", getDashboardProgress);

export default router;