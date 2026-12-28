import * as service from "../services/orderService.js";
import { asyncHandler } from "../utils/asyncHandler.js";
export const createOrder = asyncHandler(async (req, res) => res.status(201).json({ success: true, order: await service.createOrder(req.user._id, req.body) }));
export const getMyOrders = asyncHandler(async (req, res) => res.json({ success: true, orders: await service.myOrders(req.user._id) }));
export const getAllOrders = asyncHandler(async (req, res) => res.json({ success: true, orders: await service.allOrders() }));
export const updateOrderStatus = asyncHandler(async (req, res) => res.json({ success: true, order: await service.changeStatus(req.params.id, req.body.status) }));
