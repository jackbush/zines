// Every zine on the shelves, in order. Each needs a `name`; its sheet is src/zines/<slug>.png
// unless `file` says otherwise, and its URL is the name slugified unless `slug` says otherwise.
// `buy` (a Ko-fi shop item URL) adds a "Buy a copy" link to its page, `download: true` offers the
// sheet itself to print, and `background` (hex) colours its page below the top bar. See
// src/lib/manifest.ts.
export default [
  { name: 'New Forest: The Eel' },
  { name: 'New Forest: The Oyster' },
  { name: 'New Forest: The Jellyfish' },
];
