const mongoose = require("mongoose");

const progressSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      enum: ["Frontend", "Backend", "Database", "DevOps", "Other"],
      required: true,
    },

    level: {
      type: String,
      enum: ["Beginner", "Intermediate", "Advanced", "Proficient"],
      default: "Beginner",
    },

    firstLearnedAt: {
      type: Date,
    },

    lastPracticedAt: {
      type: Date,
    },

    relatedDevLogs: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "DevLog",
      },
    ],

    relatedSnippets: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Snippet",
      },
    ],

    relatedProjects: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Project",
      },
    ],

    notes: {
      type: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Skill", progressSchema);