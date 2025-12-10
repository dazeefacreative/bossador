import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet";
import AuthButtons from "../components/AuthButtons";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import { useContent } from "../content/web-content"

import women from "../assets/images/Women.png";
import "./Signin.css";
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

      <main className="signup-section">
        <div className="signup-container">
          <div className="content-wrap">
            <h2>
              {content.signinTitleStart}{" "}<span>{content.signinTitleSpan}</span>{" "}{content.signinTitleEnd}
            </h2>
            <p>{content.signinBody}</p>
            <div className="hero-image">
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