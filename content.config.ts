import { defineCollection, defineContentConfig, z } from '@nuxt/content';

const artist = z.object({ id: z.number(), name: z.string() });
const episodeReference = z.object({ id: z.number(), title: z.string() });

// Nuxt Content reserves `id` for its own key and ignores the `id` in front
// matter, so episodes and artists are identified by `number`. It is set from the
// file name by the content:file:afterParse hook in nuxt.config.ts.
export default defineContentConfig({
  collections: {
    pages: defineCollection({
      type: 'page',
      source: 'about.md',
    }),
    episodes: defineCollection({
      type: 'page',
      source: 'episodes/*.md',
      schema: z.object({
        number: z.number(),
        date: z.string(),
        urls: z.array(
          z.object({
            url: z.string(),
            source: z.string(), // slug of an entry in data/sources
            quality: z.number().optional(),
          }),
        ),
        audioQuality: z.number(),
        tags: z.array(z.string()).nullish(),
        multipart: z.number(),
        actors: z.array(artist),
        writers: z.array(artist),
        notes: z.string().nullish(),
        descriptionSource: z.string(),
      }),
    }),
    artists: defineCollection({
      type: 'page',
      source: 'artists/*.md',
      schema: z.object({
        number: z.number(),
        name: z.string(),
        actor: z.array(episodeReference).nullish(),
        writer: z.array(episodeReference).nullish(),
      }),
    }),
  },
});
