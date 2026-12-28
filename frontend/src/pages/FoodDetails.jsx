import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";
import useCart from "../hooks/useCart";
import Loader from "../components/Loader";
export default function FoodDetails() {
  const {id}=useParams(), [food,setFood]=useState(null), [error,setError]=useState("");
  const {addToCart}=useCart();
  useEffect(()=>{api.get(`/foods/${id}`).then(r=>setFood(r.data.food)).catch(e=>setError(e.response?.data?.message||"Food not found"));},[id]);
  if(error)return <p className="p-12 text-center text-red-600">{error}</p>;
  if(!food)return <Loader/>;
  return <div className="mx-auto grid max-w-5xl gap-8 px-4 py-12 md:grid-cols-2"><img src={food.image} alt={food.name} className="h-96 w-full rounded-3xl object-cover"/><div className="self-center"><span className="text-orange-600">{food.category}</span><h1 className="my-3 text-4xl font-black">{food.name}</h1><p className="text-stone-600">{food.description}</p><p className="my-5 text-2xl font-bold text-orange-600">৳{food.price}</p><button disabled={food.status!=="available"} onClick={()=>addToCart(food)} className="rounded-xl bg-orange-600 px-6 py-3 font-bold text-white disabled:bg-stone-300">Add to cart</button></div></div>;
}
