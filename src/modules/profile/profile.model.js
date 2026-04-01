import mongoose from "mongoose";

const profileSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", unique: true },
    profileInfo: {
      profileImg: String,
      fullName: String,
      professionalTitle: String,
      bio: String,
      location: String,
    },
    contactAndSocialLinks: {
      email: String,
      website: String,
      github: String,
      linkedIn: String,
      twitter: String,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Profile", profileSchema);
