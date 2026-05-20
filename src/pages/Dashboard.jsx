import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet";
import { getOrFetchPosts, sortPosts } from "../services/blogCache";
import { stripHtmlAndExcerptByWords } from "../utils/htmlUtils";
import { useNavigate } from "react-router-dom";

import Newsletter from "../components/Newsletter";
import mentorshipImg from "../assets/images/mentorship-image.png"

export default function Dashboard({content, user}) {
  const [showNewsletter, setShowNewsletter] = useState(false)
  const navigate = useNavigate();
  const go = (path) => navigate(path);
  
  const [post, setPost] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadPosts() {
      const { data, error: err } = await getOrFetchPosts("sticky", controller.signal);
  
      if (data !== null) {
        const sorted = sortPosts(data).slice(0, 1);
        setPost(sorted[0]);

      } else if (err) {
        setError(true);
      }

      setLoading(false);
    }

    loadPosts();
    return () => controller.abort();
  }, []);

  const formatDate = (dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  };

  const truncateText = (text, wordLimit) => {
    if (!text) return "";
    const words = text.split(" ");
    
    // If text is shorter than limit, just return it
    if (words.length <= wordLimit) return text;

    // Otherwise, slice it and add ...
    return words.slice(0, wordLimit).join(" ") + "...";
  };

  return (
    <main className="bg-[var(--background)]">
      <Helmet>
        <title>The Bossador Circle | Home</title>

        <meta
          name="description"
          content="A private room for women, especially mothers, who are ready to elevate their thinking, expand their capacity and strengthen their leadership identity."
        />

        {/* Open Graph */}
        <meta property="og:title" content="The Bossador Circle" />
        <meta
          property="og:description"
          content="Bossador is a private room for women, especially mothers, who are ready to elevate their thinking, expand their capacity and strengthen their leadership identity."
        />
        <meta property="og:image" content="https://bossador.mumbossador.com/images/Open-Graph-Image.jpg" />
        <meta property="og:url" content="https://bossador.mumbossador.com/" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="The Bossador Circle" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="The Bossador Circle" />
        <meta
          name="twitter:description"
          content="A growing community that supports and uplifts women and mothers."
        />
        <meta name="twitter:image" content="https://bossador.mumbossador.com/Open-Graph-Image.jpg" />

        {/* Canonical */}
        <link rel="canonical" href="https://bossador.mumbossador.com" />

        {/* JSON LD Schema */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "The Bossador Circle",
            "url": "https://bossador.mumbossador.com",
            "logo": "https://bossador.mumbossador.com/bossador192.png",
            "description":
              "A community for mothers built to inspire, empower, and make every woman feel valued.",
            "sameAs": [
              "https://www.facebook.com/mumbossador",
              "https://www.instagram.com/mumbossador",
              "https://www.linkedin.com/company/mumbossador"
            ]
          })}
        </script>

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            "name": "The Bossador Circle",
            "url": "https://bossador.mumbossador.com",
            "potentialAction": {
              "@type": "SearchAction",
              "target": "https://bossador.mumbossador.com/search?query={search_term}",
              "query-input": "required name=search_term"
            }
          })}
        </script>
      </Helmet>

      <section className="xl:ml-[260px] xl:px-[100px] py-[50px] px-[5%]">
        <h4>Hi, {user?.name? user.name : "there"}!</h4>
        <h5 className="mb-4">This is your dashboard where you get to see our exclusive contents and access updates!</h5>

        <div className="grid grid-cols-1 lg:grid-cols-6 gap-8">
          
          {/* Featured Blog */}
          {
            loading ? ( 
              <div className="animate-pulse flex flex-col gap-10 justify-between items-center md:flex-row bg-white p-6 sm:p-10 rounded-2xl shadow-md backdrop-blur-xs col-span-1 lg:col-span-6 relative overflow-hidden hover:scale-102 transition-all duration-300">
                
                {/* Text content */}
              <div className=" w-full max-w-[550px]">
                
                <div className="rounded-lg w-20 h-6 bg-gray-300 px-5 py-1 text-xs text-center"/>
                <div className="w-full max-w-[400px] text-[20px] my-4 h-10 bg-gray-400 rounded-lg"/>
                <div className="flex flex-col gap-2">
                  <div className="inline-block text-center text-gray-700 bg-gray-300 w-full text-sm px-5 py-1 h-4 rounded-lg"/>
                  <div className="inline-block text-center text-gray-700 bg-gray-300 w-full text-sm px-5 py-1 h-4 rounded-lg"/>
                  <div className="inline-block text-center text-gray-700 bg-gray-300 w-full text-sm px-5 py-1 h-4 rounded-lg"/>
                  <div className="inline-block text-center text-gray-700 bg-gray-300 w-full text-sm px-5 py-1 h-4 rounded-lg"/>
                  <div className="inline-block text-center text-gray-700 bg-gray-300 w-1/2 text-sm px-5 py-1 h-4 rounded-lg"/>
                </div>
                <div className="rounded-lg w-20 h-6 bg-gray-400 mt-4 px-5 py-1 text-xs text-center"/>
              </div>         

            {/* Image */}
            <div className="min-h-[200px] h-full w-full max-h-[500px] bg-gray-400 min-w-[300px] lg:min-w-[450px] h-auto object-cover rounded-xl"/>             
          </div>
            ) : error ? (
              <div className="col-span-1 lg:col-span-6 p-6 sm:p-10 rounded-2xl shadow-md backdrop-blur-xs bg-white">
                <p>Error loading featured blog post. Please try again later.</p>
              </div>
            ) :
            (
              <div className="flex flex-col gap-10 items-center md:flex-row bg-white p-6 sm:p-10 rounded-2xl shadow-md backdrop-blur-xs col-span-1 lg:col-span-6 relative overflow-hidden hover:scale-102 transition-all duration-300">
                
                {/* Text content */}
                  <div className="">
                { user &&
                  <span className="rounded-lg bg-[#F6EFE4] border border-[#F57D69] text-[#F57D69] px-5 py-1 text-xs text-center">
                  {post.featured && "Hot Topic"}
                </span>}
                <h3 className="max-w-[400px] text-[20px] my-4">{user? post.title : content.dashboardTitle}</h3>
                <p>{user? stripHtmlAndExcerptByWords(post.content, 50) : content.dashboardBody}</p>
                <button onClick={() => go(user? `blog/${post.slug}` : "signin")} 
                className="inline-block text-center text-gray-700 bg-gray-300 max-w-34 text-sm px-5 py-1 rounded-lg mt-4 hover:bg-gray-400 active:bg-gray-500">
                  {user? "+ Read More" : "Sign Up"}
                  </button>
              </div>         

            {/* Image */}
            <div 
            onClick={()=> go(user? `/blog/${post.slug}` : "")}
            className="w-full min-w-[300px] md:min-w-[450px] h-auto object-cover rounded-xl">
              <img
                src={user? post.featured_image : content.featuredImg}
                alt={user? post.title : content.dashboardTitle}
                className="w-full h-full rounded-xl"
              />
            </div> 

          </div>

            )}

          {/* Subscription Details */}
          <div className="col-span-1 lg:col-span-3 p-6 sm:p-10 rounded-2xl shadow-md backdrop-blur-xs bg-[#1F1C1C] hover:scale-102 transition-all duration-300">
            <div className="text-white mb-2 font-bold">Your subscription details</div>
            <p className="text-gray-300">Subscription Plan: <span className="text-white">{user?.subscription?.plan || "No subscription plan"}</span></p>
            <p className="text-gray-300">Purchase Date: <span className="text-white">{user?.subscription?.startDate ? formatDate(user.subscription.startDate) : "---"}</span></p>
            <p className="text-gray-300">Expires on: <span className="text-white">{user?.subscription?.endDate ? formatDate(user.subscription.endDate) : "---"}</span></p>
            <button onClick={() => go("/subscribe")} className="inline-block text-gray-700 bg-gray-100 text-sm px-5 py-1 rounded-lg mt-4 hover:bg-gray-300 active:bg-gray-400 mr-4">Manage Subscription</button>
            <button onClick={() => go("/help")} className="inline-block cursor-pointer text-center text-gray-700 bg-[var(--dusty-rose)] max-w-34 text-sm px-5 py-1 rounded-lg mt-4 hover:bg-[var(--dusty-rose)]/60 active:bg-gray-400">Report issue</button>
          </div>

          {/* Newsletter */}
          <div className="col-span-1 lg:col-span-3 p-6 sm:p-10 rounded-2xl shadow-md backdrop-blur-xs bg-[var(--cherry-red)] hover:scale-102 transition-all duration-300">
            <div className="text-white mb-2 font-bold">{content.newsletterTitle}</div>
            <p className="text-gray-300 mb-2">{content.newsletterBody[0]}</p>
            {!showNewsletter ? (
              <button
                onClick={() => setShowNewsletter(true)}
                className="inline-block text-gray-700 bg-gray-100 text-sm px-5 py-1 rounded-lg mt-4 hover:bg-gray-300 active:bg-gray-400 cursor-pointer"
              >
                Drop Email
              </button>
            ) : (
              <Newsletter />
            )}
          </div>

          {/* Mentorship & Coaching */}
          <div className="col-span-1 lg:col-span-6 bg-white pr-0 md:pr-80 p-6 sm:p-10 rounded-2xl shadow-md backdrop-blur-xs relative overflow-hidden flex flex-col md:flex-row gap-5 hover:scale-102 transition-all duration-300">
            <div className="flex flex-col gap-2 max-w-full md:max-w-xl">
              <div className="text-[var(--espresso-brown)] mb-2 font-bold">Mentorship & Coaching</div>
              <p>Unlock your potential with expert mentorship and coaching. Get personalised guidance, practical strategies, and the confidence to take bold steps toward your goals. Sign up today and start growing with support that actually works!</p>
              <div className="flex items-center gap-4">
              <button onClick={() => window.Calendly.initPopupWidget({url: "https://calendly.com/mumbossador/30min" })} className="inline-block cursor-pointer text-center text-gray-700 bg-[var(--dusty-rose)] max-w-34 text-sm px-5 py-1 rounded-lg mt-4 hover:bg-[var(--dusty-rose)]/60 active:bg-gray-400">Book a call</button>
              <button onClick={() => go("/mentorship")} className="inline-block text-center text-gray-700 bg-gray-300 max-w-34 text-sm px-5 py-1 rounded-lg mt-4 hover:bg-gray-400 active:bg-gray-500">+ Read More</button>
              </div>
            </div>
            <div className="h-full object-cover absolute -right-1 top-0 -z-1 md:-z-0">
              <img className="h-full w-full" src={mentorshipImg} alt="Mentorship & Coaching" />
            </div>
          </div>

        </div>
      </section>

    </main>
  );
}
