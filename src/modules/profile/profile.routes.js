import express from "express";
import {
  getProfile,
  upsertProfile,
} from "./profile.controller.js";
import { protect } from "../../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/", protect, getProfile);
router.put("/", protect, upsertProfile);

export default router;
