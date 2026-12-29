// DeepGrowth as presented on newhamtech.com. Detail lives on deepgrowthtech.com —
// every service links out to https://deepgrowthtech.com/services/<slug>.
export const DEEPGROWTH_URL = 'https://deepgrowthtech.com'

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
