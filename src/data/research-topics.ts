import type { Publication } from "../utils/publication-records.ts";

export type ResearchTopicSlug = "presidential-power" | "democratic-accountability" | "political-geography" | "federal-resource-allocation" | "election-administration";
export type ResearchTopic = { slug: ResearchTopicSlug; label: string; shortLabel?: string; title: string; description: string; question: string; intro: string };

export const researchTopics: ResearchTopic[] = [
  {
    "slug": "presidential-power",
    "question": "What limits presidential power?",
    "intro": "How much power should a president have? Americans tend to give presidents they like more leeway, but many still object when a president bypasses Congress.",
    "label": "Presidential power",
    "title": "Presidential power research",
    "description": "What can presidents do without Congress, and what limits their power?"
  },
  {
    "slug": "democratic-accountability",
    "question": "Whom do voters reward or blame?",
    "intro": "When a flood hits, whom do voters hold responsible? Their judgments depend on who delivers aid, who takes responsibility and who shifts the blame.",
    "label": "Democratic accountability",
    "title": "Democratic accountability research",
    "description": "When do citizens hold leaders accountable, and whom do they credit or blame for government decisions?"
  },
  {
    "slug": "political-geography",
    "question": "How does place shape politics?",
    "intro": "Why do neighboring communities vote so differently? Even short moves can bring voters into closer contact with people who share their politics.",
    "label": "Political geography",
    "title": "Political geography research",
    "description": "How does place shape political views and choices?"
  },
  {
    "slug": "federal-resource-allocation",
    "question": "Who benefits from federal spending?",
    "intro": "Which communities get more federal aid? Presidents have reasons to favor both closely contested states and places where their party can count on support.",
    "label": "Federal resource allocation",
    "shortLabel": "Federal spending",
    "title": "Federal resource allocation research",
    "description": "Which communities benefit from federal spending, and why do presidents favor some places over others?"
  },
  {
    "slug": "election-administration",
    "question": "What makes elections work?",
    "intro": "What does it take to run an election? These studies follow the people who staff the polls, the voters who wait in line and the officials who count the ballots.",
    "label": "Election administration",
    "title": "Election administration research",
    "description": "How do the funding, staffing and management of elections shape voters’ experiences?"
  }
];

// Curated from each work's subject, not incidental words in its text.
// An explicit empty array keeps work outside these five areas in the full archive.
// See docs/research-cleanup.md for the reviewed membership table and rationale.
export const publicationTopicAssignments: Record<string, readonly ResearchTopicSlug[]> = {
  "suspicion-to-sacrifice": ["election-administration"],
  "persistence-of-localism": ["political-geography"],
  "municipal-administration": ["democratic-accountability", "election-administration"],
  "private-funding": ["election-administration"],
  "rising-seas": ["political-geography"],
  "short-haul-moves": ["political-geography"],
  "poll-worker-retention": ["election-administration"],
  "urban-rural-contentment": ["political-geography"],
  "democratic-values-executive-power": ["presidential-power", "democratic-accountability"],
  "crime": ["democratic-accountability"],
  "electoral-geography": ["political-geography"],
  "no-blank-check": ["presidential-power", "democratic-accountability"],
  "partisanship-economic-assessments": ["democratic-accountability"],
  "pasachoff-reply": ["presidential-power", "federal-resource-allocation"],
  "pass-the-buck": ["democratic-accountability"],
  "bellwether-locations": ["political-geography"],
  "unilateral-inaction": ["presidential-power", "democratic-accountability"],
  "crisis": ["democratic-accountability", "federal-resource-allocation"],
  "context": ["political-geography"],
  "local-unemployment": ["democratic-accountability", "political-geography"],
  "polling-place-quality": ["election-administration"],
  "urban-rural-gulf": ["political-geography"],
  "lines": ["election-administration"],
  "polling": ["election-administration"],
  "public-cost-unilateral-action": ["presidential-power", "democratic-accountability"],
  "electionsbib": [],
  "caucus": [],
  "all-presidents-senators": ["federal-resource-allocation"],
  "commissions": ["presidential-power", "democratic-accountability"],
  "geolocation": ["political-geography"],
  "contextual-determinants": ["presidential-power", "democratic-accountability"],
  "unilateral-powers-public-opinion": ["presidential-power", "democratic-accountability"],
  "presidential-particularism-divide-dollar": ["presidential-power", "political-geography", "federal-resource-allocation"],
  "prespart": ["presidential-power", "political-geography", "federal-resource-allocation"],
  "prespower": ["presidential-power", "democratic-accountability"],
  "particularistic-president": ["presidential-power", "political-geography", "federal-resource-allocation"],
  "disaster-relief": ["democratic-accountability", "federal-resource-allocation"],
  "healthcare": ["democratic-accountability"],
  "leap": [],
  "electoral-college-particularism": ["presidential-power", "political-geography", "federal-resource-allocation"],
  "autos": ["federal-resource-allocation"],
  "unheavenly-review": ["democratic-accountability"],
  "ecologies-of-unease": ["democratic-accountability", "political-geography"],
  "spending": ["democratic-accountability", "political-geography", "federal-resource-allocation"],
  "recounts": ["election-administration"],
  "rain": ["democratic-accountability", "federal-resource-allocation"],
  "political-disaster": ["presidential-power", "federal-resource-allocation"],
  "jobs": [],
  "appearances": ["political-geography"],
  "disunion-review": ["political-geography"],
  "reassessment": ["political-geography"],
  "reassessment-long": ["political-geography"]
};

export const publicationTopics = (publication: Pick<Publication, "id">) => {
  const topics = publicationTopicAssignments[publication.id];
  if (!topics) throw new Error(`Review research topics for new publication: ${publication.id}`);
  return topics;
};

export const publicationMatchesTopic = (publication: Pick<Publication, "id">, topic: ResearchTopic) =>
  publicationTopics(publication).includes(topic.slug);

export const researchTopicPath = (slug: string) => `/research/${slug}/`;
export const topicForSlug = (slug: string) => researchTopics.find((topic) => topic.slug === slug);
