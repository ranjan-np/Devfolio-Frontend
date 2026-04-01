import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../user/user.model.js";

export const registerUser = async (email, username, password) => {

  const normalizedUsername = username.toLowerCase();
  
  const existingEmail = await User.findOne({ email });
  if (existingEmail) throw new Error("email already taken");

  const existingUsername = await User.findOne({ username });
  if (existingUsername) throw new Error("username already taken");

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ email, username: normalizedUsername, passwordHash });

  return user;
};

export const loginUser = async (email, password) => {
  const user = await User.findOne({ email });
  if (!user) throw new Error("Invalid credentials");

  const match = await bcrypt.compare(password, user.passwordHash);
  if (!match) throw new Error("Invalid credentials");

  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

  return {
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
    },
    token,
  };
};
