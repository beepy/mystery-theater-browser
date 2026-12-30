import { queryCollection } from '@nuxt/content/server';
import type { SearchableEpisode } from '~/types/episode';

// Everything needed to search and list episodes in the browser. This is
// prerendered to a static file (see nuxt.config.ts), so that searching doesn't
// require downloading Nuxt Content's entire database.
export default defineEventHandler(async (event) => {
  const episodes = await queryCollection(event, 'episodes')
    .select(
      'number',
      'title',
      'date',
      'tags',
      'actors',
      'writers',
      'description',
      'body',
    )
    .order('number', 'ASC')
    .all();

  return episodes.map(
    ({ description, writers, ...episode }): SearchableEpisode => ({
      ...episode,
      searchable: [
        episode.title,
        description,
        (episode.tags ?? []).join(', '),
        episode.actors.map((a) => a.name).join(', '),
        writers.map((a) => a.name).join(', '),
      ].join('\n\n'),
    }),
  );
});
