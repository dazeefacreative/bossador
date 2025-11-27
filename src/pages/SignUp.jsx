import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet";
import AuthButtons from "../components/AuthButtons";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import women from "../assets/images/Women.png";
import "./Signin.css";
import ErrorDisplay from "../components/ErrorDisplay";
import Preloader from "../components/Preloader";

export default function Signup() {
  const [message, setMessage] = useState({err: "", success: ""});
  // const [errmessage, setErrMessage] = useState("");
  // const [successMessage, setSuccessMessage] = useState("");
  const { user, loading } = useAuth(); // ✅ Access user and loading
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && user) {
      navigate("/"); // ✅ Redirect if already logged in
    }
  }, [user, loading, navigate]);

  if (loading) return <Preloader />; // ✅ Prevent premature render

  return (
    <>
      <Helmet>
        <title>Signup | Bossador</title>
      </Helmet>

      <main className="signup-section">
        <div className="signup-container">
          <div className="content-wrap">
            <h2>
              Join <span>WOMEN</span> who attract
            </h2>
            <p>
              Sign up today and unlock exclusive content, steady leads, meaningful support, and the chance to connect with other women winning in the room.
            </p>
            <div className="hero-image">
              <img src={women} alt="Bossador women" />
            </div>
          </div>

          <ErrorDisplay message={message} setMessage={setMessage}/>

          <AuthButtons setMessage={setMessage}/>
        </div>
      </main>
    </>
  );
}