import React, { useState, useEffect, useRef, use } from "react";
import { useNavigate } from "react-router-dom";
import { icons } from "./icons";

export default function Sidebar({ isOpen, onClose }) {
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  // ✅ Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const go = (path) => {
    navigate(path);
    onClose(); // close sidebar on mobile
  };



  return (
    <>
      <div
        ref={dropdownRef}
        className={`
          fixed
          ${isOpen ? "flex" : "hidden"}
          xl:flex
          top-[70px]
          flex-col
          justify-between
          gap-5
          border-r
          border-gray-200
          bg-white
          w-[260px]
          px-1
          py-3
          h-[calc(100vh-70px)]
          z-100
        `}
      >
        <ul className="flex flex-col gap-[5px] list-none">
          <li className="flex flex-row gap-[10px] px-2 py-3 cursor-pointer align-center transition-colors duration-200 ease-in-out text-[var(--espresso-brown)] hover:bg-[#F5E6E6] hover:text-[var(--cherry-red)] rounded-[5px]"
              onClick={() => go("/")}>
            <span>{icons.dashboard}</span>
            Dashboard
          </li>

          <li className="flex flex-row gap-[10px] px-2 py-3 cursor-pointer align-center transition-colors duration-200 ease-in-out text-[var(--espresso-brown)] hover:bg-[#F5E6E6] hover:text-[var(--cherry-red)] rounded-[5px]"
              onClick={() => go("/exclusive-contents")}>
            <span>{icons.blog}</span>
            Exclusive Contents
          </li>

          <li className="flex flex-row gap-[10px] px-2 py-3 cursor-pointer align-center transition-colors duration-200 ease-in-out text-[var(--espresso-brown)] hover:bg-[#F5E6E6] hover:text-[var(--cherry-red)] rounded-[5px]"
              onClick={() => go("/mentorship")}>
            <span>{icons.mentorship}</span>
            Mentorship & Coaching
          </li>

          <li className="flex flex-row gap-[10px] px-2 py-3 cursor-pointer align-center transition-colors duration-200 ease-in-out text-[var(--espresso-brown)] hover:bg-[#F5E6E6] hover:text-[var(--cherry-red)] rounded-[5px]"
              onClick={() => go("/workshop")}>
            <span>{icons.tool}</span>
            Courses & Workshops
          </li>

          <li className="flex flex-row gap-[10px] px-2 py-3 cursor-pointer align-center transition-colors duration-200 ease-in-out text-[var(--espresso-brown)] hover:bg-[#F5E6E6] hover:text-[var(--cherry-red)] rounded-[5px]">
            <span>{icons.consultant}</span>
                <a             onClick={() =>
                window.Calendly.initPopupWidget({
                  url: "https://calendly.com/mumbossador/30min",
                })
              }>Free Consultation</a>
          </li>

          <li className="flex flex-row gap-[10px] px-2 py-3 cursor-pointer align-center transition-colors duration-200 ease-in-out text-[var(--espresso-brown)] hover:bg-[#F5E6E6] hover:text-[var(--cherry-red)] rounded-[5px]"
              onClick={() => go("/subscribe")}>
            <span>{icons.subsrciption}</span>
            Subscription Page
          </li>

          <li className="flex flex-row gap-[10px] px-2 py-3 cursor-pointer align-center transition-colors duration-200 ease-in-out text-[var(--espresso-brown)] hover:bg-[#F5E6E6] hover:text-[var(--cherry-red)] rounded-[5px]"
              onClick={() => go("/newsletter")}>
            <span>{icons.newspaper}</span>
            Get Newsletter
          </li>

        </ul>

        <div>     
          <span className="text-xs ml-2">Having any issue?</span>
          <div
            className="flex row gap-1  px-2 py-3 cursor-pointer align-center transition-colors duration-200 ease-in-out text-[var(--espresso-brown)] hover:bg-[#F5E6E6] hover:text-[var(--cherry-red)] rounded-[5px]"
            onClick={() => go("/help")}
          >
            <span>{icons.help}</span>
            Help
          </div>
        </div>
      </div>
    </>
  );
}
