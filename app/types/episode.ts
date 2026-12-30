// necessary?
// import type { MarkdownParsedContent } from '@nuxt/content/dist/runtime/types';
export interface EpisodeUrl {
  url: string;
  source: string; // slug of an entry in data/sources
  quality?: number;
}

export interface EpisodeArtist {
  id: number;
  name: string;
}

// an EpisodeUrl resolved against data/sources, ready for display
export interface UrlInfo {
  url: string;
  quality: number;
  sourceTag: string;
  source: string;
  sourceLink: string;
  filename: string;
}

export interface Episode {
  /* extends MarkdownParsedContent */ title?: string;
  description?: string;
  date?: string;
  id?: string | number;
  urls?: EpisodeUrl[];
  audioQuality?: number;
  tags?: string[] | null;
  multipart?: number;
  actors?: EpisodeArtist[];
  actorIds?: number[];
  writers?: EpisodeArtist[];
  writerIds?: number[];
  // searchable?: string;
  _searchable?: string;
  descriptionSource?: string;
  notes?: string | null;
}
