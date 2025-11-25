import React, { useState, useEffect, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { signOut } from "firebase/auth";
import { auth } from "./Firebase";
import "./Header.css";

import noImage from "../assets/icons/no-image.jpg"
import logo from "../assets/icons/Bossador logo2.png"

export default function Navbar() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/signup");
  };

  const handleDeleteAccount = () => {
    navigate("/delete-account");
  };

  const handleEditDetails = () => {
    navigate("/edit-profile");
  };

  const handleSubscription = () => {
    navigate("/subscribe");
  };

  // ✅ Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="navbar">
      <div className="navbar-left">
        <img className="logo" onClick={() => navigate("/")} src={logo}/>
      </div>

      <nav className="navbar-links">
        <Link to="/">Dashboard</Link>
        <Link to="/blog">Exclusive Contents</Link>
        <Link to="/product">Products</Link> {/* Replace with your actual route */}
      </nav>

      <div className="navbar-right">
        {user && (
          <div className="profile-menu" ref={dropdownRef}>
            <div
              style={{display: "flex", alignItems: "center"}}
              onClick={() => setDropdownOpen(!dropdownOpen)}            
            >
              {user.name && <p className="profile-name">{user.name}</p>}
            <div
            className="profile-photo">
              <img src={user.displayPhoto? user.displayPhoto : noImage}/>
            </div>
              {!dropdownOpen? "▼" : "▲"}
            </div>


            {dropdownOpen && (
              <ul className="dropdown">
                <li onClick={handleEditDetails}>Edit Details</li>
                <li onClick={handleSubscription}>Subscription</li>
                <li onClick={handleDeleteAccount}>Delete Account</li>
                <li onClick={handleLogout}>Logout</li>
              </ul>
            )}
          </div>
        )}
      </div>
    </header>
  );
}