// BreadcrumbList structured data for every page below the home page, so search results can show
// the page's place in the site (Home › Services › AI marketing). Names come from the data files.
import { services } from '~/data/services'
import { industries } from '~/data/industries'
import { guides } from '~/data/guides'

const NAMES: Record<string, string> = {
  services: 'Services', industries: 'Industries', guides: 'Guides', 'how-it-works': 'How it works', about: 'About',
  contact: 'Book a discovery call', privacy: 'Privacy policy', singapore: 'Singapore', chennai: 'Chennai',
  ...Object.fromEntries(services.map((s) => [s.slug, s.name])),
  ...Object.fromEntries(industries.map((i) => [i.slug, i.name])),
  ...Object.fromEntries(guides.map((g) => [g.slug, g.title]))
}
// There is no /services index page: the services are listed on the home page.
const PATHS: Record<string, string> = { '/services': '/#package' }

export default defineNuxtPlugin(() => {
  const route = useRoute()
  const site = (useRuntimeConfig().public.siteUrl as string).replace(/\/$/, '')
  useHead(() => {
    const parts = route.path.split('/').filter(Boolean)
    if (!parts.length) return {}
    const items = [{ name: 'Home', path: '/' }, ...parts.map((p, i) => {
      const path = `/${parts.slice(0, i + 1).join('/')}`
      return { name: NAMES[p] ?? p.replace(/-/g, ' '), path: PATHS[path] ?? path }
    })]
    return {
      script: [{
        key: 'breadcrumbs', type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org', '@type': 'BreadcrumbList',
          itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${site}${it.path}` }))
        })
      }]
    }
  })
})
