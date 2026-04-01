import Snippet from "./snippet.model.js";

// CREATE
export const createSnippet = async (req, res) => {
  try {
    const snippet = await Snippet.create({
      userId: req.userId,
      title: req.body.title,
      code: req.body.code,
      language: req.body.language,
      tags: req.body.tags || [],
    });

    res.status(201).json(snippet);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// READ (all user snippets)
export const getMySnippets = async (req, res) => {
  const snippets = await Snippet.find({ userId: req.userId }).sort({
    createdAt: -1,
  });

  res.json(snippets);
};

// READ (single snippet)
export const getSnippetById = async (req, res) => {
  const snippet = await Snippet.findOne({
    _id: req.params.id,
    userId: req.userId,
  });

  if (!snippet) {
    return res.status(404).json({ message: "Snippet not found" });
  }

  res.json(snippet);
};

// UPDATE
export const updateSnippet = async (req, res) => {
  const snippet = await Snippet.findOneAndUpdate(
    { _id: req.params.id, userId: req.userId },
    req.body,
    { new: true }
  );

  if (!snippet) {
    return res.status(404).json({ message: "Snippet not found" });
  }

  res.json(snippet);
};

// DELETE
export const deleteSnippet = async (req, res) => {
  const snippet = await Snippet.findOneAndDelete({
    _id: req.params.id,
    userId: req.userId,
  });

  if (!snippet) {
    return res.status(404).json({ message: "Snippet not found" });
  }

  res.json({ message: "Snippet deleted" });
};
