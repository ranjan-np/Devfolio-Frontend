import Project from "./project.model.js";

/* CREATE */
export const createProject = async (req, res) => {
  const project = await Project.create({
    ...req.body,
    userId: req.userId,
  });

  res.status(201).json(project);
};

/* READ (current user's projects) */
export const getMyProjects = async (req, res) => {
  const projects = await Project.find({ userId: req.userId }).sort({
    createdAt: -1,
  });

  res.json(projects);
};

/* READ ONE (owner only) */
export const getProjectById = async (req, res) => {
  const project = await Project.findOne({
    _id: req.params.id,
    userId: req.userId,
  });

  if (!project) {
    return res.status(404).json({ message: "Project not found" });
  }

  res.json(project);
};

/* UPDATE */
export const updateProject = async (req, res) => {
  const project = await Project.findOneAndUpdate(
    { _id: req.params.id, userId: req.userId },
    req.body,
    { new: true }
  );

  if (!project) {
    return res.status(404).json({ message: "Project not found" });
  }

  res.json(project);
};

/* DELETE */
export const deleteProject = async (req, res) => {
  const project = await Project.findOneAndDelete({
    _id: req.params.id,
    userId: req.userId,
  });

  if (!project) {
    return res.status(404).json({ message: "Project not found" });
  }

  res.json({ message: "Project deleted" });
};
