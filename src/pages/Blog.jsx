import { useEffect, useMemo, useState } from "react";
import BlogGrid from "../components/BlogStructure";
import { Helmet } from "react-helmet";

export default function Events() {
  const itemsPerPage = 24;
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("https://mumbossador.com/api/posts.php");
        if (!res.ok) throw new Error(`Fetch failed: ${res.status}`);
        const data = await res.json();
        if (mounted && Array.isArray(data)) {
          const sorted = [...data].sort((a, b) => {
            if (!a.date_created || !b.date_created) return 0;
            return new Date(b.date_created) - new Date(a.date_created);
          });
          setPosts(sorted);
          setPage(1);
        } else if (mounted) {
          setPosts([]);
        }
      } catch (err) {
        if (mounted) setError(err);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => { mounted = false; };
  }, []);

  const totalPosts = posts.length;
  const totalPages = Math.max(1, Math.ceil(totalPosts / itemsPerPage));

  // keep page in valid range when posts or totalPages change
  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
    if (page < 1) setPage(1);
  }, [page, totalPages]);

  const start = (page - 1) * itemsPerPage;
  const pagePosts = useMemo(() => posts.slice(start, start + itemsPerPage), [posts, start, itemsPerPage]);

  const goPrev = () => {
    setPage((p) => Math.max(1, p - 1));
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  };
  const goNext = () => {
    setPage((p) => Math.min(totalPages, p + 1));
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  };

  return (
    <main>
      <Helmet>
        <title>Mumbossador Blog | Inspiration Growth Motherhood and Empowerment</title>

        <meta
          name="description"
          content="Explore inspiring posts for women and mothers who want to grow, thrive, and step confidently into their purpose. Find motivation, career tips, business guidance, and real conversations for everyday mums."
        />

        {/* Open Graph */}
        <meta property="og:title" content="Mumbossador Blog" />
        <meta
          property="og:description"
          content="Read uplifting and empowering articles created for women and mothers who want to stay inspired and reach new levels."
        />
        <meta property="og:image" content="https://mumbossador.com/images/default-blog-cover.jpg" />
        <meta property="og:url" content="https://mumbossador.com/blog" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Mumbossador" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Mumbossador Blog" />
        <meta
          name="twitter:description"
          content="Your space for motivation, confidence building, business growth, and motherhood support."
        />
        <meta name="twitter:image" content="https://mumbossador.com/default-blog-cover.jpg" />

        {/* Canonical */}
        <link rel="canonical" href="https://mumbossador.com/blog" />

        {/* JSON LD Schema */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "name": "Mumbossador Blog",
            "description":
              "A collection of empowering posts for women and mothers who want to grow, thrive, and stay inspired.",
            "url": "https://mumbossador.com/blog",
            "publisher": {
              "@type": "Organization",
              "name": "Mumbossador",
              "logo": {
                "@type": "ImageObject",
                "url": "https://mumbossador.com/logo192.png"
              }
            }
          })}
        </script>
      </Helmet>

      <div className="container">
        <div style={{ textAlign: "center", maxWidth: "600px", margin: "auto" }}>
          <h2 style={{ color: "var(--primary)" }}>BLOG PAGE</h2>
          <p>Welcome to our blog, where we share stories, inspiration, news and fresh ideas to keep you growing and motivated.</p>
        </div>

        {loading && <div className="events-grid">Loading posts...</div>}
        {error && <div className="events-grid">Error loading posts.</div>}

        {!loading && !error && (
          <>
            <BlogGrid posts={pagePosts} />

            <div className="pagination">
              {page > 1 && (
                <button onClick={goPrev} className="btn sec">Previous</button>
              )}
              <span style={{ alignSelf: "center", fontSize:"smaller" }}>Page {page} of {totalPages}</span>
              {page < totalPages && (
                <button onClick={goNext} className="btn pry">Next</button>
              )}
            </div>
          </>
        )}
      </div>
    </main>
  );
}
