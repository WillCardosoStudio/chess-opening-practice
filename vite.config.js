import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  // Relative paths, so the built site works wherever it's hosted, e.g. at
  // https://<username>.github.io/chess-opening-practice/ on GitHub Pages.
  base: './',

  plugins: [
    // Makes the site an installable app ("Add to Home Screen"):
    //  - a manifest: the app's name, icon and colors, and that it opens full screen
    //  - a service worker: saves all the app's files on the device, so it
    //    works offline and updates itself when a new version is published
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Chess Opening Practice',
        short_name: 'Openings',
        description: 'Learn chess openings move by move, then quiz yourself.',
        start_url: './',
        scope: './',
        display: 'standalone',
        orientation: 'any',
        background_color: '#262421',
        theme_color: '#1d1b19',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,png,svg}'],
      },
    }),
  ],
});
