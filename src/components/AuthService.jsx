import { auth, googleProvider, saveUserToBackend } from "./Firebase";
import {
  signInWithPopup,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";

const REDIRECT_URL = "/"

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

export async function handleEmailLogin(email, password) {
  try {
    const result = await signInWithEmailAndPassword(auth, email, password);
    const user = result.user;

    await saveUserToBackend({
      uid: user.uid,
      name: user.displayName || "Anonymous",
      email: user.email,
      provider: "email",
    });

    return user;

  } catch (err) {
    throw err;
  }
}

export async function handleGoogleLogin() {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;

    await saveUserToBackend({
      uid: user.uid,
      name: user.displayName,
      email: user.email,
      provider: "google",
    });

    return user;

  } catch (err) {
    throw err;
  }
}
