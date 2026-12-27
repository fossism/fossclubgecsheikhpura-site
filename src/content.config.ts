import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const events = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/events" }),
  schema: z.object({
    title: z.string(),
    date: z.string(),
    displayDate: z.string(),
    time: z.string(),
    venue: z.string(),
    category: z.enum(["gsoc", "foss", "git", "ai", "linux"]),
    categoryLabel: z.string(),
    summary: z.string(),
    fossUnitedUrl: z.string().url(),
    poster: z.string().optional(),
    featured: z.boolean().default(false),
    highlights: z.array(z.string()).default([]),
  }),
});

const resources = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/resources" }),
  schema: z.object({
    order: z.number(),
    code: z.string(),
    title: z.string(),
    category: z.enum(["git", "linux", "gsoc", "ecosystem"]),
    difficulty: z.string(),
    readTime: z.string(),
    summary: z.string(),
    checklist: z.array(z.string()).default([]),
    externalLinks: z
      .array(
        z.object({
          label: z.string(),
          url: z.string().url(),
        })
      )
      .default([]),
  }),
});

export const collections = { events, resources };
