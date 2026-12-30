import type { EpisodesCollectionItem } from '@nuxt/content';

// the shape of an episode is defined by the schema in content.config.ts
export type Episode = EpisodesCollectionItem;

// the parts of an episode needed to list it
export type EpisodeSummary = Pick<
  Episode,
  'number' | 'title' | 'date' | 'tags' | 'actors' | 'body'
>;

// an entry in the search index, served by server/routes/search.json.ts
export type SearchableEpisode = EpisodeSummary & { searchable: string };

// an episode's url resolved against data/sources, ready for display
export interface UrlInfo {
  url: string;
  quality: number;
  sourceTag: string;
  source: string;
  sourceLink: string;
  filename: string;
}
