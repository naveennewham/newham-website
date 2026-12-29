// DeepGrowth as presented on newhamtech.com. Detail lives on the DeepGrowth site —
// every service links out to <DEEPGROWTH_URL>/services/<slug>. Subdomain for now; change
// this one line when DeepGrowth moves to its own domain.
export const DEEPGROWTH_URL = 'https://deepgrowth.newhamtech.com'
export const DEEPGROWTH_HOST = new URL(DEEPGROWTH_URL).hostname

export interface DeepGrowthService {
  slug: string
  name: string
  stage: string
  summary: string
  icon: string // Font Awesome class
  ai?: boolean
}

export const deepgrowthServices: DeepGrowthService[] = [
  { slug: 'website-development', name: 'Website development', stage: 'Build', icon: 'fa-solid fa-laptop-code', summary: 'A fast website that search engines can read and visitors can act on, built and looked after by our team.' },
  { slug: 'ai-marketing', name: 'AI marketing', stage: 'Reach', icon: 'fa-solid fa-bullhorn', ai: true, summary: 'Search, content, ads and email planned and produced with AI, and reviewed by people.' },
  { slug: 'lead-generation', name: 'Lead generation', stage: 'Convert', icon: 'fa-solid fa-filter-circle-dollar', summary: 'Landing pages, forms and tracking that turn visitors into enquiries, each traced to its source.' }
]

export const deepgrowthServiceUrl = (slug: string) => `${DEEPGROWTH_URL}/services/${slug}`
