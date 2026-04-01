import { Router } from "express";

import authRoutes from "../modules/auth/auth.routes.js";
// import userRoutes from "../modules/user/user.routes.js";
import profileRoutes from "../modules/profile/profile.routes.js";
import portfolioRoutes from "../modules/portfolio/portfolio.routes.js";
import projectRoutes from "../modules/project/project.routes.js";
import skillRoutes from "../modules/skill/skill.routes.js";
import devlogRoutes from "../modules/devlog/devlog.routes.js";
import snippetRoutes from "../modules/snippet/snippet.routes.js";
// import resumeRoutes from "../modules/resume/resume.routes.js";
import progressRoutes from "../modules/progress/progress.routes.js";
// import dashboardRoutes from "../modules/dashboard/dashboard.routes.js";
// import adminRoutes from "../modules/admin/admin.routes.js";

const router = Router();

router.use("/auth", authRoutes);
// router.use("/users", userRoutes);
router.use("/profile", profileRoutes);
router.use("/portfolio", portfolioRoutes);
router.use("/projects", projectRoutes);
router.use("/skills", skillRoutes);
router.use("/devlogs", devlogRoutes);
router.use("/snippets", snippetRoutes);
// router.use("/resume", resumeRoutes);
router.use("/progress", progressRoutes);
// router.use("/dashboard", dashboardRoutes);
// router.use("/admin", adminRoutes);

export default router;

// Your endpoints become:
// POST   /api/v1/auth/register
// GET    /api/v1/devlogs
// POST   /api/v1/projects
// GET    /api/v1/portfolio/:username
