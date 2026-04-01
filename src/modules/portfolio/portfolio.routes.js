import express from "express";
import {
  getMyPortfolio,
  updateMyPortfolio,
  getPublicPortfolio,
} from "./portfolio.controller.js";
import { protect } from "../../middlewares/auth.middleware.js";

const router = express.Router();

// 🔒 Protected routes
router.get("/me", protect, getMyPortfolio);
router.put("/me", protect, updateMyPortfolio);

// 🌍 Public route LAST
router.get("/:username", getPublicPortfolio);

export default router;