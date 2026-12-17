import type { SiteSearchEntry } from "./site-search.ts";

// Keep the original editorial order within each relevance tier.
export function rankedMatches(items: SiteSearchEntry[], terms: string[]) {
  const phrase = terms.join(" ");
  const rank = (item: SiteSearchEntry) => {
    const title = item.title.toLowerCase();
    if (title === phrase || item.alias?.toLowerCase() === phrase) return 3;
    if (title.includes(phrase)) return 2;
    return terms.every((term) => title.includes(term)) ? 1 : 0;
  };
  return items
    .filter((item) => terms.every((term) => item.searchText.includes(term)))
    .sort((a, b) => rank(b) - rank(a));
}
