import React, { useState } from "react";
import {icons} from "./icons";
import { Icon } from "@iconify/react";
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
      if (error.code === "auth/email-already-in-use") {
        setMessage({ err: "Email is already in use. Try logging in." });
      } else if (error.code === "auth/invalid-email") {
        setMessage({ err: "Invalid email address" });
      } else if (error.code === "auth/password-does-not-meet-requirements") {
        setMessage({ err: "Password must contain at least 8 characters, including an upper case, lower case and numeric character" });
      } else {
        setMessage({ err: error.message });
      }
    } finally {
      setMailClickLoading(false);
    }
  };


  const loginWithEmail = async () => {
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

      } else if (error.code === "auth/popup-closed-by-user") {
        setMessage({ err: "Popup closed before completing sign in." });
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
    <div className="z-10 flex flex-col gap-4 sm:gap-6 w-full sm:w-[425px] bg-white rounded-md px-10 sm:px-16 py-6 sm:py-10 text-[var(--espresso-brown)] shadow-[-10px_0_4px_0_rgba(0,0,0,0.48)]">

      {!isRegister && (
        <>
          <span className="text-xl sm:text-3xl">Login</span>

          {/* Google Login */}
          <button
            className="w-full flex items-center justify-center gap-5 bg-[#6a3fff] text-white p-2.5 border border-solid rounded-1 cursor-pointer text-md font-inherit disabled:animate-pulse disabled:cursor-not-allowed disabled:bg-[#333]"
            onClick={useGoogleLogin}
            disabled={googleClickLoading}
          >
            {googleClickLoading ? (
              <>
                <Icon icon="line-md:loading-alt-loop" /> Signing in...
              </>
            ) : (
              <>
                <Icon className="bg-white p-0.5 rounded-full w-5 h-5 flex items-center justify-center" icon="logos:google-icon" />
                Sign in with Google
              </>
            )}
          </button>

          {/* Divider */}
          <div className="flex items-center justify-between gap-2.5">
            <div className="h-[0.45px] w-full bg-black"></div>
            <span>or</span>
            <div className="h-[0.45px] w-full bg-black"></div>
          </div>

          {/* Email Login */}
          <div className="flex flex-col gap-2">
            <div className="relative w-full">
              {icons.email}
              <input
                className="w-full my-1 px-3 py-3 pl-10 border border-[#ccc] rounded-1 text-3 font-[lufga,arial,helvetica,sans-serif] placeholder:opacity-40 placeholder:font-[lufga,arial,helvetica,sans-serif]"
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="relative w-full">
              {icons.password}
              <input
                className="w-full my-1 px-3 py-3 pl-10 border border-[#ccc] rounded-1 text-3 font-[lufga,arial,helvetica,sans-serif] placeholder:opacity-40 placeholder:font-[lufga,arial,helvetica,sans-serif]"
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button
            onClick={loginWithEmail}
            className="w-full flex items-center justify-center gap-6 rounded-md cursor-pointer bg-[var(--cherry-red)] text-white px-5 py-2.5 border-none text-[1rem] hover:bg-[#5B1E26] disabled:bg-[#333] disabled:cursor-not-allowed disabled:animate-pulse"
            disabled={mailClickLoading}
          >
            {mailClickLoading ? (
              <>
                <Icon icon="line-md:loading-alt-loop" /> Logging in...
              </>
            ) : (
              "Login with Email"
            )}
          </button>

          <p className="text-3 break-words m-0 text-center">
            Don’t have an account?{" "}
            <span className="text-[var(--cherry-red)] cursor-pointer underline" onClick={() => setIsRegister(true)}>
              Create an account
            </span>
          </p>
        </>
      )}

      {isRegister && (
        <>
          <span className="text-xl sm:text-3xl">Sign up</span>

          {/* Google Sign Up */}
          <button
            className="w-full flex items-center justify-center gap-5 bg-[#6a3fff] text-white p-2.5 border border-solid rounded-1 cursor-pointer text-md font-inherit disabled:animate-pulse disabled:cursor-not-allowed disabled:bg-[#333]"
            onClick={useGoogleLogin}
            disabled={googleClickLoading}
          >
            {googleClickLoading ? (
              <>
                <Icon icon="line-md:loading-alt-loop" /> Signing up...
              </>
            ) : (
              <>
                <Icon className="bg-white p-0.5 rounded-full w-5 h-5 flex items-center justify-center" icon="logos:google-icon" />
                Sign up with Google
              </>
            )}
          </button>

          {/* Divider */}
          <div className="flex items-center justify-between gap-2.5">
            <div className="h-[0.45px] w-full bg-black"></div>
            <span>or</span>
            <div className="h-[0.45px] w-full bg-black"></div>
          </div>

          {/* Register Inputs */}
          <div className="flex flex-col gap-2">
            <div className="relative w-full">
              {icons.user}
              <input
                className="w-full my-1 px-3 py-3 pl-10 border border-[#ccc] rounded-1 text-3 font-[lufga,arial,helvetica,sans-serif] placeholder:opacity-40 placeholder:font-[lufga,arial,helvetica,sans-serif]"
                type="text"
                placeholder="Username"
                value={name}
                onChange={nameChange}
              />
            </div>
            <div className="relative w-full">
              {icons.email}
              <input
                className="w-full my-1 px-3 py-3 pl-10 border border-[#ccc] rounded-1 text-3 font-[lufga,arial,helvetica,sans-serif] placeholder:opacity-40 placeholder:font-[lufga,arial,helvetica,sans-serif]"
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="relative w-full">
              {icons.password}
              <input
                className="w-full my-1 px-3 py-3 pl-10 border border-[#ccc] rounded-1 text-3 font-[lufga,arial,helvetica,sans-serif] placeholder:opacity-40 placeholder:font-[lufga,arial,helvetica,sans-serif]"
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div className="relative w-full">
              {icons.password}
              <input
                className="w-full my-1 px-3 py-3 pl-10 border border-[#ccc] rounded-1 text-3 font-[lufga,arial,helvetica,sans-serif] placeholder:opacity-40 placeholder:font-[lufga,arial,helvetica,sans-serif]"
                type="password"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
          </div>

          <button
            onClick={registerWithEmail}
            className="w-full flex items-center justify-center gap-6 rounded-md cursor-pointer bg-[var(--cherry-red)] text-white px-5 py-2.5 border-none text-[1rem] hover:bg-[#5B1E26] disabled:bg-[#333] disabled:cursor-not-allowed disabled:animate-pulse"
            disabled={mailClickLoading}
          >
            {mailClickLoading ? (
              <>
                <Icon icon="line-md:loading-alt-loop" /> Creating...
              </>
            ) : (
              "Create Account"
            )}
          </button>

          <p className="text-3 break-words m-0 text-center">
            Already have an account?{" "}
            <span className="text-[var(--cherry-red)] cursor-pointer underline" onClick={() => setIsRegister(false)}>
              Login
            </span>
          </p>
        </>
      )}

      <button
        className="text-center text-sm cursor-pointer hover:-translate-y-0.5 transition-transform duration-200"
        onClick={(e) => {
          e.preventDefault();
          navigate("/help");
        }}
      >
        Get help signing in
      </button>

    </div>
  );
}