import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({ label: z.string(), url: z.string() });

/**
 * Single-file pages in src/content/*.md: about.md, faq.md and now.md.
 * `updated` is a plain string on purpose, so "[date]" placeholders look fake.
 */
const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content' }),
  schema: z.object({
    /** about.md: the big hero headline. */
    headline: z.string().optional(),
    /** about.md: one-line sentence under the headline. */
    lede: z.string().optional(),
    /** faq.md: the recruiter questions and answers. */
    items: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
    /** now.md: when the list was last updated, as free text. */
    updated: z.string().optional(),
    /** now.md: the four lists, one line per item. */
    building: z.array(z.string()).optional(),
    working: z.array(z.string()).optional(),
    reading: z.array(z.string()).optional(),
    learning: z.array(z.string()).optional(),
  }),
});

/** One file per project in src/content/projects/. The filename becomes the URL slug. */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    year: z.string(),
    stack: z.array(z.string()),
    links: z.array(link).default([]),
    order: z.number(),
    /** Shows the "Building now" tag on /work. */
    building: z.boolean().default(false),
    /** One or two sentences on what was hard. Shown on /work. */
    hard: z.string().optional(),
  }),
});

/**
 * One file per paper in src/content/research/.
 * `status: published` files become the paper card; `status: in-progress`
 * files become rows in the "In progress" list (title and summary only).
 */
const research = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/research' }),
  schema: z.object({
    title: z.string(),
    status: z.enum(['published', 'in-progress']).default('published'),
    authors: z.array(z.string()).default([]),
    venue: z.string().default(''),
    /** Shows the "New" tag on the paper card. */
    isNew: z.boolean().default(false),
    abstract: z.string().optional(),
    /** BibTeX (or any citation text), shown under "Cite". */
    cite: z.string().optional(),
    /** In-progress rows: one line on what it is. */
    summary: z.string().optional(),
    links: z.array(link).default([]),
    order: z.number().default(0),
  }),
});

export const collections = { pages, projects, research };
