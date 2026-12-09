// CCorex India (ccorex.com/in): the app line-up, company details and cross-country links.
// Every feature listed on the India pages was checked against the product code (Dec 2026);
// Features confirmed live by the owner go in the feature lists; only items the owner calls planned go in "coming next".

export interface IndiaApp {
  slug: string // icon key for UiAppIcon
  name: string
  category: string
  summary: string
  to: string // India page, or the shared product page
  shared?: boolean // same product in Singapore and India
  icon: string // Font Awesome class for the menu tile
  ai?: boolean
  points: string[] // three live features for the menu tile
}

export const indiaApps: IndiaApp[] = [
  { slug: 'deeppms', name: 'DeepPMS', category: 'Construction project management', to: '/in/products/deeppms',
    icon: 'fa-solid fa-helmet-safety', points: ['Client BOQ and zero cost', 'Work, labour and purchase orders', 'Bills certified against the order'],
    summary: 'BOQ-driven cost control: zero-cost budgets, work, labour and purchase orders, running bills and certification.' },
  { slug: 'deephr', name: 'DeepHR', category: 'HR & Indian payroll', to: '/in/products/deephr',
    icon: 'fa-solid fa-user', points: ['Face + GPS attendance', 'PF, ESI, PT, LWF and TDS', 'ECR, 24Q and Form 16 Part B'],
    summary: 'Face and GPS attendance, leave, and payroll with PF, ESI, PT, LWF and TDS, plus ECR and 24Q files.' },
  { slug: 'deepassist', name: 'DeepAssist', category: 'AI assistant', to: '/in/products/deepassist',
    icon: 'fa-regular fa-comment-dots', ai: true, points: ['Ask in plain language', 'HR data and documents', 'Charts, PDF and Excel'],
    summary: 'Ask questions about your own project and HR data in plain language, with charts and PDF / Excel exports.' },
  { slug: 'pdf-editor', name: 'PDF Editor', category: 'Drawing markup', to: '/products/pdf-editor', shared: true,
    icon: 'fa-solid fa-file-pen', points: ['Text, signatures and images', 'Split and merge', 'Export annotated PDFs'],
    summary: 'Mark up and sign PDFs: text, signatures, overlays, split and merge.' },
  { slug: 'deep-drive', name: 'Deep Drive', category: 'Document storage', to: '/products/deep-drive', shared: true,
    icon: 'fa-solid fa-folder-open', points: ['Folders and uploads', 'Inline viewing', 'Searchable by DeepAssist'],
    summary: 'Your organisation’s document store: folders, uploads and inline viewing.' }
]

export const indiaCompany = {
  name: 'Newham Technological Solutions Pvt Ltd',
  city: 'Chennai, Tamil Nadu',
  address: '3rd Floor, Plot no. 21, Perungudi, OMR, Chennai, Tamil Nadu 600096', // as published on newhamtech.com
  email: 'admin@newhamtech.com'
  // Phone and WhatsApp: added once the owner confirms them.
}

// DeepPMS customer the owner allowed us to name (Dec 2026: "using it for the last 6 months").
// Name and logo approved by the owner. `quote` stays empty until Pioneer approves the exact wording;
// the testimonial block on the DeepPMS page only renders when it is set. Never write one ourselves.
export const deeppmsCustomer: {
  name: string; short: string; since: string; logo: string
  quote?: { text: string; person: string; role: string }
} = { name: 'Ind Pioneer Engineering and Contracts Pvt Ltd', short: 'Ind Pioneer', since: 'June 2026', logo: '/images/customers/ind-pioneer-logo.png' }

// India page ↔ Singapore page, for hreflang. Pages without a twin only point at themselves.
export const twins: Record<string, string> = {
  '/in': '/',
  '/in/products/deephr': '/products/deephr'
}

/** hreflang links for a page, given either its India or its Singapore path. */
export function hreflangLinks(site: string, path: string) {
  const inPath = path.startsWith('/in') ? path : Object.keys(twins).find((k) => twins[k] === path)
  const sgPath = path.startsWith('/in') ? twins[path] : path
  const links: { rel: string; hreflang: string; href: string }[] = []
  if (sgPath) links.push({ rel: 'alternate', hreflang: 'en-SG', href: `${site}${sgPath === '/' ? '/' : sgPath}` })
  if (inPath) links.push({ rel: 'alternate', hreflang: 'en-IN', href: `${site}${inPath}` })
  if (sgPath && inPath) links.push({ rel: 'alternate', hreflang: 'x-default', href: `${site}${sgPath === '/' ? '/' : sgPath}` })
  return links.length > 1 ? links : []
}
