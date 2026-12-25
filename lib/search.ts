export interface SearchEntry {
  slug: string;
  title: string;
  summary: string;
  category: string;
  /** YYYY-MM */
  when: string;
  topics: string[];
  keywords: string[];
}

/** Spaces and letter case are ignored: "챗 gpt" finds "챗GPT". */
function normalize(text: string): string {
  return text.normalize("NFC").toLowerCase().replace(/\s+/g, "");
}

/** Every word must appear somewhere; title matches come first. */
export function searchCases(entries: SearchEntry[], query: string): SearchEntry[] {
  const words = query.trim().split(/\s+/).map(normalize).filter(Boolean);
  if (words.length === 0) return [];

  const whole = normalize(query);
  const scored = entries.flatMap((entry) => {
    const title = normalize(entry.title);
    const rest = normalize(
      [entry.summary, entry.category, ...entry.topics, ...entry.keywords].join("|"),
    );
    const matches =
      title.includes(whole) ||
      rest.includes(whole) ||
      words.every((w) => title.includes(w) || rest.includes(w));
    if (!matches) return [];
    return [{ entry, score: words.filter((w) => title.includes(w)).length }];
  });
  return scored.sort((a, b) => b.score - a.score).map(({ entry }) => entry);
}

export function filterByTopic(entries: SearchEntry[], topic: string): SearchEntry[] {
  return entries.filter((entry) => entry.topics.includes(topic));
}
