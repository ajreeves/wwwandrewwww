import assert from "node:assert/strict";
import test from "node:test";
import { byYear, commentary, coverage, mediaDate } from "../src/data/media.ts";
import { publicationTopicAssignments } from "../src/data/research-topics.ts";
import { leadershipRoles } from "../src/data/leadership.ts";
import { publicationSearchText } from "../src/utils/publication-records.ts";
import { queryWords, rankedMatches, sectionOf, suggestedQuery } from "../src/utils/search-ranking.ts";
import { mediaSearchEntries, researchSearchEntries, supplementalSearchEntries } from "../src/utils/site-search.ts";
import { doctoralStudents, undergraduateHonorsTheses } from "../src/data/doctoralStudents.ts";
import { contentAnchor, eventAnchor } from "../src/utils/content-anchors.ts";
import { events } from "../src/data/talks.ts";

test("recordings retain unique deep links and can be found by speaker, topic and format", () => {
  const talks = supplementalSearchEntries.filter(({ type }) => type === "Talk");
  assert.equal(talks.length, events.length);
  assert.equal(new Set(talks.map(({ url }) => url)).size, events.length);
  for (const event of events) {
    const url = `/talks/#${eventAnchor(event.watch)}`;
    assert(talks.some((talk) => talk.url === url), url);
    assert.equal(new URL(event.embed).pathname, `/embed/${event.id}`);
    assert.match(event.duration, /^(?:\d+:)?[0-5]?\d:[0-5]\d$/);
  }
  for (const [query, id] of [
    ["kugler conversation", "qpFScg4RRyY"],
    ["civic education panel", "1T0Oz9wY6P4"],
    ["no blank check video", "9uWOQAFgWNc"],
    ["lanhee chen", "FEn1wxqnSUQ"],
    ["ukraine recording", "421Ykr1wdPY"]
  ]) {
    assert.equal(rankedMatches(talks, query.split(" "))[0]?.url, `/talks/#event-${id}`, query);
  }
});

test("students can be found by their questions and thesis titles at unique profile anchors", () => {
  const students = [...doctoralStudents, ...undergraduateHonorsTheses];
  const profiles = supplementalSearchEntries.filter(({ type }) => type === "Student");
  assert.equal(profiles.length, students.length);
  assert.equal(new Set(profiles.map(({ url }) => url)).size, students.length);
  for (const student of students) {
    const profile = profiles.find(({ title }) => title === student.name);
    assert.equal(profile.url, `/students/#${contentAnchor("student", student.name)}`);
    for (const text of [student.research_description, student.dissertation_or_thesis_title]) {
      if (text) assert(profile.searchText.includes(text.toLowerCase()), student.name);
    }
  }
});

test("exact book titles and research topics outrank incidental mentions", () => {
  const book = { title: "No Blank Check", searchText: "no blank check" };
  const items = [...supplementalSearchEntries, book];
  assert.equal(rankedMatches(items, ["no", "blank", "check"])[0], book);
  for (const phrase of ["federal spending", "federal resource allocation"]) {
    assert.equal(rankedMatches(items, phrase.split(" "))[0].url, "/research/federal-resource-allocation/");
  }
  assert.equal(rankedMatches(items, ["presidential", "power"])[0].url, "/research/presidential-power/");
});

test("both names for the federal spending topic are searchable in every assigned publication", () => {
  for (const [id, topics] of Object.entries(publicationTopicAssignments)) {
    if (!topics.includes("federal-resource-allocation")) continue;
    const text = publicationSearchText({ id, data: { title: "Example", summary: "Example" } }, {});
    assert.match(text, /federal spending/);
    assert.match(text, /federal resource allocation/);
  }
});

test("common visitor requests and section headings lead to the right resources", () => {
  const items = [...supplementalSearchEntries, ...mediaSearchEntries([]),
    { title: "A book", type: "Book", source: "Cambridge University Press", searchText: "book" }];
  const find = phrase => rankedMatches(items, queryWords(phrase));
  assert.deepEqual(find("press").slice(0, 2).map(item => item.url), ["/news/", "/contact/#press-resources"]);
  for (const [phrase, url, section] of [
    ["CV PDF", "/cv/", "pages"],
    ["speaking", "/talks/", "talks"],
    ["Hoover Institution", "/about/", "people"],
    ["Election Analyst Panel", "/news/#featured-panel", "media"],
    ["Election Day as a classroom", "/teaching/#election-day", "teaching"]
  ]) {
    const match = find(phrase)[0];
    assert.equal(match?.url, url, phrase);
    assert.equal(sectionOf(match), section);
  }
  assert.equal(find("cv pdf")[0].resources[0].url, "/reevescv.pdf");
  assert.equal(find("federal resource allocation")[0].title, "Federal spending");
});

test("leadership searches use the homepage wording and link to the matching role", () => {
  const find = phrase => rankedMatches(supplementalSearchEntries, queryWords(phrase))[0];
  assert.equal(find("University leadership").url, "/#leadership");
  for (const role of leadershipRoles) {
    const match = find(role.title);
    assert.equal(match.url, `/#${role.id}`);
    assert.equal(match.title, role.title);
    assert.equal(match.summary, role.description);
    assert.equal(sectionOf(match), "people");
    if (role.alias) assert.equal(find(role.alias), match);
  }
  for (const [id, terms] of [
    ["weidenbaum-center", ["Weidenbaum Center", "social science research", "public forums"]],
    ["frick-initiatives", ["Frick Initiatives", "$22 million", "translational research", "civil society"]],
    ["chancellor-advisor", ["Ordered Liberty Project", "OLP", "free inquiry", "open debate"]]
  ]) {
    for (const term of terms) assert.equal(find(term)?.url, `/#${id}`, term);
  }
});

