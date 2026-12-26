import assert from "node:assert/strict";
import { readdir } from "node:fs/promises";
import test from "node:test";
import { coverage, coverageForPublication } from "../src/data/media.ts";

test("each media connection resolves to a publication and the correct book or study", async () => {
  const slugs = async (collection) => new Set(
    (await readdir(new URL(`../src/content/${collection}/`, import.meta.url)))
      .filter(name => name.endsWith(".mdx")).map(name => name.slice(0, -4))
  );
  const publications = await slugs("publications");
  const books = await slugs("books");
  for (const story of coverage) {
    const { work, relatedIds = [] } = story;
    const ids = work ? [work.id, ...relatedIds] : relatedIds;
    assert.equal(new Set(ids).size, ids.length, story.title);
    for (const id of ids) {
      assert(publications.has(id), `Unknown publication ${id} for ${story.title}`);
      assert(coverageForPublication(id).includes(story), story.title);
    }
    if (work) {
      const expected = books.has(work.id) ? `/books/#${work.id}` : `/research/${work.id}/`;
      assert.equal(work.href, expected);
    }
  }
  for (const id of publications) {
    const stories = coverageForPublication(id);
    assert.equal(stories.length, new Set(stories.map(story => story.url)).size, id);
    assert(stories.every((story, i) => !i || stories[i - 1].date >= story.date), id);
  }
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
