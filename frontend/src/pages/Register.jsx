import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
export default function Register() {
  const [form,setForm]=useState({name:"",email:"",password:"",phone:""}),[error,setError]=useState("");
  const {register}=useAuth(),navigate=useNavigate();
  const submit=async e=>{e.preventDefault();setError("");try{await register(form);navigate("/");}catch(err){setError(err.response?.data?.message||"Registration failed");}};
  return <div className="mx-auto max-w-md px-4 py-16"><form onSubmit={submit} className="rounded-2xl bg-white p-8 shadow"><h1 className="mb-6 text-3xl font-black">Create account</h1>{error&&<p className="mb-3 text-sm text-red-600">{error}</p>}{[["name","Full name","text"],["email","Email","email"],["phone","Phone","tel"],["password","Password (min 8 characters)","password"]].map(([key,label,type])=><label key={key} className="mb-3 block text-sm font-semibold">{label}<input required={key!=="phone"} minLength={key==="password"?8:undefined} type={type} value={form[key]} onChange={e=>setForm({...form,[key]:e.target.value})} className="mt-1 w-full rounded-lg border p-3"/></label>)}<button className="w-full rounded-lg bg-orange-600 p-3 font-bold text-white">Register</button><p className="mt-4 text-sm">Already registered? <Link to="/login" className="text-orange-600">Login</Link></p></form></div>;
}
