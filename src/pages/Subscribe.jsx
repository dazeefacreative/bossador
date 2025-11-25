import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";


export default function Subscribe() {
  const { user, updateSubscription } = useAuth();
  const [plan, setPlan] = useState("basic");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubscribe = async () => {
  if (!user) {
    setMessage("You must be logged in to subscribe.");
    return;
  }

  const startDate = new Date();
  const endDate = new Date();

  // Set duration based on selected plan
  switch (plan) {
    case "Monthly":
      endDate.setMonth(endDate.getMonth() + 1);
      break;
    case "Quarterly":
      endDate.setMonth(endDate.getMonth() + 3);
      break;
    case "Yearly":
      endDate.setFullYear(endDate.getFullYear() + 1);
      break;
    default:
      endDate.setMonth(endDate.getMonth() + 1);
  }

  const payload = {
    uid: user.uid,
    subscription: {
      plan,
      startDate: startDate.toISOString().split("T")[0],
      endDate: endDate.toISOString().split("T")[0],
    },
  };

  try {
    const res = await fetch("https://mumbossador.com/api/update_subscription.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();

    if (data.status === "success") {
      updateSubscription(payload.subscription);
      navigate("/");
    } else {
      setMessage(data.message || "Subscription failed");
    }
  } catch (err) {
    setMessage("Something went wrong. Please try again.");
  }
};

  return (
    <main>
      <Header />
      <section>
      <div className="subscribe-page">
      <h2>Choose a Subscription Plan</h2>
      <select value={plan} onChange={(e) => setPlan(e.target.value)}>
        <option value="Monthly">Monthly</option>
        <option value="Quarterly">Quarterly</option>
        <option value="Yearly">Yearly</option>
      </select>
      <button onClick={handleSubscribe}>Subscribe</button>
      {message && <p className="error-message">{message}</p>}
    </div>
      </section>

    </main>

  );
}