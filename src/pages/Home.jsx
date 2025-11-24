// pages/Home.jsx
import React from "react";

export default function Home({ user }) {
  return (
    <div style={{ padding: "2rem" }}>
      <h1>Welcome, {user.displayName || user.name}!</h1>
      <p>You now have access to exclusive contents 🎉</p>
      <p>Email: {user.email}</p>
      <p>Subscription Plan: {user.subscription.plan}</p>
      <p>Expires on: {new Date(user.subscription.endDate).toLocaleDateString()}</p>
    </div>
  );
}
