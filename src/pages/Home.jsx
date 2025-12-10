import React, { useState } from "react";
import { Helmet } from "react-helmet";
import { useAuth } from "../context/AuthContext";
import blogfeaturedimg from "../assets/images/BlogFeatured.png"
import { useContent } from "../content/web-content";
import NoContent from "./NoContent";
import Preloader from "../components/Preloader";
import Newsletter from "../components/Newsletter";

const words = "The World Economic Forum reports that communities grow stronger when women are supported, included, and given the space to thrive. Women are the backbone of families, businesses, and economies, yet their work is often unseen and their voices overlooked. Still, we continue to show up with grace, courage, and the determination to build something better."

export default function Home() {
  const [show, setShow] = useState(false)
  const {content, loadingContent, error} = useContent()
  const {user} = useAuth()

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

  if (error) return <NoContent/>
  if (loadingContent) return <Preloader/>

  return (
    <main>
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

      <section>
        <h4>Hi, {user?.name && user.name}!</h4>
        <h5 className="mb-4">Check out our latest blog post made for you!</h5>
        <div className="grid grid-cols-6 gap-8">
          <div className="grid grid-cols-2 bg-white p-10 rounded-2xl shadow-md backdrop-blur-xs col-span-6 flex-row g-30 overflow-hidden relative">
            <div className="flex-column g-10">
              <div className="smbtn pry w-50 text-center">Events</div>
              <h3 className="blog-title">What Women in business need to start doing</h3>
              <h5>Hot topic from World Economic Forum</h5>
              <p className="blog-body">{truncateText(words, 35)}</p>
            </div>
            <div className="absolute overflow-hidden mx-w-l h-md rounded-lg -bottom-5 right-10">
              <img src={blogfeaturedimg} alt="Global world summit" />
            </div>
          </div>
          <div className="col-span-3 p-10 rounded-2xl shadow-md backdrop-blur-xs bg-gray-700 hover:bg-gray-800">
            <div className="text-white mb-2 font-bold">Your subscription details</div>
            <p className="text-gray-300">Subscription Plan: {" "}<span className="text-white">{user.subscription.plan}</span></p>
            <p className="text-gray-300">Purchase Date: {" "}<span className="text-white">{formatDate(user.subscription.startDate)}</span></p>
            <p className="text-gray-300">Expires on: {" "}<span className="text-white">{formatDate(user.subscription.endDate)}</span></p>
            <a href="/subscribe" className="inline-block text-gray-700 bg-gray-100 text-sm px-2 py-1 rounded-sm mt-4 hover:bg-gray-300 active:bg-gray-400">Manage Subscription</a>
          </div>
          <div className="col-span-3 p-10 rounded-2xl shadow-md backdrop-blur-xs  bg-[var(--cherry-red)] hover:opacity-80">
            <div className="text-white mb-2 font-bold">{content.newsletterTitle}</div>
              <p className="text-gray-300 mb-2">{content.newsletterBody[0]}</p>            
            {!show && (
              <a
                onClick={() => setShow(true)}
                className="inline-block text-gray-700 bg-gray-100 text-sm px-2 py-1 rounded-sm mt-4 hover:bg-gray-300 active:bg-gray-400"
              >
                Subscribe Now
              </a>
            ) || (
              <Newsletter/>
            )}

          </div>
        
        </div>
      </section>
    </main>
  );
}
