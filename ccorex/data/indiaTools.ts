// Free calculators for India at /in/tools/<slug>. Listed on /in/tools, the India footer and the sitemap.
export interface IndiaTool { slug: string; name: string; short: string; icon: string; app: 'deeppms' | 'deephr' }

export const indiaTools: IndiaTool[] = [
  { slug: 'ra-bill-calculator', name: 'RA bill calculator', app: 'deeppms', icon: 'fa-solid fa-file-invoice',
    short: 'Running account bill from BOQ quantities: previous, this bill and cumulative, GST, TDS, retention, advance recovery and net payable. Free Excel format.' },
  { slug: 'pf-esi-calculator', name: 'PF and ESI calculator', app: 'deephr', icon: 'fa-solid fa-piggy-bank',
    short: 'Employee and employer PF, EPS, EDLI, admin charges and ESI for a month, with the ₹25,000 EPF wage ceiling.' },
  { slug: 'gratuity-calculator', name: 'Gratuity calculator', app: 'deephr', icon: 'fa-solid fa-hand-holding-dollar',
    short: 'Gratuity under the Code on Social Security: 15/26 formula, the six-month rule, fixed-term staff after one year and the 50% wages rule.' },
  { slug: 'professional-tax-calculator', name: 'Professional tax calculator', app: 'deephr', icon: 'fa-solid fa-map-location-dot',
    short: 'Professional tax month by month for 14 states, including Tamil Nadu’s and Kerala’s half-yearly slabs.' }
]
export const indiaToolPath = (t: IndiaTool) => `/in/tools/${t.slug}`
