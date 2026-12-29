// Guides (/guides/<slug>). Evergreen, question-led articles. Keep them factual and free of
// invented statistics; each links to the service it supports.
export interface Guide {
  slug: string
  title: string
  seoTitle?: string // shorter <title>, when the headline runs past ~50 characters
  description: string
  date: string // YYYY-MM-DD, first published
  updated?: string
  minutes: number
  service: string // slug in data/services.ts
  intro: string
  takeaways: string[]
  sections: { h: string; p: string[]; list?: string[] }[]
  faqs: { q: string; a: string }[]
}

export const guides: Guide[] = [
  {
    slug: 'ai-search-visibility', date: '2026-12-29', minutes: 6, service: 'ai-marketing',
    title: 'AI search visibility: how to help AI assistants find and quote your business',
    seoTitle: 'AI search visibility: get found and quoted by AI',
    description: 'What AI search visibility is, how AI assistants read a website, and the six checks that decide whether they can find your business and get its facts right.',
    intro: 'More buyers now ask an AI assistant for a recommendation before they open a search engine. AI search visibility is the work of making sure those assistants can reach your site, read it and state your facts correctly.',
    takeaways: ['Nobody can make an AI assistant recommend a business. You can make your site easy to read and hard to misquote.', 'The biggest fixes are usually technical: crawler access and pages that work without JavaScript.', 'Clear, consistent facts on your site and your listings matter more than clever wording.'],
    sections: [
      { h: 'What AI search visibility means', p: ['AI assistants answer questions by reading web pages, business listings and other public sources, then summarising them. If they cannot read your site, or your facts are vague or contradict each other, you are left out or described wrongly.', 'The work is about readability and accuracy. It is not a way to influence what an assistant recommends, and anyone who promises that is selling something that does not exist.'] },
      { h: 'Six checks that matter', p: ['These are open standards and plain good practice. Work through them in this order.'], list: ['Crawler access: your robots.txt must not block AI crawlers. Blanket rules and security plugins often block them by accident.', 'Readable HTML: the main content should be in the page’s HTML. Content that appears only after JavaScript runs is invisible to many crawlers.', 'Structured data: schema.org markup for your organisation, services and FAQs states your facts in a form machines read directly.', 'Clear facts: what you do, where you work, how to contact you and when you are open, stated plainly and in one place.', 'An llms.txt file: a short plain-language summary of the business at the root of the site.', 'Listings: a complete Google Business Profile and accurate directory entries, consistent with the website.'] },
      { h: 'Write so you can be quoted', p: ['Assistants quote short, direct statements. Start each page with a one-paragraph answer to the question the page is about, then give the detail.', 'Use the questions your customers ask as headings, and answer each in two or three sentences. Keep names, prices and service areas the same everywhere they appear.'] },
      { h: 'How to check where you stand', p: ['Ask several assistants the questions a customer would ask, in a few phrasings, and note whether your business appears and which sources are cited. Results change from run to run, so treat one test as a snapshot and repeat it monthly to see the direction.'] },
      { h: 'What not to do', p: ['Hidden text, pages written for crawlers only, fake reviews and instructions addressed to AI systems all count as manipulation. They get sites penalised and damage the trust you are trying to build.'] }
    ],
    faqs: [
      { q: 'Is AI search visibility the same as SEO?', a: 'They overlap. Both need a fast, readable site with clear content. AI search visibility adds a focus on crawler access for AI systems, structured data, and facts that can be quoted accurately.' },
      { q: 'What is llms.txt?', a: 'A plain-text file at the root of a website that summarises what the business does and links to its main pages, written for AI systems to read. It is a proposed convention, not a guarantee of anything.' },
      { q: 'How long before changes show?', a: 'Search and AI systems update slowly. Expect weeks, not days, and check monthly.' }
    ]
  },
  {
    slug: 'website-lead-generation-checklist', date: '2026-12-29', minutes: 5, service: 'website-development',
    title: 'Website lead generation checklist: 12 things your site needs to produce enquiries',
    seoTitle: 'Website lead generation checklist: 12 essentials',
    description: 'A 12-point checklist for a website that turns visitors into enquiries: clarity, speed, proof, forms, tracking and follow-up.',
    intro: 'Most websites do not have a traffic problem first. They have a conversion problem: visitors arrive and leave without finding what to do next. This checklist covers what a site needs before you spend on marketing.',
    takeaways: ['Say what you do, for whom and where, in the first screen.', 'Give every page one clear next step.', 'Measure enquiries by source, or you cannot tell what is working.'],
    sections: [
      { h: 'Clarity', p: ['A visitor should understand the business within a few seconds.'], list: ['1. A headline that says what you do and for whom.', '2. One page per service, named the way buyers search for it.', '3. Your location and service area stated in text, not only on a map.'] },
      { h: 'Speed and access', p: ['Slow or awkward pages lose visitors before they read a word.'], list: ['4. Pages that load quickly on a phone and a slow connection.', '5. A layout designed for the phone first.', '6. Content in the page’s HTML, so search engines and AI crawlers can read it.'] },
      { h: 'Trust', p: ['Buyers look for reasons to believe you before they enquire.'], list: ['7. Real details: company name, registration, address, named contacts.', '8. Proof you can stand behind: your process, your scope, confirmed projects or clients.'] },
      { h: 'Capture', p: ['Make it easy to act at the moment of interest.'], list: ['9. One primary call to action, repeated on every page.', '10. Short forms, with phone and WhatsApp links for people who prefer them.'] },
      { h: 'Measure and follow up', p: ['The work is not finished when the form is sent.'], list: ['11. Consent-based tracking that records which search, ad or post brought each enquiry.', '12. A reply within one working day, and a follow-up sequence for people who are not ready yet.'] }
    ],
    faqs: [
      { q: 'How many form fields should I ask for?', a: 'As few as you need to give a useful first reply: usually name, contact, and what they need. Ask for the rest in the conversation.' },
      { q: 'Should I fix the website before running ads?', a: 'Yes. Ads send visitors to your pages. If the pages do not convert, you pay for traffic that leaves.' }
    ]
  },
  {
    slug: 'seo-or-google-ads-first', date: '2026-12-29', minutes: 5, service: 'ai-marketing',
    title: 'SEO or Google Ads first? How a small business should choose',
    seoTitle: 'SEO or Google Ads first? A small business guide',
    description: 'How SEO and Google Ads differ in cost, speed and durability, and a simple way for a small business to decide which to start with.',
    intro: 'SEO and Google Ads both put you in front of people who are searching. They differ in how fast they work, what they cost and how long the effect lasts. Most small businesses need both, in the right order.',
    takeaways: ['Ads buy visits now and stop when the budget stops.', 'SEO takes months and keeps working after the work is done.', 'Fix the website first: both channels send visitors to the same pages.'],
    sections: [
      { h: 'How they differ', p: ['With Google Ads you pay for each click and appear as soon as the campaign is approved. With SEO you earn positions by having pages that answer the search well; there is no charge per click, but it takes time and steady work.'], list: ['Speed: ads work in days; SEO usually takes months.', 'Cost: ads cost per click for as long as they run; SEO costs time and content up front.', 'Durability: ad traffic stops with the budget; good pages keep bringing visitors.', 'Learning: ads show quickly which searches lead to enquiries, which tells you what to write for SEO.'] },
      { h: 'Start with ads when', p: ['You need enquiries soon, you can afford to test, and your service has clear buying searches such as a service plus a location. Keep the first campaigns small and specific, and send each ad to a page written for it.'] },
      { h: 'Start with SEO when', p: ['Your buyers research before they buy, clicks in your field are expensive, or your budget is small and steady. Begin with one page per service and a handful of guides that answer real customer questions.'] },
      { h: 'A sensible order', p: ['First make sure the site loads fast, explains the offer and captures enquiries. Then run a small ad campaign to learn which searches convert. Use what you learn to decide which pages and guides to write, and let SEO take over more of the traffic as those pages rank.'] }
    ],
    faqs: [
      { q: 'Do Google Ads improve SEO rankings?', a: 'No. Paying for ads does not raise organic rankings. Ads can still help indirectly by showing which searches lead to enquiries.' },
      { q: 'How long does SEO take?', a: 'It depends on your market and your starting point. Expect months of steady work before a new site ranks for competitive searches. Nobody can promise a position or a date.' }
    ]
  },
  {
    slug: 'track-where-leads-come-from', date: '2026-12-29', minutes: 5, service: 'lead-generation',
    title: 'How to track where your leads come from',
    description: 'A plain guide to lead source tracking: UTM links, first-touch attribution, consent, and the one question to add to every enquiry form.',
    intro: 'If you cannot say which channel produced a lead, you cannot decide where to spend next month. Source tracking does not need expensive tools. It needs a few habits applied consistently.',
    takeaways: ['Tag every link you control with UTM parameters.', 'Store the first source with the enquiry, with the visitor’s consent.', 'Ask “How did you hear about us?” on the form as a cross-check.'],
    sections: [
      { h: 'Tag your links', p: ['UTM parameters are short labels added to a link, such as utm_source and utm_campaign. They tell you which post, email or ad a visitor clicked. Use the same naming every time, in lower case, and keep a simple list of the names you use.'] },
      { h: 'Keep the first touch', p: ['A visitor often arrives from an ad, leaves, and returns a week later by typing your name. If you record only the last visit, the ad gets no credit. Store the first source in a first-party cookie and attach it to the enquiry when the form is sent.'] },
      { h: 'Ask for consent', p: ['Attribution cookies are marketing cookies. Under laws such as Singapore’s PDPA and India’s DPDP Act, be clear about what you collect and get the visitor’s agreement first. Without consent, record the enquiry itself and nothing more.'] },
      { h: 'Ask the person too', p: ['Add one optional question to the form: “How did you hear about us?” People mention referrals, events and conversations that no tracking tool can see. Compare the answers with the tracked source.'] },
      { h: 'Review monthly', p: ['Once a month, list enquiries by source and by landing page, then mark which became real opportunities. Move budget toward the sources that produce good leads, not just many leads.'] }
    ],
    faqs: [
      { q: 'What is first-touch attribution?', a: 'Giving credit for a lead to the first channel that brought the visitor to your site, rather than the last one before they enquired.' },
      { q: 'Do I need a CRM for this?', a: 'No. A shared spreadsheet or inbox with a source column is enough to start. A CRM helps once volume grows.' }
    ]
  }
]

export const guideBySlug = (slug: string) => guides.find((g) => g.slug === slug)
