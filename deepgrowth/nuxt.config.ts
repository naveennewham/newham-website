// https://nuxt.com/docs/api/configuration/nuxt-config
// DeepGrowth: same foundation as ../ccorex — see ../DESIGN_SYSTEM.md.
import { execSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { subsetIcons, usedIcons } from './scripts/icons.mjs'

// Last commit date (YYYY-MM-DD) of each file under pages/, for sitemap <lastmod>. Empty when git
// history is unavailable; the sitemap then falls back to the build date.
function pageDates(): Record<string, string> {
  const dates: Record<string, string> = {}
  try {
    const log = execSync('git log --format=%cs --name-only -- pages', { cwd: fileURLToPath(new URL('.', import.meta.url)), encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })
    let date = ''
    for (const line of log.split('\n')) {
      if (/^\d{4}-\d{2}-\d{2}$/.test(line)) date = line
      else if (line.includes('pages/')) dates[line.slice(line.indexOf('pages/'))] ??= date
    }
  } catch {}
  return dates
}
// The site's address. deepgrowth.newhamtech.com for now; to move to its own domain later,
// change it here (or set SITE_URL in the build shell) and in ../newham-website/data/deepgrowth.ts.
const SITE_URL = (process.env.SITE_URL || 'https://deepgrowth.newhamtech.com').replace(/\/$/, '')
const FONTS = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Inter+Tight:wght@500;600;700;800&display=swap'
export default defineNuxtConfig({
  modules: ['@nuxtjs/tailwindcss'],
  app: {
    head: {
      htmlAttrs: { lang: 'en-SG' },
      script: [
        // Consent Mode v2: everything denied until the visitor chooses (see composables/useConsent).
        { innerHTML: "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('consent','default',{ad_storage:'denied',analytics_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',wait_for_update:500});", tagPosition: 'head' },
        // Dark is the default, as on ccorex.com; ?theme=light|dark or the toggle changes it.
        { innerHTML: "(function(){var d=document.documentElement;try{var q=new URLSearchParams(location.search).get('theme');if(q==='light'||q==='dark')localStorage.setItem('theme',q);var t=q||localStorage.getItem('theme');if(t!=='light')d.classList.add('dark')}catch(e){d.classList.add('dark')}})()", tagPosition: 'head' },
        // Web fonts as a non-blocking stylesheet (text shows in the size-matched fallback meanwhile).
        { innerHTML: `['${FONTS}'].forEach(function(h){var l=document.createElement('link');l.rel='stylesheet';l.crossOrigin='anonymous';l.href=h;document.head.appendChild(l)})`, tagPosition: 'head' }],
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#062a33' },
        { property: 'og:site_name', content: 'DeepGrowth' },
        { property: 'og:type', content: 'website' },
        { property: 'og:image', content: `${SITE_URL}/images/og-deepgrowth.jpg` },
        { name: 'twitter:card', content: 'summary_large_image' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32.png' },
        { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/icon-192.png' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'preload', as: 'style', href: FONTS, crossorigin: 'anonymous' }
      ]
    }
  },
  css: ['~/assets/css/main.css', '~/assets/css/theme.css', '~/assets/css/icons.css'],
  runtimeConfig: {
    // Server only: page file -> last change date, read by the sitemap.
    pageDates: pageDates(),
    // Netlify Forms endpoint for enquiry copies + email, set only in Netlify builds (this deploy's URL).
    netlifyFormsUrl: process.env.NETLIFY ? `${(process.env.CONTEXT === 'production' ? process.env.URL : process.env.DEPLOY_PRIME_URL) ?? ''}/` : '',
    public: {
      // Day this build was made; the sitemap uses it as lastmod.
      buildDate: new Date().toISOString().slice(0, 10),
      siteUrl: SITE_URL,
      newhamUrl: process.env.NEWHAM_BASE_URL || 'https://newhamtech.com',
      ccorexUrl: 'https://ccorex.com',
      // Google tags load only after consent, and only when these are set
      // (NUXT_PUBLIC_GA_ID = G-…, NUXT_PUBLIC_ADS_ID = AW-…, NUXT_PUBLIC_ADS_LEAD_LABEL).
      // None is set yet: create the GA4 property and Clarity project for the site first.
      gaId: '',
      apolloAppId: '',
      adsId: '',
      adsLeadLabel: '',
      clarityId: ''
    },
    // Server only (host env): NUXT_MARKAITING_URL, NUXT_MARKAITING_LEAD_SECRET,
    // NUXT_MARKAITING_WORKSPACE, NUXT_LEGACY_LEAD_WEBHOOK. Until one is set, /api/lead answers 503.
    markaitingUrl: '',
    markaitingLeadSecret: '',
    markaitingWorkspace: 'deepgrowth',
    legacyLeadWebhook: ''
  },
  nitro: {
    // Every page is static HTML served from the CDN. Pages are found by following links from the
    // home page, sitemap and robots.txt. about.html rather than about/index.html: Netlify would 301.
    prerender: { crawlLinks: true, autoSubfolderIndex: false, routes: ['/', '/sitemap.xml', '/robots.txt'] }
  },
  // Few files for crawlers: page data inline in the HTML, styles inlined, small chunks merged.
  experimental: { payloadExtraction: false },
  hooks: {
    // Icons come from a Font Awesome subset; a class it was not made from would render blank.
    'build:before'() {
      const missing = [...usedIcons()].filter((c) => !subsetIcons().has(c))
      if (missing.length) throw new Error(`Icons missing from assets/css/icons.css: ${missing.join(' ')}. Run npm run icons.`)
    },
    'vite:extendConfig'(config, { isClient }) {
      if (!isClient) return
      config.build ??= {}
      config.build.cssCodeSplit = false
      type AssetNames = string | ((a: { names?: string[]; name?: string }) => string)
      const output = ((config.build.rollupOptions ??= {}).output ??= {}) as { experimentalMinChunkSize?: number; assetFileNames?: AssetNames }
      output.experimentalMinChunkSize = 60_000
      // The one stylesheet gets a fixed name so plugins/site-css.client.ts can load it.
      const named = output.assetFileNames
      output.assetFileNames = (a) => (a.names?.[0] ?? a.name ?? '').endsWith('.css') ? '_nuxt/site.css' : typeof named === 'function' ? named(a) : named ?? '_nuxt/[name].[hash].[ext]'
    }
  },
  tailwindcss: {
    // main.css holds the @tailwind layers; without this the module adds a second full copy.
    cssPath: '~/assets/css/main.css',
    exposeConfig: false
  },
  postcss: { plugins: { tailwindcss: {}, autoprefixer: {} } }
})