test("media coverage and commentary include outlets and avoid duplicate syndicated essays", () => {
  const essay = commentary.find((item) => item.title.includes("Puerto Rico"));
  const writing = { title: essay.title + ".", url: "https://example.com/reprint", searchText: "puerto rico hurricane maria" };
  const entries = mediaSearchEntries([writing]);
  assert.equal(entries.length, coverage.length + commentary.length);
  assert.equal(rankedMatches(entries, ["le", "monde"])[0].source, "Le Monde");
  assert.equal(rankedMatches(entries, ["food", "bank", "news"])[0].source, "Food Bank News");
  assert.equal(rankedMatches(entries, ["washington", "post", "maria"])[0].url, writing.url);
  assert.equal(rankedMatches(entries, ["how", "disasters", "change", "elections"])[0].url, "/papers/disasters-reuters.pdf");
});

test("media archives retain all stories in descending date order without inventing days", () => {
  for (const stories of [commentary, coverage]) {
    const groups = byYear([...stories].reverse());
    const archive = groups.flatMap(([, items]) => items);
    assert.equal(new Set(archive.map(({ url }) => url)).size, stories.length);
    assert.deepEqual(archive.map(({ date }) => date), stories.map(({ date }) => date).sort().reverse());
    for (const [year, items] of groups) {
      assert(items.every(({ date }) => date.startsWith(year) && mediaDate(date).endsWith(year)));
    }
  }
  assert.equal(mediaDate("2024-10", false), "Oct");
  assert.equal(mediaDate("2024-08-13"), "Aug 13, 2024");
});

test("media search includes formats and related work without duplicating the story", () => {
  const entries = mediaSearchEntries([]);
  const find = query => rankedMatches(entries, queryWords(query));
  const podcast = find("particularistic president podcast")[0];
  assert.equal(podcast.source, "New Books Network");
  assert.equal(podcast.format, "Podcast");
  assert.equal(find("no blank check book review")[0].source, "Law & Liberty");
  assert.equal(find("mother jones interview")[0].date, "Oct 29, 2012");
  const recount = find("wisconsin new hampshire recounts");
  assert.equal(recount.length, 1);
  assert.equal(recount[0].source, "Washington Post");
});

test("featured media can be found by subject, including essays also indexed as writing", () => {
  const essay = commentary.find(({ feature }) => feature?.id === "presidency");
  const entries = mediaSearchEntries([{ title: essay.title, url: essay.url, searchText: "presidency" }]);
  for (const story of [...commentary, ...coverage].filter(({ feature }) => feature)) {
    assert.equal(entries.filter(({ url }) => url === story.url).length, 1);
    assert(entries.find(({ url }) => url === story.url).searchText.includes(story.feature.question.toLowerCase()));
  }
  const audio = rankedMatches(entries, ["hurricane", "ian", "audio"])[0];
  assert.equal(audio.source, "NPR");
  assert.equal(audio.date, "Oct 1, 2022");
  assert.equal(audio.format, "Audio · 3:59");
  assert.ok(audio.summary);
});

test("outlet, author, and book lookups outrank incidental mentions", () => {
  const entries = [...supplementalSearchEntries, ...mediaSearchEntries([]),
    { title: "Other work", searchText: "mentions rogowski" },
    { title: "No Blank Check", authors: ["Andrew Reeves", "Jon C. Rogowski"], type: "Book", searchText: "no blank check" }];
  const find = query => rankedMatches(entries, queryWords(query));
  assert.deepEqual(find("Washington Post").slice(0, 2).map(item => item.source), ["Washington Post", "Washington Post"]);
  for (const query of ['"No Blank Check"', "no blank check book", "Rogowski"]) {
    assert.equal(find(query)[0].type, "Book");
  }
  assert.equal(find("résumé")[0].url, "/cv/");
  assert.equal(find("314-935-5636")[0].url, "/contact/");
  assert.equal(find("no blank check recording")[0].resources[0].url, "https://www.youtube.com/watch?v=9uWOQAFgWNc");
  assert(find("citizenship syllabus")[0].resources.some(link => link.url.endsWith(".pdf")));
  assert.equal(find("!!!").length, 0);
});

test("resource searches use the publication's own links and venue", () => {
  const entries = researchSearchEntries([{ id: "public-cost-unilateral-action", data: {
    title: "The Public Cost of Unilateral Action", year: 2018, type: "Article",
    authors: ["Andrew Reeves", "Jon C. Rogowski"], venue: "American Journal of Political Science",
    links: [{ label: "Data", url: "https://doi.org/10.7910/DVN/XRJ43D" }]
  }}], []);
  const paper = rankedMatches(entries, ["presidential", "power", "pdf"])[0];
  assert.equal(sectionOf(paper), "research");
  assert.equal(rankedMatches(entries, ["ajps", "replication"])[0], paper);
  assert.deepEqual(paper.resources.map(link => link.label), ["PDF", "Replication data"]);
  assert.match(paper.resources[0].url, /\.pdf$/);
  assert.equal(paper.resources[1].url, "https://doi.org/10.7910/DVN/XRJ43D");
});

test("suggestions require one close, viable correction", () => {
  assert.equal(suggestedQuery(supplementalSearchEntries, ["presidental", "power"]), "presidential power");
  assert.equal(suggestedQuery(supplementalSearchEntries, ["unrelatedzzzz"]), undefined);
  assert.equal(suggestedQuery(supplementalSearchEntries, ["presidental", "unknownzzzz"]), undefined);
  assert.equal(suggestedQuery([{ title: "Powers", searchText: "powers" }, { title: "Towers", searchText: "towers" }], ["lowers"]), undefined);
});
