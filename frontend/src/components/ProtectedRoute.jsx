import { Navigate, Outlet } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import Loader from "./Loader";
export default function ProtectedRoute({ admin = false }) {
  const { user, loading } = useAuth();
  if (loading) return <Loader/>;
  if (!user) return <Navigate to="/login" replace/>;
  if (admin && user.role !== "admin") return <Navigate to="/" replace/>;
  return <Outlet/>;
}
