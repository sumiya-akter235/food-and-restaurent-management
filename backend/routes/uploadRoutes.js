import { Router } from "express";
import { uploadImage } from "../controllers/uploadController.js";
import { protect, adminOnly } from "../middleware/auth.js";
const router = Router();
router.post("/", protect, adminOnly, uploadImage);
export default router;
