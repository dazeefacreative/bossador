// ProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ user, subscription, children }) {
  // Check if user is logged in
  if (!user) {
    return <Navigate to="/signin" replace />;
  }

  // Check if subscription exists and is active
  const now = new Date();
  if (!subscription || new Date(subscription.endDate) < now) {
    return <Navigate to="/subscribe" replace />; // redirect to subscription page
  }

  return children; // allowed
}
