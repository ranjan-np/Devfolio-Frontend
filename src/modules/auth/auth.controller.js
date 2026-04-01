import * as authService from "./auth.service.js";
import Portfolio from "../portfolio/portfolio.model.js";
import User from "../user/user.model.js";

export const register = async (req, res) => {
  try {
    const user = await authService.registerUser(
      req.body.email,
      req.body.username,
      req.body.password,
    );

    await Portfolio.create({
      userId: user._id,
    });

    res.status(201).json({
      message: "Registration successful",
      user: {
        id: user._id,
        email: user.email,
      },
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const login = async (req, res) => {
  console.log(req.body);
  try {
    const user = await authService.loginUser(req.body.email, req.body.password);
    res.status(200).json({
      message: "Login successful",
      ...user,
    });
  } catch (err) {
    console.log("LOGIN ERROR:", err.message);
    res.status(400).json({ message: err.message });
  }
};

export const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select(
      "_id username email"
    );

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      id: user._id,
      username: user.username,
      email: user.email,
    });
  } catch (err) {
    console.log("Get me error", err);
    res.status(500).json({ message: "Server error" });
  }
};
