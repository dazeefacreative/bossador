import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Preloader from "./Preloader";

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <Preloader />;
  }

  if (!user) {
    return <Navigate to="/signin" replace />;
  }

  const now = new Date();
  // Allow access to /subscribe even if no subscription
  if (
    location.pathname !== "/subscribe" &&
    (!user.subscription || new Date(user.subscription.endDate) < now)
  ) {
    return <Navigate to="/subscribe" replace />;
  }

  return children;
}