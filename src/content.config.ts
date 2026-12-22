import { defineCollection } from "astro:content";
import { LOCALES } from "@6mods/core";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const locale = z.enum(LOCALES.map(({ path }) => path));
/** content/<pasta>/<nome>/<idioma>.md: o endereço do arquivo é a chave. */
const texts = (folder: string) =>
  glob({
    base: `./content/${folder}`,
    pattern: "*/*.md",
    generateId: ({ entry }) => {
      const id = entry.replace(/\.md$/, "");
      locale.parse(id.split("/")[1]);
      return id;
    },
  });

export const collections = {
  news: defineCollection({
    loader: texts("news"),
    schema: z.object({
      title: z.string().max(90),
      description: z.string().max(200),
      /** Trecho do endereço, traduzido. */
      slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
      date: z.coerce.date(),
      /** Foto em apps/web/public/photos. Só ilustra: nada do texto pode depender dela. */
      cover: z.string().regex(/^[a-z0-9-]+$/),
      updated: z.coerce.date().optional(),
      sources: z.array(z.object({ name: z.string(), url: z.url({ protocol: /^https$/ }) })).default([]),
    }),
  }),
  pages: defineCollection({
    loader: texts("pages"),
    schema: z.object({
      title: z.string().max(90),
      description: z.string().max(200),
      updated: z.coerce.date(),
      /** Texto com efeito legal que ainda não passou por advogado. */
      draft: z.boolean().default(false),
    }),
  }),
};
