import { Routes, Route, useLocation } from "react-router-dom";
import "./App.css";

import Home from "./pages/Home";
import Blog from "./pages/Blog";
import SignUp from "./pages/SignUp";
import Subscribe from "./pages/Subscribe";

import Header from "./components/Header";
import ProtectedRoute from "./components/ProtectedRoute";
import useAutoLogout from "./hooks/AutoLogout";
import { useAuth } from "./context/AuthContext";

export default function App() {
  const { user } = useAuth();
  console.log(user);
  const location = useLocation();
  useAutoLogout(user);

  // List of routes where the header should be hidden
  const hideHeaderRoutes = ["/signup"];
  const shouldHideHeader = hideHeaderRoutes.includes(location.pathname);

  return (
    <>
      {!shouldHideHeader && <Header />} {/* ✅ Conditionally render header */}

      <Routes>
        <Route path="/signup" element={<SignUp />} />
        <Route path="/subscribe" element={<Subscribe />} />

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
    </>
  );
}