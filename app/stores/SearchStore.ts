import { defineStore } from 'pinia';
import { markRaw, type Raw } from 'vue';
import type { SearchableEpisode } from '@/types/episode';

// never modified in place, so there's no need for Vue to track their contents
type Episodes = Raw<SearchableEpisode[]>;

interface State {
  terms: string;
  episodes: Episodes;
  matchedEpisodes: Episodes;
  matchedTerms: string;
}

export const useSearchStore = defineStore('SearchStore', {
  state: (): State => ({
    terms: '',
    episodes: markRaw([]),
    matchedEpisodes: markRaw([]),
    matchedTerms: '',
  }),
  getters: {
    isSearching: (state): boolean => state.terms.length > 2,
    hasMatches: (state): boolean => state.matchedEpisodes.length > 0,
    matchCount: (state): number | undefined =>
      state.terms === state.matchedTerms
        ? state.matchedEpisodes.length
        : undefined,
  },
  actions: {
    getAllEpisodes() {
      if (this.episodes.length === 0) {
        return $fetch<SearchableEpisode[]>('/search.json').then((d) => {
          this.episodes = markRaw(d);
          return this.episodes;
        });
      } else {
        return Promise.resolve(this.episodes);
      }
    },
    getMatchedEpisodes() {
      if (this.terms === this.matchedTerms) {
        return Promise.resolve(this.matchedEpisodes);
      } else if (this.terms === '') {
        this.matchedEpisodes = markRaw([]);
        this.matchedTerms = '';
        return Promise.resolve([]);
      } else {
        return this.getAllEpisodes().then((d) => {
          const r = RegExp(this.terms, 'ig');
          this.matchedTerms = this.terms;
          this.matchedEpisodes = markRaw(
            d.filter((e) => e.searchable.search(r) >= 0),
          );
          return Promise.resolve(this.matchedEpisodes);
        });
      }
    },
  },
});
