import React, { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { signOut } from "firebase/auth";
import { auth } from "./Firebase";
import { getOrFetchPosts } from "../services/blogCache";
import { stripHtmlAndExcerpt } from "../utils/htmlUtils";

import noImage from "../assets/icons/no-image.jpg"
import logo from "../assets/icons/Bossador logo2.png"
import { icons } from "./icons";

export default function Navbar({ onToggleSidebar, sidebarOpen }) {
  const [searchWord, setSearchWord]       = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showSearch, setShowSearch]       = useState(false);
  const [noResults, setNoResults]         = useState(false);
  const { user } = useAuth();
  const navigate  = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const dropdownRef = useRef(null);
  const searchRef   = useRef(null);
  const inputRef    = useRef(null);
  const postsRef    = useRef(null); // cached posts, avoids re-fetches

  // Load all posts once, lazily
  const ensurePosts = useCallback(async () => {
    if (postsRef.current !== null) return postsRef.current;
    const { data } = await getOrFetchPosts("all");
    postsRef.current = data || [];
    return postsRef.current;
  }, []);

  // Ctrl+K focuses search
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
      if (e.key === "Escape") {
        setShowSearch(false);
        setSearchWord("");
        inputRef.current?.blur();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // Close search dropdown on outside click
  useEffect(() => {
    const onClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowSearch(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  // Close user dropdown on outside click
  useEffect(() => {
    const onClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const handleSearch = async (e) => {
    const val = e.target.value;
    setSearchWord(val);

    if (!val.trim()) {
      setShowSearch(false);
      setSearchResults([]);
      setNoResults(false);
      return;
    }

    const posts  = await ensurePosts();
    const q      = val.toLowerCase();
    const filtered = posts.filter(p =>
      p.title?.toLowerCase().includes(q) ||
      stripHtmlAndExcerpt(p.content, 500).toLowerCase().includes(q)
    ).slice(0, 8);

    setSearchResults(filtered);
    setNoResults(filtered.length === 0);
    setShowSearch(true);
  };

  const handleResultClick = (slug) => {
    setShowSearch(false);
    setSearchWord("");
    navigate(`/blog/${slug}`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchResults.length === 1) {
      handleResultClick(searchResults[0].slug);
    } else if (searchWord.trim()) {
      setShowSearch(true);
    }
  };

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

  const handleChangePassword = () => {
    setDropdownOpen(false);
    navigate("/reset-password");
  };

  const handleSubscription = () => {
    setDropdownOpen(false);
    navigate("/subscribe");
  };

  const formatDate = (d) => {
    if (!d) return "";
    return new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  };

  return (
    <>
      <header className="sticky top-0 z-1000 flex align-center px-5 py-1 h-[70px] bg-white text-[var(--espresso-brown)] border-b-1 border-gray-200 justify-between gap-4">

        <div className="hidden xl:block max-w-[140px] cursor-pointer">
          <img onClick={() => navigate("/")} src={logo} />
        </div>
        <div onClick={onToggleSidebar} className="xl:hidden">
          {sidebarOpen ? icons.close : icons.menu}
        </div>

        {/* Search */}
        <div ref={searchRef} className="relative w-[350px]">
          <form onSubmit={handleSubmit} className="relative text-gray-700 group">
            <input
              ref={inputRef}
              type="text"
              name="search"
              placeholder="Search for content"
              value={searchWord}
              onChange={handleSearch}
              onFocus={() => searchResults.length > 0 && setShowSearch(true)}
              className="w-full rounded-[10px] border border-gray-300 pl-10 pr-16 py-2 outline-none focus:border-[var(--cherry-red)]"
            />
            <div className="absolute flex gap-1 right-4 top-1/2 -translate-y-1/2">
              <span className="text-xs bg-gray-200 text-gray-500 px-2 py-0.5 rounded">Ctrl</span>
              <span className="text-xs bg-gray-200 text-gray-500 px-2 py-0.5 rounded">K</span>
            </div>
            <button
              type="submit"
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer group-hover:text-[var(--cherry-red)]"
            >
              {icons.search}
            </button>
          </form>

          {/* Search dropdown */}
          {showSearch && (
            <div className="search-dropdown absolute top-[calc(100%+8px)] left-0 w-full min-w-[420px] max-h-[480px] overflow-y-auto bg-white rounded-2xl shadow-xl border border-gray-100 z-[9999]">

              {/* Header row */}
              <div className="flex items-center justify-between px-4 pt-4 pb-2 border-b border-gray-100">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
                  {noResults ? "No results" : `${searchResults.length} result${searchResults.length !== 1 ? "s" : ""} for "${searchWord}"`}
                </span>
                <button
                  onClick={() => { setShowSearch(false); setSearchWord(""); }}
                  className="text-gray-400 hover:text-gray-600 cursor-pointer text-lg leading-none"
                >
                  ×
                </button>
              </div>

              {noResults ? (
                <div className="px-4 py-8 text-center text-gray-400 text-sm">
                  No posts found for <strong>"{searchWord}"</strong>
                </div>
              ) : (
                <ul className="divide-y divide-gray-50">
                  {searchResults.map(post => (
                    <li
                      key={post.slug}
                      onClick={() => handleResultClick(post.slug)}
                      className="flex gap-4 px-4 py-4 cursor-pointer hover:bg-[#FDF6F6] transition-colors duration-150 group"
                    >
                      {/* Thumbnail */}
                      <div className="shrink-0 w-16 h-16 rounded-lg overflow-hidden bg-gray-100">
                        <img
                          src={post.featured_image || noImage}
                          alt={post.title}
                          className="w-full h-full object-cover"
                          onError={e => { e.target.src = noImage; }}
                        />
                      </div>

                      {/* Text */}
                      <div className="flex flex-col justify-center gap-1 min-w-0">
                        <p className="text-sm font-semibold text-[var(--espresso-brown)] group-hover:text-[var(--cherry-red)] transition-colors line-clamp-2 leading-snug">
                          {post.title}
                        </p>
                        {post.date_created && (
                          <span className="text-[11px] text-gray-400">{formatDate(post.date_created)}</span>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              {/* Footer hint */}
              {!noResults && (
                <div className="px-4 py-2 border-t border-gray-100 text-[11px] text-gray-400 text-right">
                  Press <kbd className="bg-gray-100 px-1 rounded">Enter</kbd> to open first result · <kbd className="bg-gray-100 px-1 rounded">Esc</kbd> to close
                </div>
              )}
            </div>
          )}
        </div>

        {/* User dropdown */}
        <div className="relative inline-block" ref={dropdownRef}>
          <div className="flex align-center" onClick={() => setDropdownOpen(!dropdownOpen)}>
            <div className="w-10 h-10 overflow-hidden rounded-full cursor-pointer hover:grayscale">
              <img
                src={user?.picture || noImage}
                alt="User avatar"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {dropdownOpen && (
            <div className="flex flex-column gap-5 absolute top-10 right-0 bg-white border-1 border-gray-200 rounded-sm shadow-md w-[300px] p-5 z-999 transform-[fadeIn 0.3s ease-out]">
              {user ? (
                <div>
                  <p className="text-[16px] font-bold">{user.name}</p>
                  <p className="text-[12px] font-light">{user.email}</p>
                </div>
              ) : ""}

              {user && (
                <>
                  <div className="w-full border-b border-b-[0.25px] border-gray-300"></div>
                  <ul>
                    <li className="flex flex-row gap-[10px] px-2 py-3 cursor-pointer align-center transition-colors duration-200 ease-in-out text-[var(--espresso-brown)] hover:bg-[#F5E6E6] rounded-[5px]"
                        onClick={handleEditDetails}><span>{icons.edituser}</span>Manage Account</li>
                    <li className="flex flex-row gap-[10px] px-2 py-3 cursor-pointer align-center transition-colors duration-200 ease-in-out text-[var(--espresso-brown)] hover:bg-[#F5E6E6] rounded-[5px]"
                        onClick={handleChangePassword}><span>{icons.editpassword}</span>Change Password</li>
                    <li className="flex flex-row gap-[10px] px-2 py-3 cursor-pointer align-center transition-colors duration-200 ease-in-out text-[var(--espresso-brown)] hover:bg-[#F5E6E6] rounded-[5px]"
                        onClick={handleSubscription}><span>{icons.subsrciption}</span>Manage Subscription</li>
                    <li className="flex flex-row gap-[10px] px-2 py-3 cursor-pointer align-center transition-colors duration-200 ease-in-out text-[var(--espresso-brown)] hover:bg-[#F5E6E6] rounded-[5px]"
                        onClick={handleDeleteAccount}><span>{icons.trash}</span>Delete Account</li>
                  </ul>
                  <div className="w-full border-b border-b-[0.25px] border-gray-300"></div>
                </>
              )}

              <div
                className="rounded-[4px] cursor-pointer bg-[var(--cherry-red)] text-white text-base px-5 py-2.5 w-full border-none text-center hover:bg-[#5B1E26]"
                onClick={handleLogout}
              >
                {user ? "Log Out" : "Log In"}
              </div>
            </div>
          )}
        </div>

      </header>
    </>
  );
}
