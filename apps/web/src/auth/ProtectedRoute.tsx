import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./AuthContext";

export function ProtectedRoute() {
  const { session, lastMode } = useAuth();

  if (!session) {
    return <Navigate to={`/signin/${lastMode}`} replace />;
  }

  return <Outlet />;
}
