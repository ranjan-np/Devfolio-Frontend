import express from "express";
import { getSkills, saveSkills } from "./skill.controller.js";
import { protect } from "../../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/", protect, getSkills);
router.put("/", protect, saveSkills);

export default router;
