// AppLayout.jsx
import { Routes, Route, useLocation } from "react-router-dom";
import { useState } from "react";
import "./App.css";

import Dashboard from "./pages/Dashboard";
import Blog from "./pages/Blog";
import Post from "./pages/Post";
import SignIn from "./pages/SignIn";
import Subscribe from "./pages/Subscribe";
import ManageAccount from "./pages/ManageAccount";
import Workshop from "./pages/Workshop";
import NeuroDominance from "./pages/NeuroDominance";
import NotFound from "./pages/NotFound";
import NoContent from "./pages/NoContent";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import CookieBanner from "./components/Cookies";

import ProtectedRoute from "./components/ProtectedRoute";
import useAutoLogout from "./hooks/AutoLogout";
import { useAuth } from "./context/AuthContext";
import { useContent } from "./content/web-content";
import Preloader from "./components/Preloader";

export default function AppLayout() {
  const { user, setUser } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation(); // ✅ now safely inside BrowserRouter
  const { content, loadingContent, error } = useContent();

  useAutoLogout(user);

  if (loadingContent) return <Preloader />;
  if (error) return (
    <>
      <Header />
      <Sidebar />
      <NoContent />
    </>
  );

  const hideCompRoutes = ["/signin", "/neurodominance"];
  const hideComponents = hideCompRoutes.includes(location.pathname);

  return (
    <>
      {!hideComponents && <Header onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} sidebarOpen={sidebarOpen} />}
      {!hideComponents && <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />}
      {!hideComponents && <CookieBanner />}

      <Routes>

        <Route path="/signin" element={<SignIn user={user} content={content} />} />
        <Route path="/subscribe" element={<Subscribe user={user} content={content} />} />
        <Route path="/edit-profile" element={<ManageAccount user={user} content={content} />} />

        <Route path="/" element={
          <ProtectedRoute user={user} subscription={user?.subscription} content={content}>
            <Dashboard user={user} content={content} />
          </ProtectedRoute>
        } />

        <Route path="/blog" element={
          <ProtectedRoute user={user} subscription={user?.subscription} content={content}>
            <Blog user={user} content={content} />
          </ProtectedRoute>
        } />

        <Route path="/workshop" element={
          <ProtectedRoute user={user} subscription={user?.subscription} content={content}>
            <Workshop user={user} setUser={setUser} content={content} />
          </ProtectedRoute>
        } />

        <Route path="/blog/:slug" element={
          <ProtectedRoute user={user} subscription={user?.subscription} content={content}>
            <Post user={user} setUser={setUser} content={content} />
          </ProtectedRoute>
        } />

        <Route path="/neurodominance" element={
          <ProtectedRoute user={user} subscription={user?.subscription} content={content}>
            <NeuroDominance user={user} content={content} />
          </ProtectedRoute>
        } />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}