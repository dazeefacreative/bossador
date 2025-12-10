import { auth, googleProvider, saveUserToBackend, fetchUserFromBackend } from "./Firebase";
import {
  signInWithPopup,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "firebase/auth";

import { avatars } from "./DisplayPicture";


// Signup with Email
export async function handleEmailSignup(name, email, password) {
  try {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    const user = result.user;

    const randomIndex = Math.floor(Math.random() * avatars.length);
    const randomAvatar = avatars[randomIndex];

    await saveUserToBackend({
      uid: user.uid,
      name,
      email: user.email,
      provider: "email",
      picture: randomAvatar
    });

    return user;
  } catch (err) {
    throw err;
  }
}



// Login with Email
export async function handleEmailLogin(email, password) {
  try {
    const result = await signInWithEmailAndPassword(auth, email, password);
    return result.user;
  } catch (err) {
    throw err;
  }
}



// Google Login
export async function handleGoogleLogin() {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;

    let existingUser = null;

    try {
      existingUser = await fetchUserFromBackend(user.uid);
    } catch (error) {
      // Not found means new user
    }

    if (!existingUser) {

      const newImgURL = user.photoURL
      

      await saveUserToBackend({
        uid: user.uid,
        name: user.displayName,
        email: user.email,
        provider: "google",
        picture: user.photoURL
      });
    }

    return user;
  } catch (err) {
    throw err;
  }
}



// Post Login
export async function handlePostLogin(firebaseUser, setUser) {
  try {
    const userData = await fetchUserFromBackend(firebaseUser.uid);
    setUser(userData);
  } catch (err) {
    console.error("Failed to fetch user after login:", err);
    setUser(null);
  }
}
