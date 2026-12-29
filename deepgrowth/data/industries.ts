// Industry pages (/industries/<slug>). Each explains how buyers in that field search and what the
// website, marketing and lead capture need to do. No client names or results: see ../DESIGN_SYSTEM.md.
export interface Industry {
  slug: string
  name: string
  icon: string
  summary: string
  h1: string
  lead: string
  buyers: string[] // how buyers in this field look for a supplier
  plan: { icon: string; title: string; text: string }[] // what we do, by stage
  note?: string // a true statement about our own experience, if any
  faqs: { q: string; a: string }[]
  seo: { title: string; description: string }
}

export const industries: Industry[] = [
  {
    slug: 'construction-and-engineering', name: 'Construction and engineering', icon: 'fa-solid fa-helmet-safety',
    summary: 'Contractors, M&E firms and engineering consultants who win work through tenders, referrals and search.',
    h1: 'Websites and marketing for construction and engineering firms',
    lead: 'Buyers in construction search by trade, by standard and by location, then check your track record before they call. Your website has to answer all three.',
    buyers: ['They search by trade and scope: “sprinkler contractor”, “ACMV maintenance”, “BOQ estimation services”.', 'They look for the codes and authorities you work to.', 'They want proof of capability before an enquiry: scope, team and process.'],
    plan: [
      { icon: 'fa-solid fa-laptop-code', title: 'Build', text: 'One page per service and trade, written in the vocabulary of tenders and site work, with clear scope and deliverables.' },
      { icon: 'fa-solid fa-bullhorn', title: 'Reach', text: 'Guides and service pages for the searches estimators, project managers and procurement teams make.' },
      { icon: 'fa-solid fa-filter-circle-dollar', title: 'Convert', text: 'Enquiry forms that ask for the drawing set, scope and deadline, so the first reply can be useful.' }
    ],
    note: 'This is our home field. Newham builds CCorex, software for construction businesses, and we market it and our engineering services to contractors every day.',
    faqs: [
      { q: 'Do you understand construction terms?', a: 'Yes. Newham builds construction software and provides M&E engineering services, so our team writes about tenders, BOQs, claims and codes as part of its daily work.' },
      { q: 'Can the site show our project experience?', a: 'Yes. We build project and capability pages from the information you provide. We only publish projects and clients you have confirmed.' }
    ],
    seo: { title: 'Websites and marketing for construction firms', description: 'DeepGrowth builds websites and runs AI marketing and lead generation for contractors, M&E firms and engineering consultants, from a team that knows construction.' }
  },
  {
    slug: 'b2b-software-and-services', name: 'B2B software and services', icon: 'fa-solid fa-briefcase',
    summary: 'Software companies, consultancies and agencies with a considered sale and more than one decision-maker.',
    h1: 'Websites and marketing for B2B software and services',
    lead: 'B2B buyers research for weeks before they talk to anyone. They compare options, read guides and ask AI assistants. Your site has to be the clearest source on what you do.',
    buyers: ['They search for the problem before they search for a product.', 'They compare alternatives and look for pricing, integrations and security answers.', 'Several people visit before one of them books a call.'],
    plan: [
      { icon: 'fa-solid fa-laptop-code', title: 'Build', text: 'Product, solution and comparison pages that state plainly what the product does and who it is for.' },
      { icon: 'fa-solid fa-bullhorn', title: 'Reach', text: 'Guides for problem-led searches, outreach to named accounts, and pages structured so AI assistants quote you correctly.' },
      { icon: 'fa-solid fa-filter-circle-dollar', title: 'Convert', text: 'Demo and enquiry forms, gated downloads and follow-up sequences, with each lead traced to its source.' }
    ],
    note: 'We run this for our own product: ccorex.com is built and marketed by the same team.',
    faqs: [
      { q: 'Can you work with our CRM?', a: 'Enquiries can be delivered to the inbox or CRM you already use. We confirm the connection during the audit.' },
      { q: 'Do you write technical content?', a: 'Yes. We draft from your documentation and interviews with your team, using AI to speed up research and first drafts, and a person edits every page.' }
    ],
    seo: { title: 'Websites and marketing for B2B software and services', description: 'DeepGrowth builds websites and runs AI marketing and lead generation for B2B software companies and service firms with a considered sale.' }
  },
  {
    slug: 'local-service-businesses', name: 'Local service businesses', icon: 'fa-solid fa-store',
    summary: 'Studios, clinics, academies, trades and other businesses whose customers are nearby and often on a phone.',
    h1: 'Websites and marketing for local service businesses',
    lead: 'Local customers decide quickly and usually on a phone. They want to see what you offer, where you are and how to book, without hunting for it.',
    buyers: ['They search “near me” or by neighbourhood, and read your Google Business Profile first.', 'They check photos, services and opening hours before they message.', 'They prefer to call or WhatsApp over filling in a long form.'],
    plan: [
      { icon: 'fa-solid fa-laptop-code', title: 'Build', text: 'A fast phone-first site with services, location, hours and booking on the first screen.' },
      { icon: 'fa-solid fa-bullhorn', title: 'Reach', text: 'Local search set-up, a complete Google Business Profile, social posts and ads aimed at your area.' },
      { icon: 'fa-solid fa-filter-circle-dollar', title: 'Convert', text: 'Tap-to-call, WhatsApp and short booking forms, with enquiries collected in one list.' }
    ],
    faqs: [
      { q: 'Do I need a website if I already use Instagram?', a: 'Social profiles are rented space: reach changes without notice and search engines index little of it. A website is where search, maps and AI assistants read your services, location and hours.' },
      { q: 'Can you set up my Google Business Profile?', a: 'Yes. We help you claim and complete it, and keep its details consistent with the website.' }
    ],
    seo: { title: 'Websites and marketing for local service businesses', description: 'DeepGrowth builds phone-first websites and runs local search, social and lead generation for studios, clinics, academies and trades.' }
  }
]

export const industryBySlug = (slug: string) => industries.find((i) => i.slug === slug)
