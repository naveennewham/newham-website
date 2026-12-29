// The three parts of DeepGrowth. One page per service at /services/<slug>; the home page,
// navbar, footer and sitemap all read this list.
export interface Service {
  slug: string
  name: string
  stage: string // Build / Reach / Convert
  icon: string // Font Awesome class
  ai?: boolean
  summary: string
  lead: string // hero paragraph on the service page
  points: string[] // three short facts for cards
  includes: { icon: string; title: string; text: string }[]
  steps: { title: string; text: string }[]
  faqs: { q: string; a: string }[]
  seo: { title: string; description: string }
}

export const services: Service[] = [
  {
    slug: 'website-development', name: 'Website development', stage: 'Build', icon: 'fa-solid fa-laptop-code',
    summary: 'A fast website that search engines can read and visitors can act on, designed, built and looked after by our team.',
    lead: 'We design and build your website, set it up to be found, and keep it updated. It is built the same way as our own sites: static pages served from a CDN, so they load quickly and stay up.',
    points: ['Designed around your enquiries', 'Fast, mobile-first pages', 'Updates and care included'],
    includes: [
      { icon: 'fa-solid fa-pen-ruler', title: 'Design to your brand', text: 'Page layouts, colours and type built on your brand, with a clear next step on every page.' },
      { icon: 'fa-solid fa-mobile-screen', title: 'Mobile first', text: 'Pages are designed for the phone first, then scaled up to tablet and desktop.' },
      { icon: 'fa-solid fa-gauge-high', title: 'Built for speed', text: 'Static pages, compressed images and few scripts, so pages load fast on a slow connection.' },
      { icon: 'fa-solid fa-magnifying-glass', title: 'Search-ready structure', text: 'Titles, descriptions, headings, a sitemap and structured data on every page from day one.' },
      { icon: 'fa-solid fa-envelope-open-text', title: 'Enquiry forms', text: 'Short forms with consent, spam protection and delivery to the inbox or CRM you already use.' },
      { icon: 'fa-solid fa-screwdriver-wrench', title: 'Care and updates', text: 'Content changes, new pages and technical upkeep handled by the team that built the site.' }
    ],
    steps: [
      { title: 'Brief', text: 'What you sell, who buys it and what an enquiry is worth.' },
      { title: 'Structure', text: 'Page list, copy outline and the search terms each page targets.' },
      { title: 'Design and build', text: 'You review working pages, not static pictures.' },
      { title: 'Launch and care', text: 'Go live, connect search tools, then keep it current.' }
    ],
    faqs: [
      { q: 'Can you rebuild my existing website?', a: 'Yes. We review what you have, keep the pages that already bring visitors, and redirect old addresses so you do not lose search traffic.' },
      { q: 'Who writes the content?', a: 'We draft it from a brief with you, using AI to speed up research and first drafts. A person on our team edits every page, and you approve it before launch.' },
      { q: 'Will the website rank on Google?', a: 'We build every page so search engines can read it: clear titles and headings, fast loading, a sitemap and structured data. Rankings also depend on your market and competition, so nobody can promise a position.' },
      { q: 'Who updates the site after launch?', a: 'We do. Send the change and our team makes it. You can also ask us to add new pages as your services change.' }
    ],
    seo: { title: 'Website development services: fast, search-ready sites', description: 'Website design and development for businesses in Singapore and India: fast, mobile-first, search-ready pages with enquiry forms, built and maintained by Newham.' }
  },
  {
    slug: 'ai-marketing', name: 'AI marketing', stage: 'Reach', icon: 'fa-solid fa-bullhorn', ai: true,
    summary: 'Search, content, ads and email planned and produced with AI, reviewed by people, and aimed at the buyers you want.',
    lead: 'We use AI to research, draft and analyse faster, and people to decide what goes out. The work covers the places buyers look: search engines, AI answers, social feeds and their inbox.',
    points: ['Search and AI answers', 'Content, ads and email', 'A person reviews everything'],
    includes: [
      { icon: 'fa-solid fa-magnifying-glass-chart', title: 'Search (SEO)', text: 'Keyword research, on-page fixes and new pages for the terms your buyers search.' },
      { icon: 'fa-solid fa-wand-magic-sparkles', title: 'AI search visibility', text: 'Content and structure that help AI assistants find, understand and cite your business.' },
      { icon: 'fa-solid fa-file-lines', title: 'Content', text: 'Guides, service pages and posts drafted with AI and edited by a person who knows your field.' },
      { icon: 'fa-solid fa-rectangle-ad', title: 'Paid ads', text: 'Search and social campaigns with landing pages built to match each ad.' },
      { icon: 'fa-solid fa-share-nodes', title: 'Social posts', text: 'A posting plan and ready-to-publish posts for the channels your buyers use.' },
      { icon: 'fa-solid fa-paper-plane', title: 'Email outreach', text: 'Outreach and nurture sequences sent to the right list, with replies routed to you.' }
    ],
    steps: [
      { title: 'Audit', text: 'Where you appear today in search, AI answers and ads.' },
      { title: 'Plan', text: 'Channels, topics and a calendar for the next quarter.' },
      { title: 'Produce', text: 'AI drafts, a person edits, you approve.' },
      { title: 'Measure', text: 'What brought enquiries, and what to change next.' }
    ],
    faqs: [
      { q: 'How is AI used in the marketing work?', a: 'For research, first drafts, variations and analysis. A person on our team reviews and edits everything before it is published or sent, and you approve the plan.' },
      { q: 'What is AI search visibility?', a: 'More buyers now ask AI assistants for recommendations instead of searching. AI search visibility is the work of making your pages easy for those assistants to find, understand and cite.' },
      { q: 'Is SEO included?', a: 'Yes. Search is part of AI marketing: keyword research, on-page fixes, new pages and guides, and the technical basics that let search engines and AI assistants read the site.' },
      { q: 'Which channels do you run?', a: 'Search, content, paid ads on search and social platforms, social posts and email. We choose the mix with you after the audit, based on where your buyers are.' }
    ],
    seo: { title: 'AI marketing services: SEO, AI search, content and ads', description: 'AI marketing for businesses in Singapore and India: SEO, AI search visibility, content, paid ads, social and email, produced with AI and reviewed by people.' }
  },
  {
    slug: 'lead-generation', name: 'Lead generation', stage: 'Convert', icon: 'fa-solid fa-filter-circle-dollar',
    summary: 'Landing pages, forms and tracking that turn visitors into enquiries, with every lead traced back to its source.',
    lead: 'Traffic only matters if it turns into enquiries. We build the pages and forms that capture leads, record where each one came from, and send you a list you can act on.',
    points: ['Landing pages and forms', 'Every lead traced to its source', 'A monthly report in plain words'],
    includes: [
      { icon: 'fa-solid fa-window-maximize', title: 'Landing pages', text: 'One focused page per campaign or service, written to answer the buyer and ask for the enquiry.' },
      { icon: 'fa-solid fa-list-check', title: 'Enquiry capture', text: 'Forms, call and WhatsApp links placed where visitors decide, with consent recorded.' },
      { icon: 'fa-solid fa-route', title: 'Source tracking', text: 'Each enquiry carries the search, ad or post that brought it, where the visitor has consented.' },
      { icon: 'fa-solid fa-address-book', title: 'Lead list', text: 'Enquiries collected in one list with company, contact and the pages they viewed.' },
      { icon: 'fa-solid fa-reply', title: 'Follow-up sequences', text: 'Email follow-ups for people who enquired or downloaded something, so leads do not go cold.' },
      { icon: 'fa-solid fa-chart-column', title: 'Monthly report', text: 'Enquiries by source and by page, with the changes we recommend for the next month.' }
    ],
    steps: [
      { title: 'Define a lead', text: 'Agree what counts as a good enquiry for your business.' },
      { title: 'Build capture', text: 'Landing pages, forms and tracking go live.' },
      { title: 'Send traffic', text: 'Search, ads and outreach point at those pages.' },
      { title: 'Review', text: 'Monthly: which sources and pages produced leads.' }
    ],
    faqs: [
      { q: 'How do you know where a lead came from?', a: 'When a visitor accepts marketing cookies, the site remembers the campaign, ad or search that brought them and attaches it to their enquiry. Without consent, we record only the enquiry itself.' },
      { q: 'What counts as a lead?', a: 'We agree that with you at the start: usually an enquiry from the kind of customer you want, for a service you offer, in an area you serve.' },
      { q: 'Where do the leads go?', a: 'To the inbox or CRM you already use. If you do not have one, we set up a lead list for you.' },
      { q: 'Do you guarantee a number of leads?', a: 'No. Results depend on your market, offer and budget. We agree what a good lead is, report every month what each channel produced, and adjust.' }
    ],
    seo: { title: 'Lead generation services: landing pages and tracking', description: 'Lead generation for businesses in Singapore and India: landing pages, enquiry forms, source tracking, lead lists and follow-up, with a monthly report.' }
  }
]

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug)
