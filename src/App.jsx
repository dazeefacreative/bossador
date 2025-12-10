import { Routes, Route, useLocation } from "react-router-dom";
import "./App.css";

import Home from "./pages/Home";
import Blog from "./pages/Blog";
import SignUp from "./pages/SignUp";
import Subscribe from "./pages/Subscribe";
import ManageAccount from "./pages/ManageAccount";
import NotFound from "./pages/NotFound";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";

import ProtectedRoute from "./components/ProtectedRoute";
import useAutoLogout from "./hooks/AutoLogout";
import { useAuth } from "./context/AuthContext";


export default function App() {
  const { user, setUser } = useAuth();
  const location = useLocation();
  useAutoLogout(user);

  // List of routes where the header should be hidden
  const hideHeaderRoutes = ["/signup"];
  const shouldHideHeader = hideHeaderRoutes.includes(location.pathname);

  return (
    <>
      {!shouldHideHeader && <Header />} 
      {!shouldHideHeader && <Sidebar />}

      <Routes>
        <Route path="/signup" element={<SignUp />} />
        <Route path="/subscribe" element={<Subscribe />} />

        <Route
          path="/"
          element={
            <ProtectedRoute user={user} subscription={user?.subscription}>
              <Home user={user}/>              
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

        <Route
          path="/edit-profile"
          element={
            <ProtectedRoute user={user} setUser={setUser} subscription={user?.subscription}>
              <ManageAccount user={user} setUser={setUser} />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<NotFound/>}/>
      </Routes>
    </>
  );
}