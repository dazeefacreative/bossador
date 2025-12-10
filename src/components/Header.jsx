import React, { useState, useEffect, useRef, use } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { signOut } from "firebase/auth";
import { auth } from "./Firebase";
import "./Header.css";

import noImage from "../assets/icons/no-image.jpg"
import logo from "../assets/icons/Bossador logo2.png"
import { avatars } from "./DisplayPicture";

import { GoTrash } from "react-icons/go";
import { LiaUserEditSolid } from "react-icons/lia";
import { CiEdit } from "react-icons/ci";
import { GoCreditCard } from "react-icons/go";
import { LuSearch } from "react-icons/lu";

import { icons } from "./icons";

export default function Navbar() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  function handleSearch(e){
    const searchWord = e.target.value;
    
  }

  const handleLogout = async () => {
    await signOut(auth);
    setDropdownOpen(false);
    navigate("/signup");
  };

  const handleSignin = async () => {
    setDropdownOpen(false);
    navigate("/signup");
  };

  const handleDeleteAccount = () => {
    setDropdownOpen(false);
    navigate("/delete-account");
  };

  const handleEditDetails = () => {
    setDropdownOpen(false);
    navigate("/edit-profile");
  };

  const handleChangePassword =() => {
    setDropdownOpen(false);
    navigate("/change-password")
  }

  const handleSubscription = () => {
    setDropdownOpen(false);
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
        <input type="text" name="search" placeholder="Search for content" onChange={handleSearch}/>
        <LuSearch/>
      </div>

      <div className="navbar-right">

          <div className="profile-menu" ref={dropdownRef}>
            <div
              style={{display: "flex", alignItems: "center"}}
              onClick={() => setDropdownOpen(!dropdownOpen)}            
            >
              
            <div
            className="profile-photo">
              <img src={user?.picture? user.picture : noImage}/> 
              <img src={!user && noImage}/> 
              
            </div>
          
            </div>


            {dropdownOpen && (
              <div className="dropdown">
                {user? 
                (<div>
                <p className="profile-name">{user.name}</p>
                <p className="profile-email">{user.email}</p>                  
                </div>)
                :
                ("")
              }

                { user &&
                
                <>
                <div className="breakline"></div>
                
                <ul>
                  <li onClick={handleEditDetails}><span>{icons.edituser}</span>Manage Account</li>
                  <li onClick={handleChangePassword}><span>{icons.editpassword}</span>Change Password</li>
                  <li onClick={handleSubscription}><span>{icons.subsrciption}</span>Manage Subscription</li>
                  <li onClick={handleDeleteAccount}><span>{icons.trash}</span>Delete Account</li>
                </ul>

                <div className="breakline"></div>
                </> 

                }

                
                {user?
                  (<div className="btn logout" onClick={handleLogout}>Logout</div>)
                  :
                  (<div className="btn logout" onClick={handleSignin}>Signin</div>)
                }
                
              </div>              
            )}
          </div>
      </div>
    </header>
  );
}