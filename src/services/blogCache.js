// Shared blog cache service for multiple query types
// Usage:
//   - Blog page (all posts): getOrFetchPosts("all", signal)
//   - Dashboard (sticky post): getOrFetchPosts("sticky", signal)
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes
const BASE_API_URL = "https://mumbossador.com/api/posts.php";

// Dynamic cache key based on query type
function getCacheKey(queryType) {
  return `bossador_blog_posts_${queryType}`;
}

function readCache(queryType) {
  try {
    const cacheKey = getCacheKey(queryType);
    const cached = sessionStorage.getItem(cacheKey);
    if (cached) {
      const { data, timestamp } = JSON.parse(cached);
      if (Date.now() - timestamp < CACHE_TTL) return data;
    }
  } catch (_) {}
  return null;
}

function writeCache(data, queryType) {
  try {
    const cacheKey = getCacheKey(queryType);
    sessionStorage.setItem(cacheKey, JSON.stringify({ data, timestamp: Date.now() }));
  } catch (_) {}
}

async function fetchPosts(queryType, signal) {
  // Build URL based on query type
  let url = BASE_API_URL;
  if (queryType === "sticky") {
    url += "?sticky=1"; // fetch single sticky post
  }
  // else: "all" - no params needed, fetches all posts

  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`Fetch failed: ${res.status}`);
  const data = await res.json();

  // Normalize response: ensure always returns an array
  // - "all" returns array of posts
  // - "sticky" returns single post object (wrap in array)
  if (Array.isArray(data)) {
    return data;
  } else if (data && typeof data === "object") {
    return [data]; // wrap single object in array
  } else {
    throw new Error("Invalid response format");
  }
}

/**
 * Get posts from cache or fetch from API
 * @param {string} queryType - "all" for all posts, "sticky" for sticky posts
 * @param {AbortSignal} signal - abort signal
 * Returns { data: posts[], fromCache: boolean, error: null | Error }
 */
export async function getOrFetchPosts(queryType = "all", signal) {
  const cached = readCache(queryType);

  if (cached !== null) {
    return { data: cached, fromCache: true, error: null };
  }

  try {
    const data = await fetchPosts(queryType, signal);
    writeCache(data, queryType);
    return { data, fromCache: false, error: null };
  } catch (err) {
    if (err.name === "AbortError") {
      return { data: null, fromCache: false, error: null };
    }
    return { data: null, fromCache: false, error: err };
  }
}

export function sortPosts(data) {
  // Ensure data is an array
  if (!Array.isArray(data)) {
    console.warn("sortPosts received non-array data:", data);
    return [];
  }

  return [...data].sort((a, b) => {
    if (!a.date_created || !b.date_created) return 0;
    return new Date(b.date_created) - new Date(a.date_created);
  });
}
