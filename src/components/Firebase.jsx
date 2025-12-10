import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCGAhdNOlPC8TUNE3qPvu_BEt8IHVg4YQg",
  authDomain: "mumbossador-f6dee.firebaseapp.com",
  projectId: "mumbossador-f6dee",
  storageBucket: "mumbossador-f6dee.firebasestorage.app",
  messagingSenderId: "299055260898",
  appId: "1:299055260898:web:0bd294da909903d825aabb",
  measurementId: "G-VR04SF718W"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// Save user to backend
export async function saveUserToBackend({ uid, name, email, provider, picture }) {
  try {
    const res = await fetch("https://mumbossador.com/api/save_user.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ uid, name, email, provider, picture }),
    });
    return await res.json();
  } catch (err) {
    console.error("Backend error:", err);
    return { status: "error", message: err.message };
  }
}

// Fetch user from backend
export async function fetchUserFromBackend(uid) {
  try {
    const res = await fetch(`https://mumbossador.com/api/get_user.php?uid=${uid}`);
    if (!res.ok) throw new Error("Failed to fetch user");
    const data = await res.json();

    if (data.status === "success") {
      return {
        uid: data.user.uid,
        name: data.user.name,
        email: data.user.email,
        provider: data.user.provider,
        picture: data.user.picture,
        subscription: {
          status: data.user.subscription_status || "inactive",
          plan: data.user.subscription_plan || null,
          startDate: data.user.subscription_start || null,
          endDate: data.user.subscription_end || null
        }
      };
    } else {
      throw new Error(data.message || "User not found");
    }
  } catch (err) {
    console.error("Backend fetch error:", err);
    return null;
  }
}
