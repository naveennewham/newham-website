// sitemap.xml: every indexable page. <lastmod> is the last change to the page file, else the build date.
import { services } from '../../data/services'
import { industries } from '../../data/industries'
import { guides } from '../../data/guides'
import { locations } from '../../data/locations'

const STATIC = ['/', '/how-it-works', '/industries', '/guides', '/about', '/contact', '/privacy', ...locations.map((l) => `/${l.slug}`)]

function pageLastmod(route: string, dates: Record<string, string>, built?: string) {
  const base = route === '/' ? 'pages/index' : `pages${route}`
  const parent = base.slice(0, base.lastIndexOf('/'))
  const dynamic = Object.keys(dates).find((f) => f.startsWith(`${parent}/[`) && f.split('/').length === base.split('/').length)
  return dates[`${base}.vue`] ?? dates[`${base}/index.vue`] ?? (dynamic && dates[dynamic]) ?? built
}

export default defineEventHandler((event) => {
  const site = (useRuntimeConfig(event).public.siteUrl as string).replace(/\/$/, '')
  const built = useRuntimeConfig(event).public.buildDate as string | undefined
  const dates = (useRuntimeConfig(event).pageDates ?? {}) as Record<string, string>
  const urls = [...STATIC, ...services.map((s) => `/services/${s.slug}`), ...industries.map((i) => `/industries/${i.slug}`)].map((p) => ({ loc: `${site}${p}`, lastmod: pageLastmod(p, dates, built) }))
  // Guides carry their own dates.
  for (const g of guides) urls.push({ loc: `${site}/guides/${g.slug}`, lastmod: g.updated ?? g.date })
  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  setHeader(event, 'cache-control', 'public, max-age=3600')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`).join('\n')}\n</urlset>\n`
})
