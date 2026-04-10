import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const faqItemSchema = z.object({
  question: z.string(),
  answer: z.string(),
});

const services = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(180),
    eyebrow: z.string().optional(),
    icon: z.string().default('document'),
    order: z.number().default(99),
    faqs: z.array(faqItemSchema).default([]),
  }),
});

const industries = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/industries' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(180),
    order: z.number().default(99),
    faqs: z.array(faqItemSchema).default([]),
  }),
});

const insights = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/insights' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(180),
    publishedDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    readingTime: z.number().optional(),
    heroImage: z.string().optional(),
    featured: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = {
  services,
  industries,
  insights,
};
