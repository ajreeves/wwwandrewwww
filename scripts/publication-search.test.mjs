import assert from "node:assert/strict";
import test from "node:test";
import { commentary, coverage } from "../src/data/media.ts";
import { publicationTopicAssignments } from "../src/data/research-topics.ts";
import { publicationSearchText } from "../src/utils/publication-records.ts";
import { rankedMatches } from "../src/utils/search-ranking.ts";
import { mediaSearchEntries, supplementalSearchEntries } from "../src/utils/site-search.ts";
import { doctoralStudents, undergraduateHonorsTheses } from "../src/data/doctoralStudents.ts";
import { contentAnchor } from "../src/utils/content-anchors.ts";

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

test("media coverage and commentary include outlets and avoid duplicate syndicated essays", () => {
  const essay = commentary.find((item) => item.title.includes("Puerto Rico"));
  const writing = { title: essay.title + ".", url: "https://example.com/reprint", searchText: "puerto rico hurricane maria" };
  const entries = mediaSearchEntries([writing]);
  assert.equal(entries.length, coverage.length + commentary.length);
  assert.equal(rankedMatches(entries, ["le", "monde"])[0].summary.startsWith("Le Monde"), true);
  assert.equal(rankedMatches(entries, ["food", "bank", "news"])[0].summary.startsWith("Food Bank News"), true);
  assert.equal(rankedMatches(entries, ["washington", "post", "maria"])[0].url, writing.url);
  assert.equal(rankedMatches(entries, ["how", "disasters", "change", "elections"])[0].url, "/papers/disasters-reuters.pdf");
});
