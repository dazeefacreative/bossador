import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet";
import AuthButtons from "../components/AuthButtons";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import { useContent } from "../content/web-content"

import women from "../assets/images/Women.png";
// import "./Signin.css";
import MessageDisplay from "../components/MessageDisplay";
import Preloader from "../components/Preloader";

export default function Signup() {
  const [message, setMessage] = useState({err: "", success: ""});
  const {content, loadingContent, error} = useContent()

  const { user, loading } = useAuth(); // ✅ Access user and loading
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && user) {
      navigate("/"); // ✅ Redirect if already logged in
    }
  }, [user, loading, navigate]);

  if (loading) return <Preloader />; // ✅ Prevent premature render
  if (loadingContent) return <Preloader />; // ✅ Prevent premature render
  if (error) return <div>Error loading content</div>

  return (
    <>
      <Helmet>
        <title>Signup | Bossador</title>
      </Helmet>

      <main className="relative bg-gradient-to-b from-[#5B1E26] to-[#1C1C1C] text-white w-full h-screen sm:overflow-hidden">
        <div className="pb-6 sm:pb-0 pt-16 max-w-[1160px] mx-auto flex flex-col sm:flex-row gap-8 justify-between items-start px-6 sm:px-0">
          <div className="flex flex-col justify-between min-h-auto sm:min-h-0 max-w-2xl">
            <div>
            <h2 className="text-2xl sm:text-5xl">
              {content.signinTitleStart}{" "}<span className="text-[var(--dusty-rose)]">{content.signinTitleSpan}</span>{" "}{content.signinTitleEnd}
            </h2>
            <p className="mt-4">{content.signinBody}</p>
            </div>

            <div className="absolute bottom-0 sm:static max-w-[700px] sm:-ml-[85px] sm:mb-0 sm:mt-[26px] ">
              <img src={women} alt="Bossador women" />
            </div>
          </div>

          <MessageDisplay message={message} setMessage={setMessage}/>

          <AuthButtons setMessage={setMessage}/>
        </div>
      </main>
    </>
  );
}