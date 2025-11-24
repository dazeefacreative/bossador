// AuthContext.jsx
import React, { createContext, useContext, useEffect, useState } from "react";
import { auth, fetchUserFromBackend } from "../components/Firebase";
import { onAuthStateChanged } from "firebase/auth";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        try {
          const userData = await fetchUserFromBackend(currentUser.uid);
          setUser(userData);
        } catch (err) {
          console.error("Failed to fetch user from backend:", err);
          setUser(null);
        }
      } else {
        setUser(null);
      }
    });

    return () => unsubscribe();
  }, []);

  const updateSubscription = (subscription) => {
    setUser((prev) => ({ ...prev, subscription }));
  };

  return (
    <AuthContext.Provider value={{ user, setUser, updateSubscription }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
