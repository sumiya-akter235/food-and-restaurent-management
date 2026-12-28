import { createContext, useEffect, useState } from "react";
export const CartContext = createContext(null);
export function CartProvider({ children }) {
  const [items, setItems] = useState(() => JSON.parse(localStorage.getItem("foodies_cart") || "[]"));
  useEffect(() => localStorage.setItem("foodies_cart", JSON.stringify(items)), [items]);
  const addToCart = (food) => setItems(old => {
    const found = old.find(x => x._id === food._id);
    return found ? old.map(x => x._id === food._id ? { ...x, quantity: x.quantity + 1 } : x) : [...old, { ...food, quantity: 1 }];
  });
  const updateQty = (id, quantity) => setItems(old => old.map(x => x._id === id ? { ...x, quantity: Math.max(1, quantity) } : x));
  const remove = (id) => setItems(old => old.filter(x => x._id !== id));
  const clear = () => setItems([]);
  return <CartContext.Provider value={{ items, addToCart, updateQty, remove, clear }}>{children}</CartContext.Provider>;
}
