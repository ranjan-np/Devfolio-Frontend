import passport from "passport";
import { Strategy as GitHubStrategy } from "passport-github2";
import { findOrCreateOAuthUser } from "../modules/auth/oauth.service.js";
import Portfolio from "../modules/portfolio/portfolio.model.js";

passport.use(
  new GitHubStrategy(
    {
      clientID: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
      callbackURL: `${process.env.BACKEND_URL}/api/v1/auth/github/callback`,
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const user = await findOrCreateOAuthUser({
          email: profile.emails?.[0]?.value ?? null,
          username: profile.username,
          provider: "github",
          providerId: profile.id,
        });

        const existingPortfolio = await Portfolio.findOne({ userId: user._id });

        if (!existingPortfolio) {
          await Portfolio.create({
            userId: user._id,
          });
        }

        return done(null, user);
      } catch (err) {
        return done(err, null);
      }
    },
  ),
);
