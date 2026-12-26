import assert from "node:assert/strict";
import test from "node:test";
import { selections, studies, previewChart } from "../src/data/selected-research.ts";
import { readdir } from "node:fs/promises";
import { publicationTopics, publicationMatchesTopic, publicationTopicAssignments, researchTopics } from "../src/data/research-topics.ts";

test("every publication has reviewed, valid topic membership, including explicit unassigned work", async () => {
  const ids = (await readdir(new URL("../src/content/publications/", import.meta.url))).filter((name) => name.endsWith(".mdx")).map((name) => name.replace(/\.mdx$/, ""));
  assert.deepEqual(Object.keys(publicationTopicAssignments).sort(), ids.sort());
  const valid = new Set(researchTopics.map((topic) => topic.slug));
  for (const topics of Object.values(publicationTopicAssignments)) {
    assert.equal(new Set(topics).size, topics.length);
    assert(topics.every((topic) => valid.has(topic)));
  }
  assert.deepEqual(publicationTopics({ id: "jobs" }), []);
  assert.throws(() => publicationTopics({ id: "unreviewed-paper" }), /Review research topics/);
});

test("incidental keywords cannot assign topics or change curated membership", () => {
  const geography = researchTopics.find((topic) => topic.slug === "political-geography");
  const elections = researchTopics.find((topic) => topic.slug === "election-administration");
  const paper = { id: "polling-place-quality", data: { title: "A place in politics", summary: "Presidents, federal spending and public opinion." } };
  assert.equal(publicationMatchesTopic(paper, geography), false);
  assert.equal(publicationMatchesTopic(paper, elections), true);
  assert.deepEqual(publicationTopics(paper), publicationTopics({ ...paper, data: { title: "Revised title", summary: "Revised copy" } }));
});

test("topic highlights belong to the displayed archive and use the paper’s own estimates", () => {
  for (const topic of researchTopics) {
    const ids = selections[topic.slug];
    assert.equal(ids.length, 3);
    assert.equal(new Set(ids).size, ids.length);
    for (const id of ids) assert(publicationMatchesTopic({ id }, topic), id);
  }
  for (const id of Object.keys(studies)) {
    const chart = previewChart(id);
    if (!chart) continue;
    assert(chart.maximum > 0);
    assert(chart.rows.every(({ value }) => Number.isFinite(value) && value >= 0));
  }
  assert.deepEqual(previewChart("public-cost-unilateral-action").rows.map(({ value }) => value), [22, 11, 12]);
  assert.deepEqual(previewChart("prespower").rows.map(({ text }) => text), ["71.5%", "46.6%", "26.7%"]);
});
