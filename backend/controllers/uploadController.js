import cloudinary from "../config/cloudinary.js";
import AppError from "../utils/AppError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const uploadImage = asyncHandler(async (req, res) => {
  if (!req.body.image) throw new AppError("Image data is required", 400);
  if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
    throw new AppError("Cloudinary credentials are not configured", 503);
  }
  const result = await cloudinary.uploader.upload(req.body.image, { folder: "foodies" });
  res.status(201).json({ success: true, url: result.secure_url, publicId: result.public_id });
});
