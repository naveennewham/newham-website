// Search-led India solution pages at /in/solutions/<slug>. Listed in the India footer, on each
// solution page, in the sitemap and in public/llms.txt.
export interface IndiaSolution { slug: string; name: string; icon: string; app: 'deeppms' | 'deephr' }
export const indiaSolutions: IndiaSolution[] = [
  { slug: 'ra-bill-software', name: 'RA bill software', icon: 'fa-solid fa-file-invoice', app: 'deeppms' },
  { slug: 'construction-cost-control-software', name: 'Construction cost control software', icon: 'fa-solid fa-scale-balanced', app: 'deeppms' },
  { slug: 'construction-payroll-software', name: 'Construction payroll software', icon: 'fa-solid fa-helmet-safety', app: 'deephr' }
]
export const indiaSolutionPath = (s: IndiaSolution) => `/in/solutions/${s.slug}`
