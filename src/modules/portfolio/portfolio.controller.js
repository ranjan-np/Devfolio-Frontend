import User from "../user/user.model.js";

import Portfolio from "./portfolio.model.js";
import Project from "../project/project.model.js";
import Skill from "../skill/skill.model.js";
import Profile from "../profile/profile.model.js";

/* ============================= */
/* 🔒 GET My Portfolio Config    */
/* ============================= */
export const getMyPortfolio = async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({
      userId: req.userId,
    });

    res.json(portfolio);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

/* ============================= */
/* 🔒 UPDATE My Portfolio Config */
/* ============================= */
export const updateMyPortfolio = async (req, res) => {
  try {
    const portfolio = await Portfolio.findOneAndUpdate(
      { userId: req.userId },
      req.body,
      { new: true },
    );

    res.json(portfolio);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

/* ============================= */
/* 🌍 GET Public Portfolio       */
/* ============================= */
export const getPublicPortfolio = async (req, res) => {
  try {
    const { username } = req.params;

    const user = await User.findOne({ username });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const profile = await Profile.findOne({ userId: user._id });
    const portfolio = await Portfolio.findOne({ userId: user._id });
    const skills = await Skill.findOne({ userId: user._id });
    const projects = await Project.find({ userId: user._id });

    res.json({
      profile: profile || {},
      skills: skills || { skills: [] },
      projects: projects || [],
      config: portfolio || {},
    });
  } catch (error) {
    console.log("public portfolio error", error);
    res.status(500).json({ message: "Server Error" });
  }
};
