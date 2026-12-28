import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
export default function Login() {
  const [form,setForm]=useState({email:"",password:""}),[error,setError]=useState(""),[busy,setBusy]=useState(false);
  const {login}=useAuth(), navigate=useNavigate();
  const submit=async e=>{e.preventDefault();setError("");setBusy(true);try{const user=await login(form);navigate(user.role==="admin"?"/admin":"/");}catch(err){setError(err.response?.data?.message||"Login failed");}finally{setBusy(false);}};
  return <div className="mx-auto max-w-md px-4 py-16"><form onSubmit={submit} className="rounded-2xl bg-white p-8 shadow"><h1 className="mb-6 text-3xl font-black">Welcome back</h1>{error&&<p className="mb-3 text-sm text-red-600">{error}</p>}<label className="mb-1 block text-sm font-semibold">Email</label><input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} className="mb-4 w-full rounded-lg border p-3"/><label className="mb-1 block text-sm font-semibold">Password</label><input required type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} className="mb-5 w-full rounded-lg border p-3"/><button disabled={busy} className="w-full rounded-lg bg-orange-600 p-3 font-bold text-white">{busy?"Logging in...":"Login"}</button><p className="mt-4 text-sm">New here? <Link to="/register" className="text-orange-600">Create account</Link></p></form></div>;
}
