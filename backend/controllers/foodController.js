import * as service from "../services/foodService.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getFoods = asyncHandler(async (req, res) => {
  const foods = await service.listFoods(req.query);
  res.json({ success: true, count: foods.length, foods });
});
export const getFood = asyncHandler(async (req, res) => res.json({ success: true, food: await service.getFood(req.params.id) }));
export const createFood = asyncHandler(async (req, res) => res.status(201).json({ success: true, food: await service.createFood(req.body, req.user._id) }));
export const updateFood = asyncHandler(async (req, res) => res.json({ success: true, food: await service.updateFood(req.params.id, req.body) }));
export const deleteFood = asyncHandler(async (req, res) => { await service.deleteFood(req.params.id); res.json({ success: true, message: "Food deleted" }); });
