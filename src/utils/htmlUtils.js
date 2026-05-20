/**
 * Strip HTML tags and extract plain text
 * @param {string} html - HTML content
 * @param {number} maxLength - Maximum characters to return (default: 160)
 * @returns {string} Plain text excerpt with ellipsis if truncated
 */
export function stripHtmlAndExcerpt(html, maxLength = 160) {
  if (!html) return "";

  // Remove HTML tags
  const plainText = html.replace(/<[^>]+>/g, "");

  // Decode HTML entities (e.g., &quot; → ")
  const textarea = document.createElement("textarea");
  textarea.innerHTML = plainText;
  const decodedText = textarea.value;

  // Trim and add ellipsis if truncated
  if (decodedText.length > maxLength) {
    return decodedText.slice(0, maxLength).trim() + "...";
  }

  return decodedText.trim();
}

/**
 * Strip HTML tags only (returns full plain text)
 * @param {string} html - HTML content
 * @returns {string} Plain text without HTML
 */
export function stripHtml(html) {
  if (!html) return "";

  const plainText = html.replace(/<[^>]+>/g, "");

  // Decode HTML entities
  const textarea = document.createElement("textarea");
  textarea.innerHTML = plainText;
  return textarea.value;
}

/**
 * Get excerpt by word count instead of character count
 * @param {string} html - HTML content
 * @param {number} wordCount - Number of words to include (default: 20)
 * @returns {string} Plain text excerpt with ellipsis if truncated
 */
export function stripHtmlAndExcerptByWords(html, wordCount = 20) {
  if (!html) return "";

  const plainText = html.replace(/<[^>]+>/g, "");

  // Decode HTML entities
  const textarea = document.createElement("textarea");
  textarea.innerHTML = plainText;
  const decodedText = textarea.value;

  const words = decodedText.split(/\s+/);
  if (words.length > wordCount) {
    return words.slice(0, wordCount).join(" ") + "...";
  }

  return decodedText;
}
