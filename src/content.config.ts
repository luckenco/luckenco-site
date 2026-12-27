import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: new URL("../posts/", import.meta.url),
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string().trim().min(1),
      description: z.string(),
      category: z.string().optional(),
      socialImage: image().optional(),
      publishingDate: z.date(),
      updateDate: z.date().optional(),
      published: z.boolean(),
    }),
});

export const collections = { blog };
