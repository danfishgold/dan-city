import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const posts = defineCollection({
  loader: glob({ base: "./src/posts", pattern: "**/*.{md,mdx,astro}" }),
  schema: z.object({
    title: z.string(),
    date: z.date(),
    lang: z.enum(["he", "en"]),
  }),
});

export const collections = {
  posts,
};
