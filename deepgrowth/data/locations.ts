// Location pages (/singapore, /chennai). Facts here must stay true: addresses come from the
// Newham footer, the laws are the ones the consent banner is built for (composables/useConsent).
export interface Location {
  slug: string
  city: string
  country: string
  h1: string
  lead: string
  office: string[] // address lines
  facts: { icon: string; title: string; text: string }[]
  faqs: { q: string; a: string }[]
  seo: { title: string; description: string }
}

export const locations: Location[] = [
  {
    slug: 'singapore', city: 'Singapore', country: 'SG',
    h1: 'Website development, AI marketing and lead generation in Singapore',
    lead: 'DeepGrowth is run by Newham Solutions Pte. Ltd., a Singapore company. We build websites for Singapore businesses, bring local buyers to them and turn those visits into enquiries.',
    office: ['Newham Solutions Pte. Ltd. · UEN 202346654E', '101 Kitchener Road, #03-14', 'Jalan Besar Plaza, Singapore 208511'],
    facts: [
      { icon: 'fa-solid fa-building', title: 'A Singapore company', text: 'You contract with Newham Solutions Pte. Ltd., registered in Singapore, and deal with a team that works in your time zone.' },
      { icon: 'fa-solid fa-user-shield', title: 'Built for PDPA', text: 'Enquiry forms record consent, and analytics and marketing cookies stay off until the visitor accepts them.' },
      { icon: 'fa-solid fa-magnifying-glass-location', title: 'Local search', text: 'Pages written for how Singapore buyers search: by service, by area and by the standards and agencies that apply to your trade.' },
      { icon: 'fa-solid fa-wand-magic-sparkles', title: 'AI search visibility', text: 'Clear facts, structured data and open access for AI crawlers, so assistants can read your business correctly.' }
    ],
    faqs: [
      { q: 'Do you work with Singapore SMEs?', a: 'Yes. DeepGrowth is built for small and mid-sized businesses that want one team for the website, the marketing and the leads.' },
      { q: 'Is the website PDPA compliant?', a: 'We build consent into the site: forms ask for agreement before you contact someone, and analytics and marketing cookies run only after the visitor accepts them. You remain responsible for how your business uses personal data.' },
      { q: 'Can we meet in person?', a: 'Yes. Our Singapore office is at Jalan Besar Plaza, 101 Kitchener Road. Most discovery calls are held online.' }
    ],
    seo: { title: 'Website development and AI marketing in Singapore', description: 'DeepGrowth by Newham Solutions Pte. Ltd.: website development, AI marketing and lead generation for Singapore SMEs, with PDPA consent built in.' }
  },
  {
    slug: 'chennai', city: 'Chennai', country: 'IN',
    h1: 'Website development, AI marketing and lead generation in Chennai',
    lead: 'Newham’s delivery team works from Perungudi on OMR, Chennai. DeepGrowth builds websites for businesses in Chennai and across India, brings the right visitors to them and turns those visits into enquiries.',
    office: ['Newham', '3rd Floor, Plot no. 21, Perungudi, OMR', 'Chennai, Tamil Nadu 600096, India'],
    facts: [
      { icon: 'fa-solid fa-people-group', title: 'A team on OMR', text: 'Design, development and marketing are done by our own team in Perungudi, Chennai.' },
      { icon: 'fa-solid fa-user-shield', title: 'Consent first', text: 'Forms and tracking follow a consent-based approach suited to India’s DPDP Act: nothing optional runs until the visitor accepts it.' },
      { icon: 'fa-solid fa-mobile-screen', title: 'Phone first', text: 'Most visitors arrive on a phone, so pages are designed for the phone first and kept light for slower connections.' },
      { icon: 'fa-solid fa-phone', title: 'Call and WhatsApp links', text: 'Enquiry forms sit beside tap-to-call and WhatsApp links, placed where visitors decide.' }
    ],
    faqs: [
      { q: 'Do you work with businesses outside Chennai?', a: 'Yes. The team is in Chennai, and we work with businesses across India and in Singapore.' },
      { q: 'Can you rebuild an existing website?', a: 'Yes. We keep the pages that already bring visitors and redirect old addresses so search traffic is not lost.' },
      { q: 'How do we start?', a: 'With a 30-minute discovery call, held online. We then review your current website and marketing and send a scope.' }
    ],
    seo: { title: 'Website development and AI marketing in Chennai', description: 'DeepGrowth by Newham: website development, AI marketing and lead generation for businesses in Chennai and across India, from our team on OMR.' }
  }
]

export const locationBySlug = (slug: string) => locations.find((l) => l.slug === slug)
