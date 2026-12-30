import type { ParsedContent } from '@nuxt/content';
import type { Episode } from '~/types/episode';

export default defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook('content:file:afterParse', (file: ParsedContent) => {
    if (file._id.startsWith('content:episodes:') && file._id.endsWith('.md')) {
      const { title, description, tags, actors, writers }: Episode = file;
      file._searchable = [
        title,
        description,
        (tags ?? []).join(', '),
        (actors ?? []).map((a) => a.name).join(', '),
        (writers ?? []).map((a) => a.name).join(', '),
      ].join('\n\n');
    }
  });
});
