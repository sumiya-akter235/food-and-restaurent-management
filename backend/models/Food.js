import mongoose from "mongoose";

const foodSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, minlength: 2, maxlength: 100 },
  description: { type: String, required: true, maxlength: 1000 },
  category: { type: String, required: true, enum: ["Burger", "Pizza", "Pasta", "Rice", "Drinks", "Dessert", "Other"] },
  price: { type: Number, required: true, min: 1 },
  image: { type: String, required: true },
  status: { type: String, enum: ["available", "unavailable"], default: "available" },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true });

foodSchema.index({ name: "text", description: "text" });
export default mongoose.model("Food", foodSchema);
