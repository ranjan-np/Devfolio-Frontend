import DevLog from "./devlog.model.js";

// CREATE
export const createDevLog = async (req, res) => {
  try {
    const devlog = await DevLog.create({
      userId: req.userId,
      title: req.body.title,
      content: req.body.content,
      tags: req.body.tags || [],
    });
    console.log(devlog);
    res.status(201).json(devlog);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// READ (all user's devlogs)
export const getMyDevLogs = async (req, res) => {
  const devlogs = await DevLog.find({ userId: req.userId }).sort({
    createdAt: -1,
  });

  res.json(devlogs);
};

// READ (single devlog)
export const getDevLogById = async (req, res) => {
  const devlog = await DevLog.findOne({
    _id: req.params.id,
    userId: req.userId,
  });

  if (!devlog) {
    return res.status(404).json({ message: "DevLog not found" });
  }

  res.json(devlog);
};

// UPDATE
export const updateDevLog = async (req, res) => {
  const devlog = await DevLog.findOneAndUpdate(
    { _id: req.params.id, userId: req.userId },
    req.body,
    { new: true }
  );

  if (!devlog) {
    return res.status(404).json({ message: "DevLog not found" });
  }

  res.json(devlog);
};

// DELETE
export const deleteDevLog = async (req, res) => {
  const devlog = await DevLog.findOneAndDelete({
    _id: req.params.id,
    userId: req.userId,
  });

  if (!devlog) {
    return res.status(404).json({ message: "DevLog not found" });
  }

  res.json({ message: "DevLog deleted" });
};
