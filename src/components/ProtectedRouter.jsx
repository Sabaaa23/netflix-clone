import React from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const isAuthenticated =
    localStorage.getItem("guest_session_id") &&
    localStorage.getItem("user_email");

  return isAuthenticated ? children : <Navigate to="/login" replace />;
}
