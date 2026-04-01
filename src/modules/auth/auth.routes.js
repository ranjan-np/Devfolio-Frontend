import express from "express";
import jwt from "jsonwebtoken";
import { register, login, getMe } from "./auth.controller.js";
import passport from "passport";
import { protect } from "../../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", protect, getMe);

// GITHUB LOGIN
router.get(
  "/github",
  passport.authenticate("github", { scope: ["user:email"] })
);

// GITHUB CALLBACK
router.get(
  "/github/callback",
  passport.authenticate("github", { session: false }),
  (req, res) => {

    const token = jwt.sign(
      { userId: req.user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.redirect(
      `${process.env.FRONTEND_URL}/oauth-success?token=${token}`
    );
  }
);

export default router;
