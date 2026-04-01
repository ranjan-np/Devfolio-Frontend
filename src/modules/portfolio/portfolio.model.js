import mongoose from "mongoose";

const sectionSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      required: true,
      enum: [
        "navbar",
        "hero",
        "about",
        "skills",
        "projects",
        "contact",
        "footer",
      ],
    },
    visible: {
      type: Boolean,
      default: true,
    },
    order: {
      type: Number,
      required: true,
    },
  },
  { _id: false },
);

const portfolioSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    theme: {
      type: String,
      default: "default",
    },
    layout: {
      type: String,
      default: "single-column",
    },
    sections: {
      type: [sectionSchema],
      default: [
        { type: "navbar", visible: true, order: 1 },
        { type: "hero", visible: true, order: 2 },
        { type: "about", visible: true, order: 3 },
        { type: "skills", visible: true, order: 4 },
        { type: "projects", visible: true, order: 5 },
        { type: "contact", visible: true, order: 6 },
        { type: "footer", visible: true, order: 7 },
      ],
    },
  },
  { timestamps: true },
);

export default mongoose.model("Portfolio", portfolioSchema);
