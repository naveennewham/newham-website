// BreadcrumbList structured data for every page below the home page, so Google can show the
// page's place in the site (Home › Products › DeepCost) in results. Guide pages add their own.
const NAMES: Record<string, string> = {
  products: 'Products', deepcost: 'DeepCost', deeptrack: 'DeepTrack', deephr: 'DeepHR', 'deepplan-ai': 'DeepPlan AI', 'arivu-ai': 'ARIVU AI',
  'deep-drive': 'Deep Drive', 'pdf-editor': 'PDF Editor', platform: 'Platform', solutions: 'Solutions', industries: 'Industries',
  integrations: 'Integrations', pricing: 'Pricing', resources: 'Resources', faq: 'FAQ', about: 'About', contact: 'Book a demo', privacy: 'Privacy policy',
}

export default defineNuxtPlugin(() => {
  const route = useRoute()
  const site = (useRuntimeConfig().public.siteUrl as string).replace(/\/$/, '')
  useHead(() => {
    const parts = route.path.split('/').filter(Boolean)
    if (!parts.length || (parts[0] === 'resources' && parts.length > 1) || parts[0] === 'studio') return {}
    const items = [{ name: 'Home', path: '' }, ...parts.map((p, i) => ({ name: NAMES[p] ?? p.replace(/-/g, ' '), path: `/${parts.slice(0, i + 1).join('/')}` }))]
    // There is no /estimating page: the trade pages sit under DeepCost (Home › DeepCost › fire protection).
    if (parts[0] === 'estimating' && items[1]) items[1] = { name: 'DeepCost', path: '/products/deepcost' }
    // Likewise there is no /compare index page; the comparison sits under DeepCost.
    if (parts[0] === 'compare' && items[1]) items[1] = { name: 'DeepCost', path: '/products/deepcost' }
    return {
      script: [{
        key: 'breadcrumbs', type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org', '@type': 'BreadcrumbList',
          itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${site}${it.path || '/'}` })),
        }),
      }],
    }
  })
})
