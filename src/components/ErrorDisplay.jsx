import React, { useEffect, useState } from "react";

export default function ErrorDisplay({ message }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (message) {
      setShow(true);

      // Hide after 3 seconds
      const timer = setTimeout(() => {
        setShow(false);
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [message]);

  const style = {
    position: "fixed",
    top: "20%",
    right: "20px",
    background: "#ffdddd",
    borderLeft: "4px solid #ff4d4f",
    padding: "12px 18px",
    borderRadius: "6px",
    color: "var(--cherry-red)",
    maxWidth: "300px",
    zIndex: 9999,
    transform: show ? "translateX(0%)" : "translateX(100%)",
    opacity: show ? 1 : 0,
    transition: "transform 0.5s ease, opacity 0.5s ease",
  };

  if (!message) return null;

  return (
    <div style={style}>
      <p>{message}</p>
    </div>
  );
}
