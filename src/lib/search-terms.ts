const STOP_WORDS = new Set([
  "a", "an", "the", "and", "or", "of", "for", "in", "on", "to", "with",
  "using", "based", "system", "method", "device", "apparatus", "process",
  "is", "are", "that", "this", "by", "from", "at", "as", "its",
]);

export function extractKeywords(query: string, max = 6): string[] {
  return Array.from(
    new Set(
      query
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, " ")
        .split(/\s+/)
        .filter((word) => word.length > 2 && !STOP_WORDS.has(word))
    )
  ).slice(0, max);
}

export function relevanceScore(keywords: string[], text: string): number {
  if (keywords.length === 0) return 0;
  const haystack = text.toLowerCase();
  const hits = keywords.filter((keyword) => haystack.includes(keyword)).length;
  return Math.round((hits / keywords.length) * 100);
}

export function matchedTags(keywords: string[], text: string): string[] {
  const haystack = text.toLowerCase();
  return keywords
    .filter((keyword) => haystack.includes(keyword))
    .map((keyword) => keyword.charAt(0).toUpperCase() + keyword.slice(1));
}
