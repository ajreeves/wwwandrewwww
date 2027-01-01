import type { SiteSearchEntry } from "./site-search.ts";
import { queryWords, rankedMatches, sectionOf, sections, suggestedQuery, type Section } from "./search-ranking.ts";
import { normalizeQuery } from "./archive-search.ts";

const pageSize = 10;

function resultRow(item: SiteSearchEntry, terms: string[]) {
  const article = document.createElement("article");
  article.dataset.searchResult = "";
  const words = new Set(terms.filter(term => term.length >= 3 && !["the", "and", "for", "with"].includes(term)));
  const phrase = terms.join(" ");

  // Mark words in the first matching field only, preserving spelling and punctuation.
  let found = false;
  function write(el: HTMLElement, text: string) {
    if (found || !words.size) {
      el.textContent = text;
      return;
    }
    const start = text.toLowerCase().indexOf(phrase);
    if (terms.length > 1 && start !== -1) {
      const mark = document.createElement("mark");
      mark.textContent = text.slice(start, start + phrase.length);
      el.append(text.slice(0, start), mark, text.slice(start + phrase.length));
      found = true;
      return;
    }
    for (const part of text.split(/([\p{L}\p{N}]+)/u)) {
      if (words.has(normalizeQuery(part))) {
        const mark = document.createElement("mark");
        mark.textContent = part;
        el.append(mark);
        found = true;
      } else el.append(part);
    }
  }

  function link(label: string, url: string, primary = false) {
    const anchor = document.createElement("a");
    anchor.href = url;
    const arrow = document.createElement("span");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = url.startsWith("/") ? "→" : "↗";
    if (primary) {
      const title = document.createElement("span");
      write(title, label);
      anchor.append(title);
      if (item.type === "Book") {
        arrow.className = "book-link";
        arrow.prepend("View book ");
      }
    } else {
      anchor.textContent = label;
      anchor.setAttribute("aria-label", `${label} for ${item.title}`);
    }
    anchor.append(arrow);
    return anchor;
  }

  const kind = document.createElement("p");
  kind.className = "kind";
  kind.textContent = [item.type, item.date ?? item.year, item.format].filter(Boolean).join(" · ");
  const heading = document.createElement("h3");
  heading.append(link(item.title, item.url, true));
  article.append(kind, heading);

  if (item.authors?.length || item.source) {
    const details = document.createElement("p");
    details.className = "byline";
    if (item.authors?.length) {
      const authors = item.authors;
      const names = authors.length > 4 && !authors.slice(3).some(name => queryWords(name).some(word => words.has(word)))
        ? authors.slice(0, 3).join(", ") + ", et al."
        : new Intl.ListFormat("en").format(authors);
      write(details, names);
      if (item.source) details.append(" · ");
    }
    if (item.source) {
      const venue = document.createElement("cite");
      write(venue, item.source);
      details.append(venue);
    }
    article.append(details);
  }
  if (item.summary) {
    const summary = document.createElement("p");
    summary.className = "finding";
    write(summary, item.summary);
    article.append(summary);
  }
  if (item.resources?.length) {
    const actions = document.createElement("div");
    actions.className = "resources";
    for (const resource of item.resources) actions.append(link(resource.label, resource.url));
    article.append(actions);
  }
  return article;
}

