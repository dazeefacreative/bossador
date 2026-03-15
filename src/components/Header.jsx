import React, { useState, useEffect, useRef, use } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { signOut } from "firebase/auth";
import { auth } from "./Firebase";
import "./Header.css";

import noImage from "../assets/icons/no-image.jpg"
import logo from "../assets/icons/Bossador logo2.png"

import { icons } from "./icons";

export default function Navbar({onToggleSidebar, sidebarOpen}) {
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
    navigate("/signin");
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
    navigate("/reset-password")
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
   <>
    <header className="sticky top-0 z-1000 flex align-center px-5 py-1 h-[70px] bg-white text-[var(--espresso-brown)] border-b-1 border-gray-200 justify-between gap-4">
        <div className="hidden xl:block max-w-[140px] cursor-pointer">
          <img onClick={() => navigate("/")} src={logo}/>
        </div>
        <div 
        onClick={onToggleSidebar}
        className="xl:hidden">{sidebarOpen? icons.close : icons.menu}
        </div>

        <div className="relative w-[350px] text-gray-700 group">
        <input
          type="text"
          name="search"
          placeholder="Search for content"
          onChange={handleSearch}
          className="w-full rounded-[10px] border border-gray-300 pl-3 pr-10 py-2 outline-none focus:border-[var(--cherry-red)]"
        />
        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer group-hover:text-[var(--cherry-red)]">{icons.search}</div>
      </div>

      <div className="relative inline-block" ref={dropdownRef}>
        <div
          className="flex align-center"
          onClick={() => setDropdownOpen(!dropdownOpen)}            
        >
          
        <div
        className="w-10 h-10 overflow-hidden rounded-full cursor-pointer hover:grayscale">
          <img src={user?.picture? user.picture : noImage}/> 
          <img src={!user && noImage}/> 
          
        </div>
      
        </div>


        {dropdownOpen && (
          <div className="flex flex-column gap-5 absolute top-10 right-0 bg-white border-1 border-gray-200 rounded-sm shadow-md w-[300px] p-5 z-999 transform-[fadeIn 0.3s ease-out]">
            {user? 
            (<div>
            <p className="text-[16px] font-bold">{user.name}</p>
            <p className="text-[12px] font-light">{user.email}</p>                  
            </div>)
            :
            ("")
          }

            { user &&
            
            <>
            <div className="w-full border-b border-b-[0.25px] border-gray-300"></div>
            
            <ul>
              <li 
              className="flex flex-row gap-[10px] px-2 py-3 cursor-pointer align-center transition-colors duration-200 ease-in-out text-[var(--espresso-brown)] hover:bg-[#F5E6E6] rounded-[5px]"
              onClick={handleEditDetails}><span>{icons.edituser}</span>Manage Account</li>
              <li 
              className="flex flex-row gap-[10px] px-2 py-3 cursor-pointer align-center transition-colors duration-200 ease-in-out text-[var(--espresso-brown)] hover:bg-[#F5E6E6] rounded-[5px]"
              onClick={handleChangePassword}><span>{icons.editpassword}</span>Change Password</li>
              <li 
              className="flex flex-row gap-[10px] px-2 py-3 cursor-pointer align-center transition-colors duration-200 ease-in-out text-[var(--espresso-brown)] hover:bg-[#F5E6E6] rounded-[5px]"
              onClick={handleSubscription}><span>{icons.subsrciption}</span>Manage Subscription</li>
              <li 
              className="flex flex-row gap-[10px] px-2 py-3 cursor-pointer align-center transition-colors duration-200 ease-in-out text-[var(--espresso-brown)] hover:bg-[#F5E6E6] rounded-[5px]"
              onClick={handleDeleteAccount}><span>{icons.trash}</span>Delete Account</li>
            </ul>

            <div className="w-full border-b border-b-[0.25px] border-gray-300"></div>
            </> 

            }

            <div 
              className="rounded-[4px] cursor-pointer bg-[var(--cherry-red)] text-white text-base px-5 py-2.5 w-full border-none text-center hover:bg-[#5B1E26]"
              onClick={handleLogout}>{user? "Log Out" : "Log In"}</div>
          </div>              
        )}
      </div>
      </header>
   </> 

  );
}