import { useEffect,useState } from "react";
import api from "../api/axios";
import Loader from "../components/Loader";
export default function Orders() {
  const [orders,setOrders]=useState([]),[loading,setLoading]=useState(true),[error,setError]=useState("");
  useEffect(()=>{api.get("/orders/my").then(r=>setOrders(r.data.orders)).catch(e=>setError(e.response?.data?.message||"Could not load orders")).finally(()=>setLoading(false));},[]);
  if(loading)return <Loader/>;
  return <div className="mx-auto max-w-5xl px-4 py-10"><h1 className="mb-6 text-3xl font-black">My Orders</h1>{error&&<p className="text-red-600">{error}</p>}{orders.length?orders.map(o=><article key={o._id} className="mb-4 rounded-xl bg-white p-5 shadow-sm"><div className="flex flex-wrap justify-between gap-2"><b>Order #{o._id.slice(-7)}</b><span className="rounded-full bg-orange-50 px-3 py-1 text-sm capitalize text-orange-700">{o.status}</span></div><p className="my-2 text-sm text-stone-500">{new Date(o.createdAt).toLocaleString()}</p><p>{o.items.map(i=>`${i.name} × ${i.quantity}`).join(", ")}</p><b className="mt-2 inline-block">Total: ৳{o.totalAmount}</b></article>):<p>No orders yet.</p>}</div>;
}
