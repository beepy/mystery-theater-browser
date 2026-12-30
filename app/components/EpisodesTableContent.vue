<template>
  <div>
    <NuxtLink
      v-for="episode in episodes"
      :key="episode.number"
      v-shared-element="{
        id: episode.number,
        role: 'container',
        type: 'episode',
      }"
      :to="'/episode/' + episode.number"
      class="grid grid-cols-12 bg-white hover:bg-gray-50 row"
      :depth="2"
      nav-tag="episode"
      :index="episode.number"
    >
      <div class="order-1 col-span-8 md:col-span-4 px-6 py-4">
        <span class="block font-bold">
          {{ episode.title }}
        </span>
        <div class="leading-tight mt-2">
          <span
            v-for="(actor, i) in episode.actors"
            :key="actor.id"
            class="text-xs"
          >
            <span v-if="i > 0">, </span>
            <span class="whitespace-nowrap">{{ actor.name }}</span>
          </span>
        </div>
      </div>
      <div
        class="order-3 md:order-2 col-span-12 md:col-span-6 xl:col-span-7 px-6 py-4"
      >
        <ContentRenderer :value="episode" class="nuxt-content" />
        <EpisodeTags
          v-if="episode.tags"
          :episode-tags="episode.tags"
          class="block text-right"
        />
      </div>
      <div
        class="order-2 md:order-3 col-span-4 md:col-span-2 xl:col-span-1 px-6 py-4 text-center"
      >
        <div class="text-xs text-center mb-2">
          {{ episode.date }}
        </div>
        <EpisodeNumber :n="episode.number" />
      </div>
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
import type { EpisodeSummary } from '@/types/episode';

const props = withDefaults(
  defineProps<{
    page?: number;
    isSearching?: boolean;
    terms?: string;
  }>(),
  {
    page: 1,
    isSearching: false,
  },
);

const searchStore = useSearchStore();

const { data: episodes, refresh: refreshEpisodes } = await useAsyncData(
  `episodes-index-${props.page}-${props.terms}`,
  async (): Promise<EpisodeSummary[]> => {
    const i = (props.page - 1) * 10;
    if (props.isSearching) {
      return (await searchStore.getMatchedEpisodes()).slice(i, i + 10);
    } else if (searchStore.episodes.length > 0) {
      // e.g. a search was cleared; querying the collection here would make the
      // browser download the entire database
      return searchStore.episodes.slice(i, i + 10);
    } else {
      return queryCollection('episodes')
        .select('number', 'title', 'date', 'tags', 'actors', 'body')
        .order('number', 'ASC')
        .skip(i)
        .limit(10)
        .all();
    }
  },
);

const emit = defineEmits(['updateHeight']);

onMounted(() => {
  requestAnimationFrame(() => emit('updateHeight'));
});
</script>
