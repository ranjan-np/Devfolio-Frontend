import Profile from "./profile.model.js";

export const getProfile = async (req, res) => {
  const profile = await Profile.findOne({ userId: req.userId });
  res.json(profile || null);
};

export const upsertProfile = async (req, res) => {
  const profile = await Profile.findOneAndUpdate(
    { userId: req.userId },
    { ...req.body, userId: req.userId },
    { upsert: true, new: true }
  );
  res.json({ message: "Profile saved", profile });
};
