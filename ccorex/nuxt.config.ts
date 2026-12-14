// https://nuxt.com/docs/api/configuration/nuxt-config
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
export default defineNuxtConfig({
  modules: ['@nuxtjs/tailwindcss'],
  app: {
    head: {
      htmlAttrs: { lang: 'en-SG' },
      script: [
        // Consent Mode v2: everything denied until the visitor chooses (see composables/useConsent).
        { innerHTML: "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('consent','default',{ad_storage:'denied',analytics_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',wait_for_update:500});", tagPosition: 'head' },
        { innerHTML: "(function(){var d=document.documentElement;try{var q=new URLSearchParams(location.search).get('theme');if(q==='light'||q==='dark')localStorage.setItem('theme',q);var t=q||localStorage.getItem('theme');if(t!=='light')d.classList.add('dark')}catch(e){d.classList.add('dark')}})()", tagPosition: 'head' },
        // Web fonts as a non-blocking stylesheet: a script-inserted link does not hold up the first
        // paint (text shows in the size-matched fallback from main.css meanwhile).
        { innerHTML: "['https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Inter+Tight:wght@500;600;700;800&display=swap'].forEach(function(h){var l=document.createElement('link');l.rel='stylesheet';l.crossOrigin='anonymous';l.href=h;document.head.appendChild(l)})", tagPosition: 'head' }],
      titleTemplate: (title?: string) => (title ? `${title} | CCorex` : 'CCorex — AI-powered construction management platform'),
      meta: [
        // Google Search Console ownership (URL-prefix property, verified by Markaiting's reader account).
        { name: 'google-site-verification', content: 'f1yycXP3G0bTobOMlBs954eHMyqk2-pV0M-M4lETdiY' },
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#062a33' },
        { property: 'og:site_name', content: 'CCorex' },
        { property: 'og:type', content: 'website' },
        { property: 'og:image', content: 'https://ccorex.com/images/og-ccorex.jpg' },
        { name: 'twitter:card', content: 'summary_large_image' }
      ],
      link: [
        // Square brand mark (not the wide wordmark) so it stays legible in tabs and search results.
        { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32.png' },
        { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/icon-192.png' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        // Fetched early, applied without blocking the first paint (see the script above).
        { rel: 'preload', as: 'style', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Inter+Tight:wght@500;600;700;800&display=swap', crossorigin: 'anonymous' }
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
      // Day this build was made; the sitemap uses it as lastmod for fixed pages.
      buildDate: new Date().toISOString().slice(0, 10),
      siteUrl: 'https://ccorex.com',
      // CCorex portal sign-in (Functional Design Document §3).
      appLoginUrl: process.env.NUXT_PUBLIC_APP_LOGIN_URL || 'https://dash.ccorex.com',
      newhamUrl: 'https://newhamtech.com',
      // Google tags load only after consent, and only when these are set
      // (NUXT_PUBLIC_GA_ID = G-…, NUXT_PUBLIC_ADS_ID = AW-…, NUXT_PUBLIC_ADS_LEAD_LABEL).
      // GA4 property in the newhamtech2026@gmail.com Analytics account; loads only after analytics consent.
      gaId: 'G-WNCRB2F8CX',
      apolloAppId: '6ae18aa9418aff00208d8586',
      adsId: '',
      adsLeadLabel: '',
      // Microsoft Clarity project id (heatmaps, session recordings). Empty = Clarity never loads.
      // Public, like gaId. NUXT_PUBLIC_CLARITY_ID at build time overrides it (pages are prerendered).
      // Loads only after analytics consent and never on internal browsers (plugins/clarity.client.ts).
      clarityId: 'z7f7l9mm9g'
    },
    // Server only (Vercel env): NUXT_MARKAITING_URL, NUXT_MARKAITING_LEAD_SECRET,
    // NUXT_MARKAITING_WORKSPACE, NUXT_LEGACY_LEAD_WEBHOOK.
    markaitingUrl: '',
    markaitingLeadSecret: '',
    markaitingWorkspace: 'ccorex',
    legacyLeadWebhook: ''
  },
  // Guides (content/guides/*.md) are readable on the server for the sitemap.
  nitro: {
    serverAssets: [{ baseName: 'guides', dir: fileURLToPath(new URL('./content/guides', import.meta.url)) }, { baseName: 'guidesIndia', dir: fileURLToPath(new URL('./content/guides-india', import.meta.url)) }],
    // Every page is static HTML served from the CDN (fast for crawlers, no cold starts).
    // Pages are found by following links from the home page, sitemap and robots.txt.
    // Skipped: /studio is dev-only (404 in production); redirect URLs must stay 301s, and
    // Netlify serves a static file in place of a redirect.
    // about.html rather than about/index.html: Netlify would 301 /about to /about/.
    prerender: { crawlLinks: true, autoSubfolderIndex: false, routes: ['/', '/in', '/sitemap.xml', '/robots.txt'], ignore: ['/studio', '/apps', '/products/deepplanai'] }
  },
  // Search engines render pages with a cap on how many files they will fetch; a page that needs
  // ~30 files can lose one and fall back to the error page. So the browser build ships few files:
  // page data inline in the HTML, styles inlined, and small code chunks merged.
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
      // Rollup merges chunks under this size into their importers, keeping execution order safe.
      type AssetNames = string | ((a: { names?: string[]; name?: string }) => string)
      const output = ((config.build.rollupOptions ??= {}).output ??= {}) as { experimentalMinChunkSize?: number; assetFileNames?: AssetNames }
      output.experimentalMinChunkSize = 60_000
      // The one stylesheet gets a fixed name so plugins/site-css.client.ts can load it.
      const named = output.assetFileNames
      output.assetFileNames = (a) => (a.names?.[0] ?? a.name ?? '').endsWith('.css') ? '_nuxt/site.css' : typeof named === 'function' ? named(a) : named ?? '_nuxt/[name].[hash].[ext]'
    }
  },
  routeRules: {
    // Old duplicate URLs — one canonical page per app.
    '/apps': { redirect: { to: '/products', statusCode: 301 } },
    '/apps/deepcost': { redirect: { to: '/products/deepcost', statusCode: 301 } },
    '/apps/deeptrack': { redirect: { to: '/products/deeptrack', statusCode: 301 } },
    '/apps/deephr': { redirect: { to: '/products/deephr', statusCode: 301 } },
    '/apps/deepplan-ai': { redirect: { to: '/products/deepplan-ai', statusCode: 301 } },
    '/products/deepplanai': { redirect: { to: '/products/deepplan-ai', statusCode: 301 } },
    // Google found /estimating via old breadcrumbs; the trade estimating pages belong to DeepCost.
    '/estimating': { redirect: { to: '/products/deepcost', statusCode: 301 } },
    // Same for /compare (old breadcrumb link; there is no comparison index page).
    '/compare': { redirect: { to: '/products/deepcost', statusCode: 301 } }
  },
  tailwindcss: {
    // main.css holds the @tailwind layers; without this the module adds a second full copy.
    cssPath: '~/assets/css/main.css',
    exposeConfig: false
  },
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {}
    }
  }
})
