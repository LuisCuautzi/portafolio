import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const proyectos = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/proyectos" }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      descripcion: z.string(),
      fecha: z.coerce.date(),
      tipo: z.enum(["cliente", "personal"]).default("personal"),
      stack: z.array(z.string()),
      portada: image(),
      capturas: z.array(image()).default([]),
      repo: z.string().url().optional(),
      demo: z.string().url().optional(),
      destacado: z.boolean().default(false),
    }),
});

export const collections = { proyectos };