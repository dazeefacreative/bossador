import { useEffect, useMemo, useState } from "react";
import BlogGrid from "../components/BlogStructure";
import { Helmet } from "react-helmet";
import SkeletionCard from "../components/SkeletionCard";
import { getOrFetchPosts, sortPosts } from "../services/blogCache";
import MessageDisplay from "../components/MessageDisplay";
import PageNavigation from "../components/PageNavigation";

const ITEMS_PER_PAGE = 24;

export default function Blog({user, content}) {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState({err: "", success: ""});

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      const { data, error: err } = await getOrFetchPosts(controller.signal);

      if (data !== null) {
        const sorted = sortPosts(data);
        setPosts(sorted);
        setPage(1);
      } else if (err) {
        setError(err);
      }

      setLoading(false);
    }

    load();
    return () => controller.abort();
  }, []);

  const totalPages = Math.max(1, Math.ceil(posts.length / ITEMS_PER_PAGE));

  const pagePosts = useMemo(() => {
    const start = (page - 1) * ITEMS_PER_PAGE;
    return posts.slice(start, start + ITEMS_PER_PAGE);
  }, [posts, page]);

  const goPrev = () => {
    setPage((p) => Math.max(1, p - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const goNext = () => {
    setPage((p) => Math.min(totalPages, p + 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="bg-[var(--background)]">
      <Helmet>
        <title>Mumbossador Blog | Inspiration Growth Motherhood and Empowerment</title>
        <meta name="description" content="Explore inspiring posts for women and mothers who want to grow, thrive, and step confidently into their purpose. Find motivation, career tips, business guidance, and real conversations for everyday mums." />
        <meta property="og:title" content="Mumbossador Blog" />
        <meta property="og:description" content="Read uplifting and empowering articles created for women and mothers who want to stay inspired and reach new levels." />
        <meta property="og:image" content="https://mumbossador.com/images/default-blog-cover.jpg" />
        <meta property="og:url" content="https://mumbossador.com/blog" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Mumbossador" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Mumbossador Blog" />
        <meta name="twitter:description" content="Your space for motivation, confidence building, business growth, and motherhood support." />
        <meta name="twitter:image" content="https://mumbossador.com/default-blog-cover.jpg" />
        <link rel="canonical" href="https://mumbossador.com/blog" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "name": "Mumbossador Blog",
            "description": "A collection of empowering posts for women and mothers who want to grow, thrive, and stay inspired.",
            "url": "https://mumbossador.com/blog",
            "publisher": {
              "@type": "Organization",
              "name": "Mumbossador",
              "logo": { "@type": "ImageObject", "url": "https://mumbossador.com/logo192.png" }
            }
          })}
        </script>
      </Helmet>

      <section className="xl:ml-[260px] xl:px-[100px] py-[50px] px-[5%] min-w-[300px]">
        <MessageDisplay message={message} setMessage={setMessage}/>
        {/* Page Navigation */}
        <PageNavigation 
        title = "Blog"
        path = "/blog"
        pathTag = "Explore our latest posts"        
        />
        <h5 className="mb-4">Welcome to our blog posts including exclusive contents</h5>
        <div className="">

          {loading && (
            <SkeletionCard dummyNumbers={12} />
          )}

          {error && <div>Error loading posts. Please try again later.</div>}

          {!loading && !error && (
            <div>
              <BlogGrid posts={pagePosts} />
              <div className="flex justify-center items-center gap-2.5 mt-10 mb-5">
                {page > 1 && <button onClick={goPrev} className="inline-block px-2.5 py-1.5 rounded-lg border-0 text-sm bg-transparent text-[var(--cherry-red)] border border-[var(--cherry-red)] hover:-translate-y-0.5 hover:text-[var(--cherry-red)] transition-transform">Previous</button>}
                <span className="self-center text-sm">Page {page} of {totalPages}</span>
                {page < totalPages && <button onClick={goNext} className="inline-block px-2.5 py-1.5 rounded-lg border-0 text-sm bg-[var(--cherry-red)] text-[var(--ivory)] border border-transparent hover:bg-[var(--espresso-brown)] hover:-translate-y-0.5 hover:text-[var(--ivory)] transition-transform">Next</button>}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}