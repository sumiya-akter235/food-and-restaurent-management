import { useEffect, useState } from "react";
import api from "../api/axios";
import FoodCard from "../components/FoodCard";
import Loader from "../components/Loader";
const categories = ["all","Burger","Pizza","Pasta","Rice","Drinks","Dessert","Other"];
export default function Menu() {
  const [foods,setFoods]=useState([]), [keyword,setKeyword]=useState(""), [category,setCategory]=useState("all"), [status,setStatus]=useState("available"), [minPrice,setMin]=useState(""), [maxPrice,setMax]=useState(""), [loading,setLoading]=useState(true), [error,setError]=useState("");
  useEffect(()=>{
     const timer=setTimeout(async()=>{ try { setLoading(true); 
      const {data}=await api.get("/foods",{params:{keyword,category,status,minPrice,maxPrice}}); setFoods(data.foods); setError(""); } catch(e){setError(e.response?.data?.message||"Could not load menu");} finally{setLoading(false);} },300); return ()=>clearTimeout(timer); },[keyword,category,status,minPrice,maxPrice]);
  return <section className="mx-auto max-w-6xl px-4 py-10">
    <div className="mb-8 text-center"><p className="font-bold uppercase tracking-widest text-orange-600">Our menu</p><h1 className="mt-2 text-4xl font-black">Find your favourite food</h1></div>
    <div className="mb-8 grid gap-3 rounded-2xl bg-white p-4 shadow-sm md:grid-cols-5">
      <input value={keyword} onChange={e=>setKeyword(e.target.value)} placeholder="Search food..." className="rounded-lg border px-3 py-2 md:col-span-2"/>
      <select value={category} onChange={e=>setCategory(e.target.value)} className="rounded-lg border px-3 py-2">{categories.map(c=><option key={c} value={c}>{c==="all"?"All categories":c}</option>)}</select>
      <select value={status} onChange={e=>setStatus(e.target.value)} className="rounded-lg border px-3 py-2"><option value="available">Available</option><option value="all">All status</option><option value="unavailable">Unavailable</option></select>
      <div className="flex gap-2"><input type="number" min="0" value={minPrice} onChange={e=>setMin(e.target.value)} placeholder="Min ৳" className="w-1/2 min-w-0 rounded-lg border px-2"/><input type="number" min="0" value={maxPrice} onChange={e=>setMax(e.target.value)} placeholder="Max ৳" className="w-1/2 min-w-0 rounded-lg border px-2"/></div>
    </div>
    {loading?<Loader/>:error?<p className="text-center text-red-600">{error}</p>:foods.length?<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{foods.map(food=><FoodCard key={food._id} food={food}/>)}</div>:<p className="py-12 text-center text-stone-500">No food found. Try another search.</p>}
  </section>;
}
