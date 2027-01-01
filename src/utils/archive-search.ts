// Treat a full citation field as a direct lookup. Otherwise readers can
// combine words across fields, including abstracts and research topics.
export const normalizeQuery = (value: string) => value.toLowerCase()
  .normalize("NFD").replace(/\p{M}/gu, "")
  .replace(/['’]/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();

export const lookupFields = (title: string, venue: string, authors: string[]) => {
  const names = authors.flatMap((author) => {
    const words = author.split(/\s+/);
    return words.length > 2 ? [author, `${words[0]} ${words.at(-1)}`] : [author];
  });
  return [...new Set([title, title.split(": ")[0], venue, ...names].map(normalizeQuery))].filter(Boolean);
};

export function archiveMatches<T extends { fields: string[]; text: string }>(records: T[], query: string) {
  const phrase = normalizeQuery(query);
  if (!phrase) return records;
  const exact = records.filter(({ fields }) => fields.includes(phrase));
  if (exact.length > 0) return exact;
  const words = phrase.split(" ");
  return records.filter(({ text }) => words.every((word) => text.includes(word)));
}
