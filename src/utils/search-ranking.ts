import { normalizeQuery } from "./archive-search.ts";
import type { SiteSearchEntry } from "./site-search.ts";

export const sections = {
  all: "All results",
  research: "Research and books",
  people: "People",
  teaching: "Teaching",
  media: "Media",
  talks: "Talks",
  pages: "Site pages"
};
export type Section = keyof typeof sections;

export function sectionOf(item: SiteSearchEntry): Section {
  if (item.type === "Student" || item.type === "Leadership" || ["/students/", "/about/"].includes(item.url)) return "people";
  if (item.type === "Course" || item.url.startsWith("/teaching/")) return "teaching";
  if (item.type === "Talk" || item.url === "/talks/") return "talks";
  if (["Media coverage", "Writing", "Commentary"].includes(item.type) || item.url.startsWith("/news/")) return "media";
  if (item.url.startsWith("/research/") || item.url.startsWith("/books/")) return "research";
  return "pages";
}

const journals: Record<string, string> = {
  "american political science review": "apsr",
  "american journal of political science": "ajps",
  "journal of politics": "jop",
  "presidential studies quarterly": "psq",
  "political science quarterly": "psq"
};

export const queryWords = (value: string) => normalizeQuery(value).split(" ").filter(Boolean);

function fieldsFor(item: SiteSearchEntry) {
  const title = normalizeQuery(item.title);
  const alias = normalizeQuery(item.alias ?? "");
  const type = normalizeQuery(item.type ?? "");
  const source = normalizeQuery(item.source ?? "");
  const acronym = journals[source.replace(/^the /, "")] ?? "";
  const authors = (item.authors ?? []).map(normalizeQuery);
  const links = queryWords(item.resources?.map(link => link.label).join(" ") ?? "");
  const primary = [title, alias, type, source, acronym, ...authors, ...links].join(" ");
  const text = primary + " " + normalizeQuery(item.searchText);
  return { title, alias, type, source, acronym, authors, links, primary, text };
}

// The page index is static. Normalize the long research abstracts only once.
const fields = new WeakMap<SiteSearchEntry, ReturnType<typeof fieldsFor>>();

// Exact titles, names and outlets take precedence over words scattered through
// abstracts. The input order breaks ties, preserving the archive's chronology.
export function rankedMatches(items: SiteSearchEntry[], terms: string[]) {
  const words = queryWords(terms.join(" "));
  if (!words.length) return [];
  const phrase = words.join(" ");
  const matches: { item: SiteSearchEntry; score: number }[] = [];
  for (const item of items) {
    if (!fields.has(item)) fields.set(item, fieldsFor(item));
    const { title, alias, type, source, acronym, authors, links, primary, text } = fields.get(item)!;
    if (!words.every(word => text.includes(word))) continue;

    const typedTitle = words.filter(word => word !== type && !links.includes(word)).join(" ");
    let score = 0;
    if (title === phrase || alias === phrase) score = 10;
    else if (typedTitle === title || type === phrase) score = 9;
    else if (title.includes(phrase)) score = 8;
    else if (source === phrase || acronym === phrase || authors.includes(phrase)) score = 7;
    else if (source.includes(phrase) || authors.some(author => author.includes(phrase))) score = 6;
    else if ((typedTitle && title.includes(typedTitle)) || words.every(word => title.includes(word))) score = 5;
    else if (words.every(word => primary.includes(word))) score = 4;
    else if (normalizeQuery(item.summary ?? "").includes(phrase)) score = 3;
    else if (text.includes(phrase)) score = 2;
    else if (words.every(word => (" " + text + " ").includes(" " + word + " "))) score = 1;
    matches.push({ item, score });
  }
  return matches.sort((a, b) => b.score - a.score).map(({ item }) => item);
}

// Offer a correction only for a single, unambiguous typo in a longer word.
// Never silently rewrite the visitor's query.
function oneEdit(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  if (a.length !== b.length) return a.length > b.length
    ? a.slice(i + 1) === b.slice(i)
    : b.slice(i + 1) === a.slice(i);
  return a.slice(i + 1) === b.slice(i + 1) ||
    (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
}

export function suggestedQuery(items: SiteSearchEntry[], terms: string[]) {
  if (terms.length > 10) return;
  const vocabulary = new Set(items.flatMap(item =>
    queryWords([item.title, item.source, item.alias, ...(item.authors ?? [])].join(" "))));
  const candidates: string[] = [];
  for (const [index, term] of terms.entries()) {
    if (term.length < 5 || vocabulary.has(term)) continue;
    for (const word of vocabulary) {
      if (!oneEdit(term, word)) continue;
      const edited = terms.slice();
      edited[index] = word;
      if (rankedMatches(items, edited).length) candidates.push(edited.join(" "));
      if (candidates.length > 1) return;
    }
  }
  return candidates[0];
}
