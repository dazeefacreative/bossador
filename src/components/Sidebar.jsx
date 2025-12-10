import React from "react";
import "./Sidebar.css";
import { useNavigate } from "react-router-dom";
import { icons } from "./icons";

export default function Sidebar() {

  const navigate = useNavigate();

  const handleDashboard = () => {
    navigate("/");
  };

  const handleContent = () => {
    navigate("/exclusive-contents");
  };

  const handleSubscription = () => {
    navigate("/subscribe");
  };

  const handleMentorship = () => {
    navigate("/mentorship");
  };

  const handleWorkshop = () => {
    navigate("/workshops");
  };

  const handleNewsletter = () => {
    navigate("/newsletter");
  };

  const handleConsultation = () => {
    navigate("/consultation");
  };

  const handleHelp = () => {
    navigate("/help");
  };

  

  return (
    <>
      <div className="sidebar">
        <ul>
          <li onClick={handleDashboard}>
            <span>{icons.dashboard}</span>
            Dashboard
          </li>

          <li onClick={handleContent}>
            <span>{icons.blog}</span>
            Exclusive Contents
          </li>

          <li onClick={handleMentorship}>
            <span>{icons.mentorship}</span>
            Mentorship & Coaching
          </li>

          <li onClick={handleWorkshop}>
            <span>{icons.tool}</span>
            Courses & Workshops
          </li>

          <li onClick={handleSubscription}>
            <span>{icons.subsrciption}</span>
            Subscription Page
          </li>

          <li onClick={handleNewsletter}>
            <span>{icons.newspaper}</span>
            Get Newsletter
          </li>

          <li onClick={handleConsultation}>
            <span>{icons.consultant}</span>
            Consultation
          </li>
        </ul>
          <div>
            <span className="text-xs mx-2">Having any issue?</span> 
            <div className="flex row gap-1 cursor-pointer" onClick={handleHelp}>
              <span>{icons.help}</span>
              Help
            </div>            
          </div>

      </div>
    </>
  );
}
