import React, { createContext, useContext, useEffect, useState } from "react";
import { auth, fetchUserFromBackend } from "../components/Firebase";
import { onAuthStateChanged } from "firebase/auth";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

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
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const updateSubscription = (subscription) => {
    setUser((prev) => ({
      ...prev,
      subscription,
    }));
  };

  return (
    <AuthContext.Provider value={{ user, setUser, updateSubscription, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);