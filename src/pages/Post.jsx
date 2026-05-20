import { useEffect, useState } from "react";
import "react-quill/dist/quill.snow.css";
import { Helmet } from "react-helmet";
import { useParams } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaWhatsapp, FaLinkedin, FaLink, FaShare } from "react-icons/fa";

// Custom styles for post content display
const postContentStyles = `
  .ql-editor {
    font-size: 15px !important;
    line-height: 1.6 !important;
    padding: 0 !important;
    color: #3D1D19 !important;
    font-family: 'Lufga', sans-serif !important;
  }

  .ql-editor p {
    font-size: 15px !important;
    line-height: 1.6 !important;
    margin: 0 0 1em 0 !important;
  }

  .ql-editor h1,
  .ql-editor h2,
  .ql-editor h3 {
    color: #8B0000 !important;
    font-family: 'OrangeAvenue', serif !important;
  }

  ql-editor h1 {
    font-size: 24px !important; 
    margin: 1.5em 0 1em 0 !important;
  }

  .ql-editor h2 {
    font-size: 20px !important; 
    margin: 1.2em 0 0.8em 0 !important;
  }   
  
  .ql-editor h3 {
    font-size: 18px !important; 
    margin: 1em 0 0.6em 0 !important;
  } 

  .ql-editor a {
    color: #8B0000 !important;
    text-decoration: underline !important;
  }

  .ql-editor a:hover {
    color: #5B1E26 !important;
  }


  .ql-editor p a {
    margin: 0 0 1em 0 !important;}
  }
  
  .ql-editor img {
    max-width: 100% !important;
    border-radius: 8px !important;
    margin: 15px 0 !important;
  }

  .ql-editor blockquote {
    border-left: 4px solid #8B0000 !important;
    padding-left: 16px !important;
    margin: 15px 0 !important;
    color: #7b6e6e !important;
    font-style: italic !important;
  }

  .ql-editor code {
    background: #f0f0f0 !important;
    border-radius: 4px !important;
    padding: 2px 6px !important;
    font-family: 'Courier New', monospace !important;
    color: #3D1D19 !important;
  }

  .ql-editor ul,
  .ql-editor ol {
    margin: 15px 0 !important;
    padding-left: 1.5em !important;
  }

  .ql-editor li {
    margin: 5px 0 !important;
  }
`;


