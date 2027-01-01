import { Navigate, Outlet } from "react-router-dom";
import { SessionUser } from "../types";
import { useAuth } from "./AuthContext";

interface RoleRouteProps {
  allowedRoles: readonly SessionUser["role"][];
}

export function RoleRoute({ allowedRoles }: RoleRouteProps) {
  const { session } = useAuth();

  if (!session) {
    return <Navigate to="/signin/staff" replace />;
  }

  if (!allowedRoles.includes(session.user.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}
