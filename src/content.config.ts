import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const courses = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/data/courses' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    audience: z.string(),
    estimatedHours: z.number(),
    tracks: z.array(z.string()),
    modules: z.array(
      z.object({
        title: z.string(),
        description: z.string(),
      }),
    ),
    accent: z.object({
      primary: z.string(),
      secondary: z.string(),
    }),
  }),
});

const lessons = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/data/lessons' }),
  schema: z.object({
    title: z.string(),
    courseId: z.string(),
    slug: z.string(),
    module: z.string(),
    moduleOrder: z.number(),
    order: z.number(),
    durationMinutes: z.number(),
    level: z.enum(['beginner', 'intermediate', 'advanced']),
    summary: z.string(),
    outcomes: z.array(z.string()),
    check: z.object({
      question: z.string(),
      options: z.array(z.string()),
      answer: z.string(),
      answerIndex: z.number().optional(),
      explanation: z.string(),
    }),
    checks: z
      .array(
        z.object({
          question: z.string(),
          options: z.array(z.string()),
          answer: z.string(),
          answerIndex: z.number().optional(),
          explanation: z.string(),
          chapterOrder: z.number().optional(),
        }),
      )
      .optional(),
  }),
});

export const collections = { courses, lessons };
