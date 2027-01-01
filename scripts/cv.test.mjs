// Run with node --test scripts/cv.test.mjs when replacing the source CV.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";
import { cv } from "../src/data/cv.ts";

test("the CV index, date and page count match the downloadable document", async () => {
  const task = getDocument({ data: new Uint8Array(readFileSync(new URL(`../public${cv.path}`, import.meta.url))) });
  try {
    const pdf = await task.promise;
    assert.equal(pdf.numPages, cv.pages);
    const updated = new Date(cv.updated).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" });
    const last = await pdf.getPage(pdf.numPages);
    assert.ok((await last.getTextContent()).items.some(item => item.str?.includes(updated)), "Check the CV date");

    const printedTitles = {
      "Education and awards": "Education",
      "Teaching and advising": "Teaching",
      "University leadership and service": "Selected leadership, governance, and university service"
    };
    const normalize = text => text.replace(/\s/g, "").toLowerCase();
    for (const { label, page, y } of cv.sections) {
      const heading = normalize(printedTitles[label] ?? label);
      const { items } = await (await pdf.getPage(page)).getTextContent();
      const found = items.some(item => item.str && normalize(item.str) === heading && Math.abs(item.transform[5] - y) < 1);
      assert.ok(found, `Check the ${label} destination on CV page ${page}`);
    }
  } finally {
    await task.destroy();
  }
});
