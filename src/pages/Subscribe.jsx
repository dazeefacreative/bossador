import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useContent } from "../content/web-content";
import Preloader from "../components/Preloader";
import MessageDisplay from "../components/MessageDisplay";
import { loadStripe } from "@stripe/stripe-js";
import NoContent from "./NoContent";

// Stripe publishable key
const stripePromise = loadStripe("pk_test_51Sazz2QdYSCz200639zzaDgYDbUT4lf0Wy2MApuObPxUNiKzAkYueC9w0mH7nwayO7bLNjwnU0DWJNIQqdGeHYv300YX5IjnnQ");

export default function Subscribe() {
  const { user } = useAuth();
  const { content, loadingContent, error } = useContent();
  const [activePurchase, setActivePurchase] = useState(null);
  const [message, setMessage] = useState({err: "", success: ""});

  const handleSubscribe = async (selectedPlan) => {
  if (!user) {
    setMessage({err: "You must be logged in to subscribe."});
    return;
  }

  try {
    setMessage({err: "", success: ""});
    setActivePurchase(selectedPlan); // Track which plan is being purchased

    const res = await fetch("https://mumbossador.com/api/create_checkout_session.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ uid: user.uid, plan: selectedPlan })
    });

    const data = await res.json();
    console.log("Stripe session response:", data);

    if (data.url) {
    window.location.href = data.url;
    } else {
      setMessage({err: `${data.error} || Unable to start checkout`});
    }
  } catch (err) {
    console.error(err);
    setMessage({err: "Something went wrong. Please try again."});
  } finally {
    setActivePurchase(null); // Reset when done
  }
  };


  if (loadingContent) return <Preloader />;
  if (error) return <NoContent />

  return (
    <main>
      <section>
        <MessageDisplay message={message} setMessage={setMessage}/>
        <h3 style={{ marginBottom: "20px" }}>{content.subscribeTitle}</h3>
        <h4>{content.subscribeHint}</h4>
        <div className="subscribe-page">
          <p>{content.subscribeBody}</p>
          <div className="list">
            <ul>
              {content.whatToBenefit.slice(0,5).map((list, idx) => <li key={idx}>{list}</li>)}
            </ul>
            <ul>
              {content.whatToBenefit.slice(5).map((list, idx) => <li key={idx}>{list}</li>)}
            </ul>
          </div>
          <div className="plans-container">
            {content.subscriptionPlans.map((plan) => (
              <div key={plan.name} className="plan-box">
                <div className="plan-content">
                  <h4>{plan.name}</h4>
                  <p style={{fontSize: "12px"}}>{plan.description}</p>
                  <div className="discount">
                    <p>£{plan.originalPrice}</p>
                    <span>{plan.discount}</span>
                  </div>
                  <p className="price">£{plan.price}</p>
                  <button
                    className="purchase"
                    onClick={() => handleSubscribe(plan.name)}
                    disabled={activePurchase === plan.name? true : false}
                  >
                      {activePurchase === plan.name ? (
                        <>
                          <span className="spinner" /> Purchasing...
                        </>
                      ) : (
                        "Purchase"
                      )}
                  </button>

                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    </main>
  );
}
