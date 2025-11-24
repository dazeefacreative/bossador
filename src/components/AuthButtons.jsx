import React, { useState } from "react";
import { FaRegUser } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { RiLockPasswordLine } from "react-icons/ri";
import { FcGoogle } from "react-icons/fc";
import {
  handleGoogleLogin,
  handleEmailSignup,
  handleEmailLogin,
} from "./AuthService";

export default function AuthButtons() {
  
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  const registerWithEmail = async () => {
        if (!name.trim()) {
      setMessage("Name is required");
      return;
    }
    if (password !== confirmPassword) {
      setMessage("Passwords do not match");
      return;
    }
    await handleEmailSignup(name, email, password);
  };

  const handleEmailLoginClick = async (e) => {
    if(!email.trim() || !password.trim()){
      setMessage("Email and password is required");
      return;
    }
  try {
    const user = await handleEmailLogin(auth, email, password);
  } catch (error) {
    if (error.code === "auth/wrong-password") {
      setMessage("Incorrect password");
    } else if (error.code === "auth/user-not-found") {
      setMessage("This email does not exist, please register.");
    } else if (error.code === "auth/invalid-credential") {
      setMessage("This account was created using Google. Sign in with Google.");
    } else {
      setMessage(error.message);
    }
  }
};

const useGoogleLogin = async () =>{
  try{
    await handleGoogleLogin();
  } catch (error) {
    if (error.code === "auth/account-exists-with-different-credential") {
    setMessage("This email is already registered with a password. Please login using your password.");
  } else {
    setMessage(error.message);
  }
}
}


  return (
      <div className="signup-form">

        {/* LOGIN FORM */}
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

            <button className="googleBtn" onClick={useGoogleLogin}>
            <FcGoogle className="googleIcon"/>
            Sign in with Google
            </button>

            <div className="breaker">
              <div style={{width: "100%", height: "0.45px", backgroundColor: "#000"}}></div>
              <span>or</span>
              <div style={{width: "100%", height: "0.45px", backgroundColor: "#000"}}></div>
            </div>
            
            <div>
              {/* Email */}
            <div className="inputGroup">
              <MdEmail className="inputIcon" />
              <input
                type="email"
                
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {/* Password */}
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
              <button
                onClick={handleEmailLoginClick}
                className="btn loginBtn"
              >
                Log In with Email
              </button>

            </div>
          </>
        )}

        {/* REGISTER FORM */}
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

            <button className="googleBtn" onClick={handleGoogleLogin}>
            <FcGoogle className="googleIcon"/>
            Sign in with Google
            </button>

            <div className="breaker">
              <div style={{width: "100%", height: "0.45px", backgroundColor: "#000"}}></div>
              <span>or</span>
              <div style={{width: "100%", height: "0.45px", backgroundColor: "#000"}}></div>
            </div>

            <div>
              {/* Username */}
            <div className="inputGroup">
              <FaRegUser className="inputIcon" />
              <input
              
                type="text"
                placeholder="Username"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            {/* Email */}
            <div className="inputGroup">
              <MdEmail className="inputIcon" />
              <input
              
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {/* Password */}
            <div className="inputGroup">
              <RiLockPasswordLine className="inputIcon" />
              <input
              
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {/* Confirm Password */}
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
              <button onClick={registerWithEmail} className="btn signupBtn">
                Create Account
              </button>

            </div>

          </>
        )}
        <a href="/" style={{textAlign: "center", fontSize: "10px"}}>Get help signing in</a>
      </div>
  );
}