export default function SinglePost() {
  const { slug } = useParams();
  const [loading, setLoading] = useState(true);
  const [post, setPost] = useState(null);
  const [copyAlert, setCopyAlert] = useState(null);

  useEffect(() => {
    async function fetchPost() {

      try {
        const res = await fetch(
          `https://mumbossador.com/api/posts.php?slug=${encodeURIComponent(slug)}`
        );
        if (!res.ok) throw new Error("Post not found or has been deleted.");
        const data = await res.json();
        setPost(data);
      } catch (err) {
        console.error(err);
        setPost({ error: "Post not found or has been deleted." });
      } finally {
        setLoading(false);
      }
    }
    fetchPost();
  }, [slug]);

  if (loading) 
    return (
      <main>
        <section className="xl:ml-[260px] xl:px-[100px] py-[50px] px-[5%]">
      <p
        className="max-w-3xl min-w-[300px] m-auto text-center"
      >
        Please wait while we load the post...
      </p>          
        </section>
      </main>)
  

  if (!post || post.error === "Post not found")
    return (
      <main>
        <section className="xl:ml-[260px] xl:px-[100px] py-[50px] px-[5%]">
      <p
        className="max-w-3xl min-w-[300px] m-auto text-center"
      >
        Post not found or has been deleted.
      </p>          
        </section>
      </main>

    );

  // --- prepare meta values ---
  const title = post.title || "";
  const image = post.featured_image ?? post.image ?? "";
  const description = post.excerpt ?? (post.content ? post.content.replace(/<[^>]+>/g, "").slice(0, 160) : "");
  const pageUrl = typeof window !== "undefined" ? window.location.href : "";

  // --- Share helpers ---
  const openPopup = (url, w = 640, h = 480) => {
    const left = window.screenX + (window.innerWidth - w) / 2;
    const top = window.screenY + (window.innerHeight - h) / 2;
    window.open(url, "_blank", `noopener,noreferrer,width=${w},height=${h},left=${left},top=${top}`);
  };

  const shareFacebook = () => {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}`;
    openPopup(url);
  };

  const shareTwitter = () => {
    const text = `${title} - ${description}`;
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(pageUrl)}`;
    openPopup(url);
  };

  const shareWhatsApp = () => {
    const text = `${title}\n\n${description}\n\n${pageUrl}`;
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
    openPopup(url, 600, 800);
  };

  const shareLinkedIn = () => {
    const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(pageUrl)}`;
    openPopup(url);
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(pageUrl);
      // quick user feedback: simple alert (replace with nicer UI if you have one)
      setCopyAlert("Copied!");
      setTimeout(() => setCopyAlert(null), 3000);
    } catch {
      alert("Copy failed — please copy the URL from the address bar");
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text: description,
          url: pageUrl,
        });
      } catch (err) {
        // user cancelled or failed
        console.debug("share cancelled or failed", err);
      }
    } else {
      alert("Share not supported on this device — use the buttons");
    }
  };

  return (
    <>
      <style>{postContentStyles}</style>
      <Helmet>
        <title>{title}</title>

        {/* Standard meta */}
        <meta name="description" content={description} />

        {/* Open Graph / Facebook */}
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        {image && <meta property="og:image" content={image} />}
        <meta property="og:url" content={pageUrl} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="Mumbossador" />
        {post.date_created && (
          <meta
            property="article:published_time"
            content={new Date(post.date_created).toISOString()}
          />
        )}

        {/* Twitter */}
        <meta
          name="twitter:card"
          content={image ? "summary_large_image" : "summary"}
        />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        {image && <meta name="twitter:image" content={image} />}

        {/* Canonical */}
        <link rel="canonical" href={pageUrl} />

        {/* JSON LD Schema for Google */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "headline": title,
            "description": description,
            "image": image,
            "url": pageUrl,
            "author": {
              "@type": "Person",
              "name": "Chich Morris"
            },
            "publisher": {
              "@type": "Organization",
              "name": "Mumbossador",
              "logo": {
                "@type": "ImageObject",
                "url": "https://mumbossador.com/logo192.png"
              }
            },
            "datePublished": post.date_created
              ? new Date(post.date_created).toISOString()
              : ""
          })}
        </script>
      </Helmet>

      <main className="bg-white">
        <section className="xl:ml-[260px] xl:px-[100px] py-[50px] px-[5%]">
        <div className="max-w-3xl min-w-[300px] m-auto">
            <h1 className="text-3xl sm:text-5xl text-black">{title}</h1>
            <p className="font-light text-sm mb-10 my-4 text-gray-600">
              By Chich Morris
              <span className="font-200 mx-2">|</span>
              Published:{" "}
              {post.date_created
                ? new Date(post.date_created).toLocaleString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                    hour: "numeric",
                    minute: "2-digit",
                    hour12: true,
                    timeZone: "UTC",
                  }) + " UTC"
                : ""}
            </p>

            {image && <img 
            className="w-full h-[200px] sm:h-[300px] mb-3 object-cover"
            src={image} 
            alt={title}  />}

            {/* share bar */}
            <div className="flex justify-space-around items-center mb-5">
              <button onClick={shareFacebook} aria-label="Share on Facebook" className="flex items-center bg-[var(--gold)] text-[var(--espresso-brown)] my-[10px] mx-auto px-[10px] py-[5px] border-none rounded-[8px] active:opacity-80">
                <FaFacebookF size={18} /> <span className="hidden md:block ml-2" >Facebook</span>
              </button>
              <button onClick={shareTwitter} aria-label="Share on Twitter" className="flex items-center bg-[var(--gold)] text-[var(--espresso-brown)] my-[10px] mx-auto px-[10px] py-[5px] border-none rounded-[8px] active:opacity-80">
                <FaTwitter size={18} /> <span className="hidden md:block ml-2" >Twitter</span>
              </button>
              <button onClick={shareWhatsApp} aria-label="Share on WhatsApp" className="flex items-center bg-[var(--gold)] text-[var(--espresso-brown)] my-[10px] mx-auto px-[10px] py-[5px] border-none rounded-[8px] active:opacity-80">
                <FaWhatsapp size={18} /> <span className="hidden md:block ml-2" >WhatsApp</span>
              </button>
              <button onClick={shareLinkedIn} aria-label="Share on LinkedIn" className="flex items-center bg-[var(--gold)] text-[var(--espresso-brown)] my-[10px] mx-auto px-[10px] py-[5px] border-none rounded-[8px] active:opacity-80">
                <FaLinkedin size={18} /> <span className="hidden md:block ml-2" >LinkedIn</span>
              </button>
              <button onClick={copyLink} aria-label="Copy link" className="flex items-center bg-[var(--gold)] text-[var(--espresso-brown)] my-[10px] mx-auto px-[10px] py-[5px] border-none rounded-[8px] active:opacity-80">
                <FaLink size={16} /> <span className="hidden md:block ml-2" >{copyAlert || "Copy link"}</span>
              </button>
              <button onClick={handleNativeShare} aria-label="Native share" className="flex items-center bg-[var(--gold)] text-[var(--espresso-brown)] my-[10px] mx-auto px-[10px] py-[5px] border-none rounded-[8px] active:opacity-80">
                <FaShare size={16} /> <span className="hidden md:block ml-2" >Share</span>
              </button>
            </div>
            
                {/* <span className="float-left mr-[10px] mt-[-10px] h-[40px] sm:h-[100px] text-[40px] sm:text-[100px] font-orangeAvenue overflow-hidden">{firstLetter}</span> */}

              <div className="ql-editor"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
        </div>        
        </section>
      </main>
      
    </>
  );
}
