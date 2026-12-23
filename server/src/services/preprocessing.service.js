const STOP_WORDS = new Set([
  "the", "is", "in", "at", "of", "a", "and", "to", "for", "on", "with"
]);

export function preprocessText(text) {
  if (!text || typeof text !== "string") return [];

  return text
    .toLowerCase()
    .replace(/[^a-z\s]/g, "")
    .split(/\s+/)
    .filter(word => word.length > 1 && !STOP_WORDS.has(word));
}
