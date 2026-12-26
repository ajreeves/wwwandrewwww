import assert from "node:assert/strict";
import { readdir } from "node:fs/promises";
import test from "node:test";
import { commentary, commentaryForPublication, coverage, coverageForPublication, essayWorks } from "../src/data/media.ts";

test("each media connection resolves to a publication and the correct book or study", async () => {
  const slugs = async (collection) => new Set(
    (await readdir(new URL(`../src/content/${collection}/`, import.meta.url)))
      .filter(name => name.endsWith(".mdx")).map(name => name.slice(0, -4))
  );
  const publications = await slugs("publications");
  const books = await slugs("books");
  const records = new Map([...publications].map(id => [id, { title: id, type: books.has(id) ? "Book" : "Article" }]));
  for (const story of [...coverage, ...commentary]) {
    const isEssay = commentary.includes(story);
    const getStories = isEssay ? commentaryForPublication : coverageForPublication;
    const { work, relatedIds = [] } = story;
    const ids = work ? [work.id, ...relatedIds] : relatedIds;
    if (isEssay) assert(ids.length, `No publication for ${story.title}`);
    assert.equal(new Set(ids).size, ids.length, story.title);
    for (const id of ids) {
      assert(publications.has(id), `Unknown publication ${id} for ${story.title}`);
      assert(getStories(id).includes(story), story.title);
    }
    const links = isEssay ? essayWorks(story, records) : work ? [work] : [];
    if (isEssay) assert.deepEqual(links.map(link => link.id), ids, story.title);
    for (const link of links) {
      const expected = books.has(link.id) ? `/books/#${link.id}` : `/research/${link.id}/`;
      assert.equal(link.href, expected);
      assert(link.label.trim());
    }
  }
  for (const id of publications) {
    const groups = [commentaryForPublication(id), coverageForPublication(id)];
    const all = groups.flat();
    assert.equal(all.length, new Set(all.map(story => story.url)).size, id);
    for (const stories of groups) {
      assert(stories.every((story, i) => !i || stories[i - 1].date >= story.date), id);
    }
  }
});

test("essay links use book anchors, short publication headings and chapter labels", () => {
  const records = new Map([
    ["no-blank-check", { type: "Book", title: "No Blank Check: The Origins and Consequences of Public Antipathy towards Presidential Power" }],
    ["political-disaster", { type: "Article", title: "Political Disaster: Unilateral Powers, Electoral Incentives, and Presidential Disaster Declarations" }],
    ["crisis", { type: "Chapter", title: "Public Opinion and Public Support in Crisis Management" }]
  ]);
  const links = essayWorks({ relatedIds: [...records.keys()] }, records);
  assert.deepEqual(links.map(({ kind, label, href }) => [kind, label, href]), [
    ["Book", "No Blank Check", "/books/#no-blank-check"],
    ["Study", "Political Disaster", "/research/political-disaster/"],
    ["Chapter", "Public Opinion and Public Support in Crisis Management", "/research/crisis/"]
  ]);
  assert.throws(() => essayWorks({ relatedIds: ["missing"] }, records), /Unknown publication/);
});

test("authored essays are separate from coverage and specific to the work", () => {
  const dates = (id) => commentaryForPublication(id).map(story => story.date);
  assert.deepEqual(dates("no-blank-check"), ["2025-05-21", "2024-06-25"]);
  assert.deepEqual(dates("particularistic-president"), ["2024-06-25", "2017-10-02", "2015-04-06"]);
  assert.deepEqual(dates("commissions"), ["2021-06-16"]);
  assert.deepEqual(dates("urban-rural-gulf"), ["2020-02-24"]);
  assert.deepEqual(dates("political-disaster"), ["2017-10-02", "2004-10-03", "2004-05-12"]);
  assert.deepEqual(dates("recounts"), []);
});

test("coverage is specific to each work, even for stories about several publications", () => {
  const outlets = (id) => coverageForPublication(id).map(story => story.outlet);
  assert(outlets("prespart").includes("Slate"));
  assert(outlets("presidential-particularism-divide-dollar").includes("Slate"));
  assert(outlets("particularistic-president").includes("New Books Network"));
  assert(outlets("no-blank-check").includes("Law & Liberty"));
  assert(!outlets("no-blank-check").includes("New Books Network"));
  assert.deepEqual(outlets("unknown-publication"), []);
});
