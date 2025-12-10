import React, { useState } from "react";
import {icons} from "./icons";
import { useNavigate } from "react-router-dom";
import {
  handleGoogleLogin,
  handleEmailSignup,
  handleEmailLogin,
  handlePostLogin,
} from "./AuthService";
import { useAuth } from "../context/AuthContext";

export default function AuthButtons({ setMessage }) {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [mailClickLoading, setMailClickLoading] = useState(false);
  const [googleClickLoading, setGoogleClickLoading] = useState(false);
  const navigate = useNavigate();
  const { setUser } = useAuth();

 function nameChange(e) {
  const toTitleCase = (str) => {
    return str
      .replace(/-/g, "")            // remove hyphens
      .replace(/\s+/g, " ")         // normalise spaces
      .trim()
      .split(" ")
      .map(word => {
        // ignore empty words
        if (!word) return "";

        // First letter uppercase, rest lowercase
        return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
      })
      .join(" ");
  };

  setName(toTitleCase(e.target.value));
}


  const registerWithEmail = async () => {
    if (!name.trim()) {
      setMessage({ err: "Name is required" });
      return;
    }
    if (password !== confirmPassword) {
      setMessage({ err: "Passwords do not match" });
      return;
    }

    setMailClickLoading(true);
    try {
      const user = await handleEmailSignup(name, email, password);
      if (user) {
        await handlePostLogin(user, setUser);
        setMessage({ success: "Success" });
        navigate("/");
      }
    } catch (error) {
      setMessage({ err: error.message });
    } finally {
      setMailClickLoading(false);
    }
  };


  const handleEmailLoginClick = async () => {
    if (!email.trim() || !password.trim()) {
      setMessage({ err: "Email and password is required" });
      return;
    }

    setMailClickLoading(true);
    try {
      const user = await handleEmailLogin(email, password);
      if (user) {
        await handlePostLogin(user, setUser);
        navigate("/");
      }
    } catch (error) {
      if (error.code === "auth/wrong-password") {
        setMessage({ err: "Incorrect password" });
      } else if (error.code === "auth/user-not-found") {
        setMessage({ err: "This email does not exist, please register." });
      } else if (error.code === "auth/invalid-credential") {
        setMessage({ err: "Invalid credential, please check email and password" });
      } else {
        setMessage({ err: error.message });
      }
    } finally {
      setMailClickLoading(false);
    }
  };

  const useGoogleLogin = async () => {
    setGoogleClickLoading(true);
    try {
      const user = await handleGoogleLogin();
      if (user) {
        await handlePostLogin(user, setUser);
        navigate("/");
      }
    } catch (error) {
      if (error.code === "auth/account-exists-with-different-credential") {
        setMessage({
          err: "This email is already registered with a password. Please login using your password.",
        });
      } else if (error.code === "auth/popup-blocked") {
        setMessage({ err: "Popup is blocked, please enable popup." });
      } else {
        setMessage({ err: error.message });
      }
    } finally {
      setGoogleClickLoading(false);
    }
  };

  return (
    <div className="signup-form">
      {!isRegister && (
        <>
          <h3>Login</h3>

          <button className="googleBtn" onClick={useGoogleLogin} disabled={googleClickLoading}>
            {googleClickLoading ? (
              <>
                <span className="spinner" /> Signing in...
              </>
            ) : (
              <>
              <span className="google-wrap">{icons.google}</span>
              Sign in with Google
            </>
            )}
          </button>

          <div className="breaker">
            <div style={{ width: "100%", height: "0.45px", backgroundColor: "#000" }}></div>
            <span>or</span>
            <div style={{ width: "100%", height: "0.45px", backgroundColor: "#000" }}></div>
          </div>

          <div>
            <div className="inputGroup">
              {icons.email}
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="inputGroup">
              {icons.password}
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <div className="signup-wrap">
            <button onClick={handleEmailLoginClick} className="btn signinBtn" disabled={mailClickLoading}>
            {mailClickLoading ? (
              <>
                <span className="spinner" /> Logging in...
              </>
            ) : (
              "Login with Email"
            )}
          </button>
          </div>
              <p className="toggleText">
              Don’t have an account?{" "}
              <span className="toggleLink" onClick={() => setIsRegister(true)}>
                Create an account
              </span>
            </p>
        </>
      )}

      {isRegister && (
        <>

          <h3>Sign up</h3>

          <button className="googleBtn" onClick={useGoogleLogin} disabled={googleClickLoading}>
            {googleClickLoading ? (
              <>
                <span className="spinner" /> Signing in...
              </>
            ) : (
              <>
              <span className="google-wrap">{icons.google}</span>
              Sign in with Google
            </>
            )}
          </button>

          <div className="breaker">
            <div style={{ width: "100%", height: "0.45px", backgroundColor: "#000" }}></div>
            <span>or</span>
            <div style={{ width: "100%", height: "0.45px", backgroundColor: "#000" }}></div>
          </div>

          <div>
            <div className="inputGroup">
              {icons.user}
              <input
                type="text"
                placeholder="Username"
                value={name}
                onChange={nameChange}
              />
            </div>

            <div className="inputGroup">
              {icons.email}
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="inputGroup">
              {icons.password}
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="inputGroup">
              {icons.password}
              <input
                type="password"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
          </div>

          <div className="signup-wrap">
            <button onClick={registerWithEmail} className="btn signinBtn" disabled={mailClickLoading}>
              {mailClickLoading ? (
                <>
                  <span className="spinner" /> Creating...
                </>
              ) : (
                "Create Account"
              )}
            </button>
          </div>
              <p className="toggleText">
              Already have an account?{" "}
              <span className="toggleLink" onClick={() => setIsRegister(false)}>
                Login
              </span>
            </p>
        </>
      )}

      <a href="/" style={{ textAlign: "center", fontSize: "10px" }}>
        Get help signing in
      </a>
    </div>
  );
}