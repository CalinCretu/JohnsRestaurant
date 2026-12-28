import { webcrypto } from 'node:crypto'

// Polyfill di crypto per il build: alcuni plugin (terser → serialize-javascript)
// usano la globale `crypto`, assente su Node < 20. Su Node 20+ è già definita
// (e read-only), quindi la guardia evita di sovrascriverla.
if (typeof globalThis.crypto === 'undefined') {
  globalThis.crypto = webcrypto
}

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { VitePWA } from 'vite-plugin-pwa'

// https://vitejs.dev/config/
export default defineConfig(({ ssrBuild }) => ({
  build: { manifest: ssrBuild ? false : 'manifest.json', copyPublicDir: !ssrBuild },
  ssr: { noExternal: true },
  plugins: [
    vue(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['imgs/logos/Logo_Johns_ico.ico', 'apple-touch-icon.png'],
      manifest: {
        name: "John's Restaurant · Todi",
        short_name: "John's",
        description: "Ristorante e scuola di cucina dello Chef John Paterson a Todi, Umbria.",
        lang: 'it',
        theme_color: '#FAF6EC',
        background_color: '#FAF6EC',
        display: 'standalone',
        start_url: '/',
        icons: [
          { src: '/pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: '/pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          { src: '/pwa-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // Ogni pagina ha il suo HTML: si chiede sempre alla rete, e solo se manca la
        // connessione si usa l'ultima copia vista. Così gli aggiornamenti si vedono subito.
        navigateFallback: null,
        globPatterns: ['**/*.{js,css,woff2}'],
        runtimeCaching: [
          {
            urlPattern: ({ request, url }) => request.mode === 'navigate' && !url.pathname.startsWith('/admin'),
            handler: 'NetworkFirst',
            options: { cacheName: 'pages', expiration: { maxEntries: 30 } },
          },
          {
            urlPattern: ({ request }) => request.destination === 'image',
            handler: 'CacheFirst',
            options: {
              cacheName: 'images',
              expiration: { maxEntries: 80, maxAgeSeconds: 60 * 60 * 24 * 30 },
            },
          },
        ],
      },
    }),
  ],
}))
