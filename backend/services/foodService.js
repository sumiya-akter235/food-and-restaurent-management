import Food from "../models/Food.js";
import AppError from "../utils/AppError.js";

export async function listFoods(query) {
  const filter = {};
  if (query.keyword) filter.$text = { $search: query.keyword };
  if (query.category && query.category !== "all") filter.category = query.category;
  if (query.status && query.status !== "all") filter.status = query.status;
  const price = {};
  if (query.minPrice !== undefined && query.minPrice !== "") price.$gte = Number(query.minPrice);
  if (query.maxPrice !== undefined && query.maxPrice !== "") price.$lte = Number(query.maxPrice);
  if (Object.keys(price).length) filter.price = price;
  return Food.find(filter).populate("createdBy", "name").sort({ createdAt: -1 });
}
export async function createFood(data, userId) { return Food.create({ ...data, createdBy: userId }); }
export async function getFood(id) {
  const food = await Food.findById(id).populate("createdBy", "name");
  if (!food) throw new AppError("Food item not found", 404);
  return food;
}
export async function updateFood(id, data) {
  const food = await Food.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  if (!food) throw new AppError("Food item not found", 404);
  return food;
}
export async function deleteFood(id) {
  const food = await Food.findByIdAndDelete(id);
  if (!food) throw new AppError("Food item not found", 404);
  return food;
}
