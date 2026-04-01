import User from "../user/user.model.js";

export const findOrCreateOAuthUser = async ({
  email,
  username,
  provider,
  providerId,
}) => {
  let user = await User.findOne({
    oauthProvider: provider,
    oauthId: providerId,
  });

  if (user) return user;

  user = await User.findOne({ email });

  if (user) {
    user.oauthProvider = provider;
    user.oauthId = providerId;

    if (!user.username && username) {
      user.username = username.toLowerCase();
    }

    await user.save();
    return user;
  }

  let normalizedUsername = username.toLowerCase();

  const existing = await User.findOne({ username: normalizedUsername });

  if (existing) {
    normalizedUsername = `${normalizedUsername}_${Date.now()}`;
  }

  user = await User.create({
    email,
    username: normalizedUsername,
    oauthProvider: provider,
    oauthId: providerId,
  });

  return user;
};
