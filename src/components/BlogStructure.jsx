import { useEffect, useState } from "react";

export default function BlogGrid({ posts: propPosts = undefined }) {
  const [posts, setPosts] = useState(Array.isArray(propPosts) ? propPosts : []);
  const [loading, setLoading] = useState(!Array.isArray(propPosts));
  const [error, setError] = useState(null);

  useEffect(() => {
    if (Array.isArray(propPosts)) {
      setPosts(propPosts);
      setLoading(false);
      setError(null);
      return;
    }

    let mounted = true;
    async function loadPosts() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("https://mumbossador.com/api/posts.php");
        if (!res.ok) throw new Error(`Fetch failed: ${res.status}`);
        const data = await res.json();
        if (mounted) setPosts(Array.isArray(data) ? data : []);
      } catch (err) {
        if (mounted) setError(err);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    loadPosts();
    return () => {
      mounted = false;
    };
  }, [propPosts]);

  if (loading) return <div className="events-grid">Loading posts...</div>;
  if (error) return <div className="events-grid">Error loading posts.</div>;

  return (
    <div className="blog-grid-wrapper">
      <div className="events-grid">
        {posts.map((post) => {
          const titleText = Array.isArray(post.title) ? post.title.join(" ") : String(post.title || "");
          const date = post.date_created ? new Date(post.date_created) : null;
          const formattedDate = date && !isNaN(date)
            ? date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
            : "";

          return (
            <a href={`/blog/${post.slug}`} key={post.id} className="post-card">
              <img src={post.featured_image} alt={titleText || "post image"} className="post-image" />
              <div>
                <div className="datewrap">
                  <h5>{formattedDate}</h5>
                </div>
                <h4>{titleText}</h4>
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
}
