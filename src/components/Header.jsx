import React, { useState, useEffect, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { signOut } from "firebase/auth";
import { auth } from "./Firebase";
import "./Header.css";

import noImage from "../assets/icons/no-image.jpg"
import logo from "../assets/icons/Bossador logo2.png"

import { GoTrash } from "react-icons/go";
import { LiaUserEditSolid } from "react-icons/lia";
import { CiEdit } from "react-icons/ci";
import { GoCreditCard } from "react-icons/go";
import { LuSearch } from "react-icons/lu";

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

  const handleChangePassword =() => {
    navigate("/change-password")
  }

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

      <div className="search-bar">
        <input type="text" name="search" placeholder="Search for content" />
        <LuSearch/>
      </div>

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
          
            </div>


            {dropdownOpen && (
              <div className="dropdown">
                <ul>
                  <li onClick={handleEditDetails}><span><LiaUserEditSolid /></span>Manage Account</li>
                  <li onClick={handleChangePassword}><span><CiEdit/></span>Change Password</li>
                  <li onClick={handleSubscription}><span><GoCreditCard/></span>Manage Subscription</li>
                  <li onClick={handleDeleteAccount}><span><GoTrash/></span>Delete Account</li>
                </ul>
                <div onClick={handleLogout}>Logout</div>
              </div>

              
            )}
          </div>
        )}
      </div>
    </header>
  );
}