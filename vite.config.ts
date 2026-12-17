import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// The app calls the ThingsBoard REST API with relative paths (/api/...). In production
// the PWA is served same-origin as nonthaburi.info, so those resolve directly with no
// CORS. In dev, the proxy forwards /api and the ThingsBoard UI (for the embedded
// dashboards) to nonthaburi.info so dev stays same-origin.
// Served behind the Kong gateway at nonthaburi.info/pwa_app (its own service on :7081).
// Everything (assets, router, SW scope) lives under this base. The API stays a root-
// relative /api/... so it hits the existing ThingsBoard route on the same origin.
const BASE = '/pwa_app/'

export default defineConfig({
  base: BASE,
  plugins: [
    react(),
    VitePWA({
      // injectManifest: our own src/sw.ts (Workbox precache + Web Push handlers).
      strategies: 'injectManifest',
      srcDir: 'src',
      filename: 'sw.ts',
      // 'prompt', not 'autoUpdate': a new worker waits until the user taps the update
      // toast, so a refresh never interrupts someone mid-task. src/pwa/useUpdatePrompt.ts
      // does the registering, hence injectRegister: false (no generated registerSW.js).
      registerType: 'prompt',
      injectRegister: false,
      includeAssets: ['pwa-icon.svg', 'maskable-icon.svg'],
      injectManifest: {
        // Plus the Sarabun Thai + Latin font files, so text keeps its font offline. The
        // latin-ext/vietnamese subsets are left out: the app never shows those characters.
        globPatterns: ['**/*.{js,css,html,svg}', 'assets/sarabun-{thai,latin}-*.woff2'],
      },
      manifest: {
        name: 'Nonthaburi IoT',
        short_name: 'Nonthaburi',
        description: 'แดชบอร์ด IoT / ThingsBoard',
        lang: 'th',
        theme_color: '#0b0f14',
        background_color: '#0b0f14',
        display: 'standalone',
        orientation: 'portrait',
        id: BASE,
        scope: BASE,
        start_url: BASE,
        icons: [
          { src: 'pwa-icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
          { src: 'maskable-icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'maskable' },
        ],
      },
      devOptions: {
        // Enable the service worker in dev so W3/W4 are testable on localhost.
        enabled: true,
        type: 'module', // dev SW is TS/ESM (injectManifest)
      },
    }),
  ],
  server: {
    proxy: {
      // Everything outside the app's base goes to ThingsBoard, as Kong does in production:
      // /api (REST + the /api/ws telemetry websocket) and the ThingsBoard web UI that the
      // Dashboard tab embeds at /dashboard/<id>, along with its root-level JS/CSS/assets.
      // A bare "/" is left to Vite so it still redirects to the app.
      '^/(?!pwa_app(?:/|$)).+': {
        target: 'https://nonthaburi.info',
        changeOrigin: true,
        secure: true,
        ws: true,
      },
    },
  },
})