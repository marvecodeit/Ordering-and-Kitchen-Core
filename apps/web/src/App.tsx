import { useEffect, useState } from "react";
import { AuthProvider, useAuth } from "./auth/AuthContext";
import { HomePage } from "./pages/HomePage";
import { SignInPage } from "./pages/SignInPage";
import { SignInMode } from "./types";
import { Navigate, Route, Routes } from "react-router-dom";
import { PublicRoute } from "./auth/PublicRoute";
import { ProtectedRoute } from "./auth/ProtectedRoute";
import { NotFoundPage } from "./pages/NotFound";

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
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </AuthProvider>
  );
}
