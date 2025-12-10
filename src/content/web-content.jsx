import { useState, useEffect } from "react";

export const useContent = () => {
  const [content, setContent] = useState(null);
  const [loadingContent, setLoadingContent] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const res = await fetch("https://mumbossador.com/api/content/get-content.php");
        if (!res.ok) throw new Error("Network response was not ok");
        const data = await res.json();
        setContent(data);
      } catch (err) {
        console.error("Failed to fetch content from backend:", err);
        setError(err);
      } finally {
        setLoadingContent(false);
      }
    };

    fetchContent();
  }, []);

  return { content, loadingContent, error };
};
