import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import useCart from "../hooks/useCart";
export default function FoodCard({ food }) {
  const { addToCart } = useCart();
  return <article className="overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
    <img src={food.image} alt={food.name} className="h-48 w-full object-cover" />
    <div className="p-4">
      <div className="mb-2 flex items-center justify-between gap-2"><span className="rounded-full bg-orange-50 px-3 py-1 text-xs text-orange-700">{food.category}</span><b className="text-orange-600">৳{food.price}</b></div>
      <Link to={`/food/${food._id}`} className="text-lg font-bold hover:text-orange-600">{food.name}</Link>
      <p className="mt-2 line-clamp-2 text-sm text-stone-500">{food.description}</p>
      <button disabled={food.status !== "available"} onClick={() => addToCart(food)} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-orange-600 py-2 font-semibold text-white disabled:bg-stone-300"><Plus size={17}/> Add to cart</button>
    </div>
  </article>;
}
