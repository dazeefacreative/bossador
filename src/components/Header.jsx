import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react"; // for the hamburger icon
import logo from "../assets/icons/Bossador logo.png"
import "./Header.css"


export default function Header() {
  const [open, setOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 480);

  const links = [
    { href: "/blog", label: "Blog" },
    // { href: "/products", label: "Products" },
    { href: "/about", label: "About us" },
    { href: "/contact", label: "Contact" },
  
  ];

  // ✅ Handle resize dynamically
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 480);
      // Close the mobile menu when switching to desktop
      if (window.innerWidth > 480) setOpen(false);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // --- determine current path and apply .active class ---
  const currentPath = typeof window !== "undefined" ? window.location.pathname : "/";

  const isLinkActive = (href) => {
    if (!href) return false;
    if (href === "/") return currentPath === "/";
    // treat links as active when pathname equals or startsWith the href (so /blog and /blog/slug both match)
    return currentPath === href || currentPath.startsWith(href + "/");
  };

  return (
    <header>
      <nav>
        <a href="/" className={`brand ${currentPath === "/" ? "active" : ""}`}>
          <img src={logo} alt="Mumbossador logo" className="logo" />
        </a>

        {/* Desktop Links */}
        {!isMobile && (
          <div className="links">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className={`link ${isLinkActive(l.href) ? "active" : ""}`}
              >
                {l.label}
              </a>
            ))}
            <a href="/bossador" className={`link signup ${isLinkActive("/bossador") ? "active" : ""}`}>Join Bossador</a>
          </div>
        )}

        {/* Mobile Hamburger */}
        {isMobile && (
          <button
            className="hamburger"
            onClick={() => setOpen(!open)}
            aria-label="Toggle Menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        )}
      </nav>

      {/* Mobile Menu Dropdown */}
      {isMobile && (
        <div className={`mobile-menu ${open ? "active" : ""}`}>
          {links.map((l) => (
            <div key={l.label} style={{width: "50%"}}>
              <a
                href={l.href}
                className={`mobile-link ${isLinkActive(l.href) ? "active" : ""}`}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
              
              <div style={{width: "100%", height: "1px", backgroundColor: "black"}}></div>
            </div>
          ))}
            <a className={`mobile-link ${isLinkActive("/bossador") ? "active" : ""}`} style={{color: "var(--cherry-red)"}} href="/bossador" onClick={() => setOpen(false)}>Join Bossador</a>
        </div>
      )}
    </header>
  );
}
