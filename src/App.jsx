// App.jsx
import { Routes, Route } from "react-router-dom";
import "./App.css";

import Home from "./pages/Home";
import Blog from "./pages/Blog";
import SignUp from "./pages/SignUp";
import Subscribe from "./pages/Subscribe";
import ProtectedRoute from "./components/ProtectedRoute";
import { useAuth } from "./context/AuthContext";

export default function App() {
  const { user, updateSubscription } = useAuth();

  return (
    <Routes>
      <Route path="/signup" element={<SignUp />} />
      <Route
        path="/subscribe"
        element={<Subscribe user={user} updateSubscription={updateSubscription} />}
      />
      <Route
        path="/"
        element={
          <ProtectedRoute user={user} subscription={user?.subscription}>
            <Home user={user} />
          </ProtectedRoute>
        }
      />
      <Route
        path="/blog"
        element={
          <ProtectedRoute user={user} subscription={user?.subscription}>
            <Blog user={user} />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}
