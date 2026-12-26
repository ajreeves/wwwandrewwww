import assert from "node:assert/strict";
import { readdir } from "node:fs/promises";
import test from "node:test";

import { bookDetails } from "../src/data/book-details.ts";
import { publicationVisuals } from "../src/data/publication-visuals.ts";
import { publicationTopics, topicForSlug } from "../src/data/research-topics.ts";

test("books link to distinct, relevant publications and cite the source of each quotation", async () => {
  const files = await readdir(new URL("../src/content/books/", import.meta.url));
  const ids = files.filter(name => /\.mdx?$/.test(name)).map(name => name.replace(/\.mdx?$/, ""));
  assert.deepEqual(Object.keys(bookDetails).sort(), ids.sort());
  for (const [id, details] of Object.entries(bookDetails)) {
    const topics = publicationTopics({ id });
    assert(details.topics.every(slug => topicForSlug(slug) && topics.includes(slug)), id);
    assert.equal(new Set(details.topics).size, details.topics.length);
    assert(details.endorsements.some(item => item.excerpt.includes(details.quotation)));
    assert(details.publicationInfo.some(field => field.label === "DOI" && details.chapter.doi.startsWith(field.value + ".")));
    const visual = publicationVisuals[details.study];
    assert(visual && "rows" in visual);
    const reading = [details.study, ...details.related];
    assert.equal(new Set(reading).size, reading.length);
    for (const paper of reading) {
      assert(publicationTopics({ id: paper }).some(slug => topics.includes(slug)), paper);
    }
  }
});
