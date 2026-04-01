import Skill from "./skill.model.js";

export const getSkills = async (req, res) => {
  const data = await Skill.findOne({ userId: req.userId });
  res.json(data?.skills || []);
};

export const saveSkills = async (req, res) => {
  const doc = await Skill.findOneAndUpdate(
    { userId: req.userId },
    { userId: req.userId, skills: req.body.skills },
    { upsert: true, new: true }
  );
  res.json({ message: "Skills saved", skills: doc.skills });
};
