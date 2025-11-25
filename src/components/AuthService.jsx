import { auth, googleProvider, saveUserToBackend, fetchUserFromBackend } from "./Firebase";
import {
  signInWithPopup,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";

// Signup: Save user to backend
export async function handleEmailSignup(name, email, password) {
  try {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    const user = result.user;

    await saveUserToBackend({
      uid: user.uid,
      name,
      email: user.email,
      provider: "email",
    });

    return user;
  } catch (err) {
    throw err;
  }
}

// Login: Authenticate only
export async function handleEmailLogin(email, password) {
  try {
    const result = await signInWithEmailAndPassword(auth, email, password);
    return result.user;
  } catch (err) {
    throw err;
  }
}

// Google login: Save only if new
export async function handleGoogleLogin() {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;

    const res = await fetch(`/api/users/${user.uid}`);
    if (res.status === 404) {
      await saveUserToBackend({
        uid: user.uid,
        name: user.displayName,
        email: user.email,
        provider: "google",
      });
    }

    return user;
  } catch (err) {
    throw err;
  }
}

// Post-login: Fetch and format user
export async function handlePostLogin(firebaseUser, setUser) {
  try {
    const userData = await fetchUserFromBackend(firebaseUser.uid);
    setUser(userData);
  } catch (err) {
    console.error("Failed to fetch user after login:", err);
    setUser(null);
  }
}