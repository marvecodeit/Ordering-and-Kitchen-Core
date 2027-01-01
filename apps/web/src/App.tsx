import { AuthProvider } from "./auth/AuthContext";
import { HomePage } from "./pages/HomePage";
import { SignInPage } from "./pages/SignInPage";
import { Navigate, Route, Routes } from "react-router-dom";
import { PublicRoute } from "./auth/PublicRoute";
import { ProtectedRoute } from "./auth/ProtectedRoute";
import { NotFoundPage } from "./pages/NotFound";
import { CashierOrderPage } from "./pages/CashierOrderPage";
import { RoleRoute } from "./auth/RoleRoute";

export function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Navigate to="/signin/staff" replace />} />

        {/* Public Routes */}
        <Route element={<PublicRoute />}>
          <Route
            path="/signin/staff"
            element={<SignInPage key="staff" mode="staff" />}
          />
          <Route
            path="/signin/station"
            element={<SignInPage key="station" mode="station" />}
          />
        </Route>

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<HomePage />} />

          {/* Cashier Routes */}
          <Route element={<RoleRoute allowedRoles={["Cashier"]} />}>
            <Route path="/workspace/order" element={<CashierOrderPage />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </AuthProvider>
  );
}
