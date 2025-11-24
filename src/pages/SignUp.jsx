import React, { useState } from "react";
import { Helmet } from "react-helmet";
import AuthButtons from "../components/AuthButtons";
import women from "../assets/images/Women.png";
import "./Signin.css";
import ErrorDisplay from "../components/ErrorDisplay";

export default function Signup() {
  const [message, setMessage] = useState("");

  return (
    <>
      <Helmet>
        <title>Signup | Bossador</title>
      </Helmet>

      <main className="section">
        <div className="signup-container">
          <div className="content-wrap">
            <h2>Join <span>WOMEN</span> who attract</h2>
            <p>Sign up today and unlock exclusive content, steady leads, meaningful support, and the chance to connect with other women winning in the room.</p>
            <div className="hero-image">
              <img src={women} alt="Bossador women" />
            </div>
          </div>

          <ErrorDisplay message={message}/>

          <AuthButtons setMessage={setMessage} />
        </div>
      </main>
    </>
  );
}
