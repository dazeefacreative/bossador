import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Preloader from "./Preloader";

export default function ProtectedRoute({ children }) {
  const { user, loading, setUser } = useAuth();

  if (loading) {
    return <Preloader />;
  }

  if (!user) {
    return <Navigate to="/signup" replace />;
  }

  const now = new Date();
  if (!user.subscription || new Date(user.subscription.endDate) < now) {
    return <Navigate to="/subscribe" replace />;
  }

  return children;
}