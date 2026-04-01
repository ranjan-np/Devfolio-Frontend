import express from "express";
import {
  createDevLog,
  getMyDevLogs,
  getDevLogById,
  updateDevLog,
  deleteDevLog,
} from "./devlog.controller.js";
import { protect } from "../../middlewares/auth.middleware.js";

const router = express.Router();

router.use(protect); // everything below is protected

router.post("/", createDevLog);
router.get("/", getMyDevLogs);
router.get("/:id", getDevLogById);
router.put("/:id", updateDevLog);
router.delete("/:id", deleteDevLog);

export default router;
