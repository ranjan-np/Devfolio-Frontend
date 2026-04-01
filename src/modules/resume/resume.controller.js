import Resume from "./resume.model.js";

export const getResume = async (req, res) => {
  const doc = await Resume.findOne({ userId: req.userId });
  res.json(doc?.resume || "");
};

export const saveResume = async (req, res) => {
  const doc = await Resume.findOneAndUpdate(
    { userId: req.userId },
    { userId: req.userId, resume: req.body.resume },
    { upsert: true, new: true }
  );
  res.json({ message: "Resume saved", resume: doc.resume });
};
