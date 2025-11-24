// pages/Subscribe.jsx
import React, { useState } from "react";
import ErrorDisplay from "../components/ErrorDisplay";

export default function Subscribe({ user, updateSubscription }) {
  const [selectedPlan, setSelectedPlan] = useState("Monthly");
  const [message, setMessage] = useState("");

    const handleMessage = (msg) => {
    setMessage(msg);
    setTimeout(() => setMessage(""), 3000);
  };

  const plans = [
    { label: "1 Month", value: "Monthly", months: 1 },
    { label: "3 Months", value: "Quarterly", months: 3 },
    { label: "1 Year", value: "Yearly", months: 12 },
  ];

  const handleSubscribe = () => {
    const plan = selectedPlan;
    const startDate = new Date().toISOString();
    const endDate = new Date();
    const months = plans.find(p => p.value === selectedPlan).months;
    endDate.setMonth(endDate.getMonth() + months);

    fetch("https://mumbossador.com/api/update_subscription.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        uid: user.uid,
        plan,
        startDate,
        endDate: endDate.toISOString()
      })
    })
    .then((res) => res.json())
    .then((data) => {
      if (data.success) {
        handleMessage("Subscription successful 🎉");

        updateSubscription({
          plan,
          startDate,
          endDate: endDate.toISOString()
        });
      } else {
        handleMessage("Subscription failed: " + data.error);
      }
    })
    .catch((err) => console.error(err));
  };


  return (
    <main>
      <section>
        <ErrorDisplay message={message}/>
        <h2>Subscribe to access exclusive contents</h2>
        <div style={{ margin: "1rem 0" }}>
          {plans.map((p) => (
            <div key={p.value}>
              <input
                type="radio"
                id={p.value}
                name="plan"
                value={p.value}
                checked={selectedPlan === p.value}
                onChange={(e) => setSelectedPlan(e.target.value)}
              />
              <label htmlFor={p.value} style={{ marginLeft: "0.5rem" }}>
                {p.label}
              </label>
            </div>
          ))}
        </div>
        <button onClick={handleSubscribe}>Subscribe</button>
      </section>
      
    </main>
  );
}
