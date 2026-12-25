import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const baseEntry = {
  title: z.string(),
  summary: z.string(),
  year: z.union([z.number(), z.string()]),
  themes: z.array(z.string()).default([]),
  featured: z.boolean().default(false)
};

// Keep preview-only papers out of every production route, including search
// and related work, even after the January launch.
const previewPapers = ["suspicion-to-sacrifice"];
const includePreviews = (process.env.CONTEXT === "deploy-preview" &&
  (!process.env.REVIEW_ID || process.env.REVIEW_ID === "7")) ||
  (import.meta.env.DEV && process.env.CONTEXT !== "production");
const publications = defineCollection({
  loader: glob({
    pattern: ["**/*.{md,mdx}", ...(includePreviews ? [] : previewPapers.map(id => `!${id}.mdx`))],
    base: "./src/content/publications"
  }),
  schema: z.object({
    ...baseEntry,
    type: z.enum(["Book", "Article", "Chapter", "Working Paper", "Review"]),
    venue: z.string(),
    authors: z.array(z.string()).default(["Andrew Reeves"]),
    citation: z.string().optional(),
    cardSummary: z.string().optional(),
    resourceNote: z.string().optional(),
    bibliography: z.object({
      url: z.string().url().optional(),
      articleNumber: z.string().optional(),
      editors: z.array(z.string()).optional(),
      publisher: z.string().optional(),
      pages: z.string().optional()
    }).optional(),
    editorial: z.object({
      context: z.array(z.string()).optional(),
      findings: z.array(z.string()).optional(),
      designLabel: z.string().optional(),
      figureCaption: z.string().optional(),
      keywords: z.array(z.string()).optional(),
      relatedSlugs: z.array(z.string()).optional(),
      relatedVersion: z.object({ slug: z.string(), label: z.string() }).optional()
    }).optional(),
    links: z
      .array(
        z.object({
          label: z.string(),
          url: z.string()
        })
      )
      .default([])
  })
});

const books = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/books" }),
  schema: z.object({
    ...baseEntry,
    subtitle: z.string().optional(),
    publisher: z.string(),
    coauthors: z.array(z.string()).default([]),
    cover: z.string(),
    coverCredit: z.string().optional(),
    url: z.string().optional(),
    amazonUrl: z.string().optional()
  })
});

const writing = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/writing" }),
  schema: z.object({
    ...baseEntry,
    dek: z.string(),
    outlet: z.string(),
    url: z.string().optional()
  })
});

export const collections = {
  publications,
  books,
  writing
};
