import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import AppError from "../utils/AppError.js";

const makeToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || "7d" });

export async function registerUser(data) {
  const exists = await User.findOne({ email: data.email });
  if (exists) throw new AppError("Email already registered", 409);
  const password = await bcrypt.hash(data.password, 12);
  const user = await User.create({ name: data.name, email: data.email, password, phone: data.phone || "" });
  return { user, token: makeToken(user._id) };
}
export async function loginUser(email, password) {
  const user = await User.findOne({ email }).select("+password");
  if (!user || !(await bcrypt.compare(password, user.password))) throw new AppError("Incorrect email or password", 401);
  return { user, token: makeToken(user._id) };
}
