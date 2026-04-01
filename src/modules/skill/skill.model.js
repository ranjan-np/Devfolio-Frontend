import mongoose from "mongoose";

const skillSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", unique: true },
  skills: [String],
});

export default mongoose.model("Skill", skillSchema);
