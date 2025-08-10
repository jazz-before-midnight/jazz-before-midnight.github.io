import { defineCollection, z } from 'astro:content';

const members = defineCollection({
  type: 'content',
  schema: z.object({
    name: z.string(),
    instrument: z.string(),
    role: z.string().optional(),
    order: z.number(),
  }),
});

const testimonials = defineCollection({
  type: 'content',
  schema: z.object({
    client: z.string(),
    eventType: z.string(),
    rating: z.number().min(1).max(5),
  }),
});

const songs = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    type: z.enum(['instrumental', 'vocal', 'both']),
    genre: z.string(),
  }),
});

export const collections = {
  members,
  testimonials,
  songs,
};