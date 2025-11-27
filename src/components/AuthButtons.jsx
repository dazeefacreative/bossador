import React, { useState } from "react";
import { FaRegUser } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { RiLockPasswordLine } from "react-icons/ri";
import { FcGoogle } from "react-icons/fc";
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
  const [loading, setLoading] = useState(false);

  const handleMessage = (msg) => {
    setMessage(msg);
  };

  const navigate = useNavigate();
  const { setUser } = useAuth();

  const registerWithEmail = async () => {
    if (!name.trim()) {
      handleMessage({ err: "Name is required" });
      return;
    }
    if (password !== confirmPassword) {
      handleMessage({ err: "Passwords do not match" });
      return;
    }

    setLoading(true);
    try {
      const user = await handleEmailSignup(name, email, password);
      if (user) {
        await handlePostLogin(user, setUser);
        handleMessage({ success: "Success" });
        navigate("/");
      }
    } catch (error) {
      handleMessage({ err: error.message });
    } finally {
      setLoading(false);
    }
  };

  const handleEmailLoginClick = async () => {
    if (!email.trim() || !password.trim()) {
      handleMessage({ err: "Email and password is required" });
      return;
    }

    setLoading(true);
    try {
      const user = await handleEmailLogin(email, password);
      if (user) {
        await handlePostLogin(user, setUser);
        navigate("/");
      }
    } catch (error) {
      if (error.code === "auth/wrong-password") {
        handleMessage({ err: "Incorrect password" });
      } else if (error.code === "auth/user-not-found") {
        handleMessage({ err: "This email does not exist, please register." });
      } else if (error.code === "auth/invalid-credential") {
        handleMessage({ err: "Invalid credential, please check email and password" });
      } else {
        handleMessage({ err: error.message });
      }
    } finally {
      setLoading(false);
    }
  };

  const useGoogleLogin = async () => {
    setLoading(true);
    try {
      const user = await handleGoogleLogin();
      if (user) {
        await handlePostLogin(user, setUser);
        navigate("/");
      }
    } catch (error) {
      if (error.code === "auth/account-exists-with-different-credential") {
        handleMessage({
          err: "This email is already registered with a password. Please login using your password.",
        });
      } else {
        handleMessage({ err: error.message });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-form">
      {!isRegister && (
        <>
          <div>
            <h3>Login</h3>
            <p className="toggleText">
              Not registered?{" "}
              <span className="toggleLink" onClick={() => setIsRegister(true)}>
                Create an account
              </span>
            </p>
          </div>

          <button className="googleBtn" onClick={useGoogleLogin} disabled={loading}>
            <FcGoogle className="googleIcon" />
            Sign in with Google
          </button>

          <div className="breaker">
            <div style={{ width: "100%", height: "0.45px", backgroundColor: "#000" }}></div>
            <span>or</span>
            <div style={{ width: "100%", height: "0.45px", backgroundColor: "#000" }}></div>
          </div>

          <div>
            <div className="inputGroup">
              <MdEmail className="inputIcon" />
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="inputGroup">
              <RiLockPasswordLine className="inputIcon" />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <div className="signup-wrap">
            <button onClick={handleEmailLoginClick} className="btn loginBtn" disabled={loading}>
            {loading ? (
              <>
                <span className="spinner" /> Logging in...
              </>
            ) : (
              "Log In with Email"
            )}
          </button>
          </div>
        </>
      )}

      {isRegister && (
        <>
          <div>
            <h3>Sign up</h3>
            <p className="toggleText">
              Already have an account?{" "}
              <span className="toggleLink" onClick={() => setIsRegister(false)}>
                Log in
              </span>
            </p>
          </div>

          <button className="googleBtn" onClick={useGoogleLogin} disabled={loading}>
            <FcGoogle className="googleIcon" />
            Sign in with Google
          </button>

          <div className="breaker">
            <div style={{ width: "100%", height: "0.45px", backgroundColor: "#000" }}></div>
            <span>or</span>
            <div style={{ width: "100%", height: "0.45px", backgroundColor: "#000" }}></div>
          </div>

          <div>
            <div className="inputGroup">
              <FaRegUser className="inputIcon" />
              <input
                type="text"
                placeholder="Username"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="inputGroup">
              <MdEmail className="inputIcon" />
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="inputGroup">
              <RiLockPasswordLine className="inputIcon" />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="inputGroup">
              <RiLockPasswordLine className="inputIcon" />
              <input
                type="password"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
          </div>

          <div className="signup-wrap">
            <button onClick={registerWithEmail} className="btn signupBtn" disabled={loading}>
              {loading ? (
                <>
                  <span className="spinner" /> Creating...
                </>
              ) : (
                "Create Account"
              )}
            </button>
          </div>
        </>
      )}

      <a href="/" style={{ textAlign: "center", fontSize: "10px" }}>
        Get help signing in
      </a>
    </div>
  );
}