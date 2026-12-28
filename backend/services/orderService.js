import Order from "../models/Order.js";
import Food from "../models/Food.js";
import AppError from "../utils/AppError.js";

export async function createOrder(userId, data) {
  if (!Array.isArray(data.items) || !data.items.length) throw new AppError("Your cart is empty", 400);
  const items = [];
  for (const item of data.items) {
    const food = await Food.findById(item.foodId);
    if (!food || food.status !== "available") throw new AppError("One selected food is unavailable", 400);
    const quantity = Number(item.quantity);
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) throw new AppError("Invalid quantity", 400);
    items.push({ food: food._id, name: food.name, image: food.image, price: food.price, quantity });
  }
  const totalAmount = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  return Order.create({ user: userId, items, totalAmount, deliveryAddress: data.deliveryAddress, phone: data.phone });
}
export async function myOrders(userId) {
  return Order.find({ user: userId }).populate("user", "name email").populate("items.food", "name category").sort({ createdAt: -1 });
}
export async function allOrders() {
  return Order.find().populate("user", "name email phone").populate("items.food", "name category").sort({ createdAt: -1 });
}
export async function changeStatus(id, status) {
  const allowed = ["pending", "confirmed", "preparing", "delivered", "cancelled"];
  if (!allowed.includes(status)) throw new AppError("Invalid order status", 400);
  const order = await Order.findByIdAndUpdate(id, { status }, { new: true, runValidators: true }).populate("user", "name email");
  if (!order) throw new AppError("Order not found", 404);
  return order;
}