export function initSearch(root: HTMLElement, items: SiteSearchEntry[]) {
  const input = root.querySelector("input")!;
  const clear = root.querySelector<HTMLButtonElement>(".clear")!;
  const examples = root.querySelector<HTMLElement>("[data-search-start]")!;
  const browse = root.querySelector("nav")!;
  const filters = root.querySelector<HTMLElement>(".filters")!;
  const buttons = filters.querySelectorAll("button");
  const select = root.querySelector("select")!;
  const panel = root.querySelector("section")!;
  const heading = root.querySelector<HTMLElement>("[data-search-count]")!;
  const status = root.querySelector<HTMLElement>("[role=status]")!;
  const list = root.querySelector<HTMLElement>("[data-search-results]")!;
  const more = root.querySelector<HTMLButtonElement>(".more")!;
  const back = root.querySelector<HTMLButtonElement>(".back")!;

  let terms: string[] = [];
  let matches: SiteSearchEntry[] = [];
  let group: Section = "all";
  let limit = pageSize;

  function updateUrl(push = false) {
    const url = new URL(location.href);
    const query = input.value.trim();
    if (query) url.searchParams.set("q", query);
    else url.searchParams.delete("q");
    if (group !== "all") url.searchParams.set("section", group);
    else url.searchParams.delete("section");
    if (limit > pageSize) url.searchParams.set("limit", String(limit));
    else url.searchParams.delete("limit");
    if (push) history.pushState(null, "", url);
    else history.replaceState(null, "", url);
  }

  function render() {
    const query = input.value.trim();
    const filtered = group === "all" ? matches : matches.filter(item => sectionOf(item) === group);
    const total = filtered.length;
    const count = total ? `${total} result${total === 1 ? "" : "s"}` : "No matches";
    heading.textContent = query ? count : "";
    status.textContent = query ? [count, group !== "all" && sections[group]].filter(Boolean).join(" · ") : "";
    buttons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.section === group)));
    select.value = group;
    list.replaceChildren(...filtered.slice(0, limit).map(item => resultRow(item, terms)));
    const remaining = total - limit;
    more.hidden = remaining <= 0;
    more.textContent = remaining > 0 ? `Show ${Math.min(pageSize, remaining)} more` : "";
    back.hidden = total < 5;
    if (query && !total) {
      const suggestion = suggestedQuery(items, terms);
      const message = document.createElement("p");
      message.className = "no-match";
      if (suggestion) {
        const correction = document.createElement("a");
        correction.textContent = suggestion;
        correction.dataset.query = suggestion;
        correction.href = `?q=${encodeURIComponent(suggestion)}`;
        message.append("Did you mean ", correction, "?");
      } else {
        message.textContent = "Try a shorter phrase or search by last name. You can also browse the site by section.";
      }
      list.append(message);
    }
  }

  function search(section = "all", requestedLimit = pageSize) {
    const query = input.value.trim();
    terms = queryWords(query);
    matches = rankedMatches(items, terms);
    const counts = new Map<Section, number>();
    for (const item of matches) {
      const key = sectionOf(item);
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    const canFilter = counts.size > 1;
    group = canFilter && counts.has(section as Section) ? section as Section : "all";
    limit = Number.isInteger(requestedLimit) && requestedLimit > pageSize
      ? Math.min(requestedLimit, Math.max(pageSize, matches.length)) : pageSize;
    clear.hidden = !input.value;
    examples.hidden = !!query;
    panel.hidden = !query;
    browse.hidden = canFilter;
    filters.hidden = !canFilter;
    select.hidden = !canFilter;
    select.replaceChildren();
    buttons.forEach(button => {
      const key = button.dataset.section as Section;
      const count = key === "all" ? matches.length : counts.get(key);
      button.hidden = !count;
      if (!count) return;
      button.querySelector("b")!.textContent = String(count);
      const label = key === "research" ? "Research & books" : sections[key];
      select.add(new Option(key === "all" ? "All sections" : `${label} (${count})`, key));
    });
    render();
  }

  function changeSection(value: Section) {
    group = value;
    limit = pageSize;
    render();
    updateUrl();
  }

  function reset() {
    input.value = "";
    search();
    updateUrl();
    input.focus();
  }

  function restore() {
    const params = new URLSearchParams(location.search);
    input.value = params.get("q") ?? "";
    search(params.get("section") ?? "all", Number(params.get("limit")));
  }

  input.addEventListener("input", () => { search(); updateUrl(); });
  input.addEventListener("keydown", event => {
    if (event.key === "Escape" && input.value) {
      event.preventDefault();
      reset();
    }
  });
  root.querySelector("form")!.addEventListener("submit", event => {
    event.preventDefault();
    if (input.value.trim()) heading.focus();
    else input.focus();
  });
  clear.addEventListener("click", reset);
  root.addEventListener("click", event => {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = (event.target as Element).closest<HTMLAnchorElement>("a[data-query]");
    if (!link) return;
    event.preventDefault();
    input.value = link.dataset.query!;
    search();
    updateUrl(true);
    heading.focus({ preventScroll: true });
  });
  buttons.forEach(button => button.addEventListener("click", () => changeSection(button.dataset.section as Section)));
  select.addEventListener("change", () => changeSection(select.value as Section));
  more.addEventListener("click", () => {
    const start = limit;
    limit += pageSize;
    render();
    updateUrl();
    list.children[start]?.querySelector("a")?.focus({ preventScroll: true });
    status.textContent = `Showing ${list.childElementCount} results.`;
  });
  back.addEventListener("click", () => {
    input.focus({ preventScroll: true });
    root.scrollIntoView({ block: "start" });
  });
  window.addEventListener("popstate", restore);
  restore();
}
