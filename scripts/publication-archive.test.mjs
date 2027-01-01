import assert from "node:assert/strict";
import test from "node:test";
import { archiveMatches, lookupFields, normalizeQuery } from "../src/utils/archive-search.ts";

const paper = (title, journal, authors, abstract) => ({
  fields: lookupFields(title, journal, authors),
  text: normalizeQuery([title, journal, ...authors, abstract].join(" "))
});
const study = paper("From suspicion to sacrifice: Generalized cheating beliefs", "Electoral Studies",
  ["James G. Gimpel", "Andrew Reeves"], "Willingness to pay for election security");
const chapter = paper("Electoral Geography", "A Handbook", ["Andrew Reeves"],
  "This review of electoral studies mentions James G. Gimpel and From suspicion to sacrifice.");
const catalog = [chapter, study];

test("archive prioritizes the paper's own title, author and venue over incidental matches", () => {
  for (const phrase of ["Electoral Studies", "From suspicion to sacrifice", "James G. Gimpel", "James Gimpel"]) {
    assert.deepEqual(archiveMatches(catalog, phrase), [study]);
  }
  assert.deepEqual(archiveMatches(catalog, "Andrew Reeves"), catalog);
});

test("archive still accepts multi-field searches, punctuation and partial terms", () => {
  assert.deepEqual(archiveMatches(catalog, "reeves   security"), [study]);
  assert.deepEqual(archiveMatches(catalog, "Electoral geo"), [chapter]);
  assert.deepEqual(archiveMatches(catalog, "NO RESULTS"), []);
  assert.deepEqual(archiveMatches(catalog, ""), catalog);
  assert.equal(normalizeQuery("O’Brien – García"), normalizeQuery("O'Brien Garcia"));
});
