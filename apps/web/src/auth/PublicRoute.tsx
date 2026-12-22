import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./AuthContext";

export function PublicRoute() {
  const { session } = useAuth();

  return session ? <Navigate to="/dashboard" replace /> : <Outlet />;
}
