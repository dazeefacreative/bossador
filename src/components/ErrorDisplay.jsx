import React, { useEffect, useState } from "react";

export default function ErrorDisplay({ message, setMessage }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (message.err || message.success) {
      setShow(true);

      const timer = setTimeout(() => {
        setShow(false);
        setMessage({ err: "", success: "" });
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [message]);

  // Dynamic colour change
  const isError = Boolean(message.err);
  const isSuccess = Boolean(message.success);

  const style = {
    position: "fixed",
    top: "20%",
    right: "20px",
    background: isError ? "#ffdddd" : "#ddffdd",
    borderLeft: isError ? "4px solid #de1f22ff" : "4px solid #339a36ff",
    padding: "12px 18px",
    borderRadius: "6px",
    color: isError ? "var(--cherry-red)" : "var(--espresso-brown)",
    maxWidth: "300px",
    zIndex: 9999,
    transform: show ? "translateX(0%)" : "translateX(100%)",
    opacity: show ? 1 : 0,
    transition: "transform 0.5s ease, opacity 0.5s ease",
  };

  if (!message.err && !message.success) return null;

  return (
    <div style={style}>
      {message.err && <p>{message.err}</p>}
      {message.success && <p>{message.success}</p>}
    </div>
  );
}
