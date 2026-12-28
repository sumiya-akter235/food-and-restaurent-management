import { registerUser, loginUser } from "../services/authService.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const safeUser = (user) => ({ id: user._id, name: user.name, email: user.email, role: user.role, phone: user.phone });
const cookieOptions = { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", maxAge: 7 * 24 * 60 * 60 * 1000 };

export const register = asyncHandler(async (req, res) => {
  const { user, token } = await registerUser(req.body);
  res.cookie("token", token, cookieOptions).status(201).json({ success: true, user: safeUser(user), token });
});
export const login = asyncHandler(async (req, res) => {
  const { user, token } = await loginUser(req.body.email, req.body.password);
  res.cookie("token", token, cookieOptions).json({ success: true, user: safeUser(user), token });
});
export const logout = asyncHandler(async (req, res) => {
  res.clearCookie("token", { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production" });
  res.json({ success: true, message: "Logged out. Clear the client token as well." });
});
export const me = asyncHandler(async (req, res) => res.json({ success: true, user: safeUser(req.user) }));
