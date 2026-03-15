import React, { useState } from "react";
import MessageDisplay from "../components/MessageDisplay";
import { loadStripe } from "@stripe/stripe-js";
import { icons } from "../components/icons";
import PageNavigation from "../components/PageNavigation";


// Stripe publishable key
const stripePromise = loadStripe("pk_test_51Sazz2QdYSCz200639zzaDgYDbUT4lf0Wy2MApuObPxUNiKzAkYueC9w0mH7nwayO7bLNjwnU0DWJNIQqdGeHYv300YX5IjnnQ");

export default function Subscribe({content, user}) {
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

  return (
    <main className="bg-[var(--background)]">
      <section className="xl:ml-[260px] xl:px-[100px] py-[50px] px-[5%]">
        <MessageDisplay message={message} setMessage={setMessage}/>
        {/* Page Navigation */}
        <PageNavigation 
        title = "Subscription"
        path = "/subscribe"
        pathTag = "Pick a plan"        
        />
        <h3 className="mb-4 text-2xl md:text-3xl">{content.subscribeTitle}</h3>
        <h4>{content.subscribeHint}</h4>
        <div className="bg-black text-white md:py-[40px] md:px-[70px] p-[20px] rounded-[20px] mt-5">
          <p className="font-bold">{content.subscribeBody}</p>
          <div className="flex flex-col pl-5 md:pl-0 md:flex-row my-7 font-light text-[12px] md:gap-10">
            <ul className="list-disc">
              {content.whatToBenefit.slice(0,5).map((list, idx) => <li className="leading-[180%]" key={idx}>{list}</li>)}
            </ul>
            <ul className="list-disc">
              {content.whatToBenefit.slice(5).map((list, idx) => <li className="leading-[180%]" key={idx}>{list}</li>)}
            </ul>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 my-5 w-full">
            {content.subscriptionPlans.map((plan) => (
              <div
                key={plan.name}
                className="flex flex-col cursor-pointer rounded-[14px] border-0 overflow-visible group"
              >
                <div className="flex-1 flex flex-col gap-1 bg-[#191919] p-5 rounded-[12px] relative z-2 text-center border border-white/30 hover:bg-[#2a2a2a] transition-all duration-300 ease-in-out">
                  <h4>{plan.name}</h4>
                  <p className="text-[12px]">{plan.description}</p>
                  <div className="flex items-center justify-center text-[12px] font-light">
                    <p>£{plan.originalPrice}</p>
                    <span className="bg-[var(--cherry-red)] px-2 py-1 rounded-full ml-2 text-xs no-underline group-hover:rotate-5 transition-all duration-300">
                      {plan.discount}
                    </span>
                  </div>
                  <p className="text-[28px]">£{plan.price}</p>
                  <button
                    className="bg-white flex justify-center text-black w-[70%] mx-auto rounded-full border-0 py-[5px] px-[20px] font-semibold text-[14px] cursor-pointer relative overflow-visible hover:bg-gray-400 transition-all duration-300 ease-in-out mt-auto"
                    onClick={() => handleSubscribe(plan.name)}
                    disabled={activePurchase === plan.name ? true : false}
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
