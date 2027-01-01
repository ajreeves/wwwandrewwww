import assert from "node:assert/strict";
import test from "node:test";
import { readdir } from "node:fs/promises";
import { publicationEssays } from "../src/data/publication-essays.ts";
import { publicationVisuals } from "../src/data/publication-visuals.ts";

test("paper readings and original figures belong to existing publications", async () => {
  const pages = new Set(await readdir(new URL("../src/content/publications/", import.meta.url)));
  const files = await readdir(new URL("../src/assets/research-figures/", import.meta.url));
  const plots = [];
  for (const id of Object.keys(publicationEssays)) assert(pages.has(`${id}.mdx`), id);
  for (const [id, visual] of Object.entries(publicationVisuals)) {
    assert(pages.has(`${id}.mdx`), id);
    assert(Number.isInteger(visual.page) && visual.page > 0, id);
    assert(visual.source && visual.note && visual.heading, id);
    if ("alt" in visual) {
      assert(visual.alt.trim(), id);
      plots.push(`${id}.png`);
    }
  }
  assert.deepEqual(files.filter((name) => name.endsWith(".png")).sort(), plots.sort());
});

test("each comparison has a readable value for every column and fits its shared scale", () => {
  for (const [id, visual] of Object.entries(publicationVisuals)) {
    if (!("rows" in visual)) continue;
    assert(visual.rows.length > 0, id);
    const labels = new Set();
    for (const [label, ...values] of visual.rows) {
      assert(label && !labels.has(label), id);
      labels.add(label);
      assert.equal(values.length, visual.columns.length - 1, id);
      if (visual.estimates) assert(values.length === 2 && values[1] > 0, id);
      for (const value of values) {
        assert(Number.isFinite(value), id);
        assert.equal(Number(value.toFixed(visual.precision ?? 0)), value, id);
        if (!visual.estimates) assert(value >= 0 && value <= (visual.max ?? Infinity), id);
      }
    }
  }
});
