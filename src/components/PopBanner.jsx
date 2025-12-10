import { useState, useEffect } from "react";
import logo from "../assets/icons/Bossador logo2.png"
import { useContent } from "../content/web-content";

import "./PopBanner.css"

export default function PopBanner(){
const [showPopup, setShowPopup] = useState(false);
const {loading, content, error} = useContent();

  useEffect(() => {
    const handleLoad = () => {
      setTimeout(() => {
        setShowPopup(true);
      }, 5000); 
    };

    if (document.readyState === "complete") {
      handleLoad();
    } else {
      window.addEventListener("load", handleLoad);
    }

    return () => window.removeEventListener("load", handleLoad);
  }, []);

   if (!showPopup) return null;
   if (loading) return <div>loading...</div>
   if (error) return <div>Error loading page!</div>

    return(
    <section className="popbanner-section">
      <div className="popbanner-wrap">
        <img src={logo} alt="Bossador logo"/>
        <p>{content.popBody}</p>
        <a href="https://mumbossador.com">Go back to{" "}<span>Mumbossador →</span></a>
      </div>
    </section>
    )
}