import { useEffect, useRef } from "react";
import { signOut } from "firebase/auth";
import { auth } from "../components/Firebase";

const INACTIVITY_LIMIT = 2 * 60 * 60 * 1000; // 2 hours

export default function useAutoLogout(user) {
  const timer = useRef(null);

  useEffect(() => {
    if (!user) return;

    const resetTimer = () => {
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => {
        signOut(auth);
        localStorage.removeItem("loginTime");
      }, INACTIVITY_LIMIT);
    };

    const events = ["mousemove", "keydown", "click", "scroll", "touchstart"];

    events.forEach((event) => window.addEventListener(event, resetTimer));

    resetTimer(); // Start the timer on mount

    return () => {
      events.forEach((event) => window.removeEventListener(event, resetTimer));
      if (timer.current) clearTimeout(timer.current);
    };
  }, [user]);
}