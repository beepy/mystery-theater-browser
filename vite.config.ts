// Vite+ (vp) config only. Nuxt ignores this file and warns about it (NUXT_B5004);
// that's expected. Vite settings for the app belong in nuxt.config.ts.

import { defineConfig } from 'vite-plus';

// export default defineConfig({
//   staged: {
//     '*.{js,jsx,vue,ts,tsx}': 'vp lint --ignore-path .gitignore --fix',
//   },
//   fmt: {
//     singleQuote: true,
//     printWidth: 80,
//     sortPackageJson: false,
//     ignorePatterns: [],
//   },
// });

export default defineConfig({
  staged: {
    '*': 'vp check --fix',
    // vp check doesn't type-check .vue files; this covers the whole project,
    // so it's a function to keep staged filenames from being appended
    '*.{ts,vue}': () => 'vp run typecheck',
  },
  fmt: {
    singleQuote: true,
    printWidth: 80,
    ignorePatterns: [],
  },
  lint: {
    jsPlugins: [{ name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin' }],
    rules: { 'vite-plus/prefer-vite-plus-imports': 'error' },
    options: { typeAware: true, typeCheck: true },
  },
});
