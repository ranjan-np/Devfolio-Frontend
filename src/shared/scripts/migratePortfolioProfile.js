import mongoose from "mongoose";
import Portfolio from "../../modules/portfolio/portfolio.model.js";

const MONGO_URI =
  "mongodb+srv://ranjankoirala06_db_user:bztpAVKMqzrsbD91@devfolio.ruygpso.mongodb.net/devfolio?retryWrites=true&w=majority";

async function migrate() {
  try {
    await mongoose.connect(MONGO_URI);

    const result = await Portfolio.updateMany(
      { profile: { $exists: false } },
      {
        $set: {
          profile: {
            name: "",
            headline: "",
            bio: "",
            location: "",
            avatar: "",
            socialLinks: {
              github: "",
              linkedin: "",
              twitter: "",
              website: "",
            },
          },
        },
      }
    );

    console.log("Migration completed");
    console.log("Documents updated:", result.modifiedCount);

    process.exit();
  } catch (error) {
    console.error("Migration error:", error);
    process.exit(1);
  }
}

migrate();