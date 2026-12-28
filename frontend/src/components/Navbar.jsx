import { Link, NavLink } from "react-router-dom";
import { ShoppingBag, Utensils, LogOut } from "lucide-react";
import useAuth from "../hooks/useAuth";
import useCart from "../hooks/useCart";
export default function Navbar() {
  const { user, logout } = useAuth();
  const { items } = useCart();
  return <header className="sticky top-0 z-20 border-b bg-white/95 backdrop-blur">
    <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
      <Link to="/" className="flex items-center gap-2 text-xl font-black text-orange-600"><Utensils/> Foodies</Link>
      <div className="flex items-center gap-4 text-sm font-semibold">
        <NavLink to="/menu">Menu</NavLink>
        {user && <NavLink to="/orders">My Orders</NavLink>}
        {user?.role === "admin" && <NavLink to="/admin">Admin</NavLink>}
        <Link to="/cart" className="relative"><ShoppingBag/><span className="absolute -right-3 -top-3 rounded-full bg-orange-600 px-1.5 text-xs text-white">{items.reduce((s,x)=>s+x.quantity,0)}</span></Link>
        {user ? <button onClick={logout} className="flex items-center gap-1 text-stone-600"><LogOut size={17}/> Logout</button> : <Link className="rounded-full bg-orange-600 px-4 py-2 text-white" to="/login">Login</Link>}
      </div>
    </nav>
  </header>;
}
