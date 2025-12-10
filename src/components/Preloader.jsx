import React from "react";
import logo from "../assets/icons/m-motif.png";

export default function Preloader() {
  const preloaderStyle = {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 9999,
  };

  const logoStyle = {
    width: "120px",
    height: "auto",
    animation: "spin 3s linear infinite",
  };

  const keyframes = `
    @keyframes spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
  `;

  return (
    <>
      <style>{keyframes}</style>
      <main style={preloaderStyle}>
        <img src={logo} alt="Loading..." style={logoStyle} />
      </main>
    </>
  );
}