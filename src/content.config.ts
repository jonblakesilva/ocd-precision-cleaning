// 1. Import utilities from `astro:content`
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// 2. Define your collection(s)
const blogCollection = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    draft: z.boolean(),
    title: z.string(),
    snippet: z.string(),
    image: z.object({
      src: z.string(),
      alt: z.string(),
    }),
    publishDate: z.string().transform(str => new Date(str)),
    author: z.string().default('O.C.D. Precision Cleaning'),
    category: z.string(),
    tags: z.array(z.string()),
    tldr: z.array(z.string()).optional(), // optional key-takeaway bullets shown at the top of the post
  }),
});

const servicesCollection = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/services' }),
  schema: z.object({
    draft: z.boolean().default(false),
    title: z.string(), // e.g. "Lawn Mowing"
    urlSlug: z.string(), // e.g. "lawn-mowing", used in the URL
    shortDesc: z.string(), // used on the services listing/cards + meta description
    seoTitle: z.string().optional(), // full <title> override, about 50 to 60 characters
    metaDescription: z.string().optional(), // about 140 to 155 characters
    icon: z.string().optional(), // icon name from astro-icon (bx/uil sets)
    order: z.number().default(0), // controls listing order
    image: z.object({ src: z.string(), alt: z.string() }).optional(),
    priceFrom: z.string().optional(), // e.g. "$90", shown as "From $90". Leave out for custom quotes.
    benefits: z.array(z.string()).optional(),
    checklist: z.array(z.string()).optional(), // "What's included" list
    process: z.array(z.object({ title: z.string(), desc: z.string() })).optional(),
    faqs: z.array(z.object({ question: z.string(), answer: z.string() })).optional(), // service-specific FAQs (replaces the generic ones)
    audiences: z.array(z.string()).optional(), // slugs from src/content/audiences
  }),
});

const locationsCollection = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/locations' }),
  schema: z.object({
    draft: z.boolean().default(false),
    city: z.string(), // e.g. "Toledo"
    state: z.string(), // e.g. "OH"
    urlSlug: z.string(), // e.g. "toledo-oh", used in the URL
    shortDesc: z.string().optional(), // optional local blurb, meta description fallback
    seoTitle: z.string().optional(),
    order: z.number().default(0),
    county: z.string().optional(),
    zip: z.string().optional(),
    landmarks: z.array(z.string()).optional(),
    neighborhoods: z.array(z.string()).optional(),
    whyUs: z.array(z.object({ title: z.string(), desc: z.string() })).optional(),
    faqs: z.array(z.object({ question: z.string(), answer: z.string() })).optional(),
    testimonial: z.object({ text: z.string(), author: z.string() }).optional(),
  }),
});

// "Who we serve" pages (homeowners, landlords, property managers...)
const audiencesCollection = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/audiences' }),
  schema: z.object({
    draft: z.boolean().default(false),
    title: z.string(),
    urlSlug: z.string(),
    shortDesc: z.string(),
    icon: z.string().optional(),
    order: z.number().default(0),
    image: z.object({ src: z.string(), alt: z.string() }).optional(),
    painPoints: z.array(z.string()).optional(),
    benefits: z.array(z.string()).optional(),
    services: z.array(z.string()).optional(), // service urlSlugs
    faqs: z.array(z.object({ question: z.string(), answer: z.string() })).optional(),
  }),
});

// 3. Export a single `collections` object to register your collection(s)
export const collections = {
  'blog': blogCollection,
  'audiences': audiencesCollection,
  'services': servicesCollection,
  'locations': locationsCollection,
};