// Free calculators for India at /in/tools/<slug>. Listed on /in/tools, the India footer and the sitemap.
export interface IndiaTool {
  slug: string; name: string; short: string; icon: string; app: 'deeppms' | 'deephr'
  group?: 'billing' | 'materials' | 'payroll'
  // Gated Excel offered beside the result (template_download lead, India workspace).
  download?: { file: string; title: string; cta: string }
}
const BILLING_XLSX = { file: '/downloads/ra-bill-retention-material-reconciliation-india.xlsx', title: 'Full billing workbook: RA bill, retention register and cement/steel reconciliation (Excel)', cta: 'Get the free workbook' }
const MATERIALS_XLSX = { file: '/downloads/construction-material-calculator-india.xlsx', title: 'Material quantity workbook: concrete, brickwork, plaster and steel (Excel)', cta: 'Get the free workbook' }
const SALARY_XLSX = { file: '/downloads/salary-slip-format-india.xlsx', title: 'Salary slip format with PF, ESI, PT and TDS, plus a salary register (Excel)', cta: 'Get the free template' }
const PAYROLL_XLSX = { file: '/downloads/overtime-leave-encashment-register-india.xlsx', title: 'Overtime and leave encashment register for a whole team (Excel)', cta: 'Get the free register' }

export const indiaTools: IndiaTool[] = [
  { slug: 'ra-bill-calculator', group: 'billing', download: BILLING_XLSX, name: 'RA bill calculator', app: 'deeppms', icon: 'fa-solid fa-file-invoice',
    short: 'Running account bill from BOQ quantities: previous, this bill and cumulative, GST, TDS, retention, advance recovery and net payable. Free Excel format.' },
  { slug: 'material-reconciliation-calculator', group: 'billing', download: BILLING_XLSX, name: 'Cement and steel reconciliation', app: 'deeppms', icon: 'fa-solid fa-cubes-stacked',
    short: 'Theoretical vs actual consumption of client-issued cement and steel, the permissible variation and the recovery at the penal rate.' },
  { slug: 'price-escalation-calculator', group: 'billing', download: BILLING_XLSX, name: 'Price escalation calculator', app: 'deeppms', icon: 'fa-solid fa-arrow-trend-up',
    short: 'Price variation for a quarter under a 10CC-type clause: materials, labour and fuel indices against the base month.' },
  { slug: 'msme-payment-calculator', group: 'billing', download: BILLING_XLSX, name: 'MSME 45-day payment calculator', app: 'deeppms', icon: 'fa-solid fa-hourglass-half',
    short: 'Due date for a supplier bill under the MSMED Act, interest at three times the bank rate, and whether the expense moves to next year for tax.' },
  { slug: 'construction-cost-calculator', name: 'House construction cost calculator', app: 'deeppms', icon: 'fa-solid fa-house', group: 'materials', download: MATERIALS_XLSX,
    short: 'Total cost from built-up area and your rate per sq ft, with cement, steel, sand, aggregate and bricks by thumb rule.' },
  { slug: 'concrete-calculator', name: 'Concrete calculator (cement, sand, aggregate)', app: 'deeppms', icon: 'fa-solid fa-cubes', group: 'materials', download: MATERIALS_XLSX,
    short: 'Cement bags, sand and aggregate for M10, M15, M20 and M25 nominal mixes from the concrete volume, in m³ and cft, with water.' },
  { slug: 'steel-weight-calculator', name: 'Steel weight calculator', app: 'deeppms', icon: 'fa-solid fa-weight-hanging', group: 'materials', download: MATERIALS_XLSX,
    short: 'TMT bar weight by diameter with D²/162: kg per metre, per 12 m bar and for your bar schedule, in kg and tonnes.' },
  { slug: 'brick-calculator', name: 'Brick calculator', app: 'deeppms', icon: 'fa-solid fa-border-all', group: 'materials', download: MATERIALS_XLSX,
    short: 'Number of bricks, mortar, cement bags and sand for a wall, for modular or conventional bricks and 1:4 or 1:6 mortar.' },
  { slug: 'plaster-calculator', name: 'Plaster calculator', app: 'deeppms', icon: 'fa-solid fa-paint-roller', group: 'materials', download: MATERIALS_XLSX,
    short: 'Cement bags and sand for 6, 12, 15 or 20 mm plaster in 1:3 to 1:6 mortar, from the wall or ceiling area.' },
  { slug: 'overtime-calculator', name: 'Overtime calculator', app: 'deephr', icon: 'fa-solid fa-clock', group: 'payroll', download: PAYROLL_XLSX,
    short: 'Overtime pay at twice the ordinary rate: hourly rate from Basic + DA ÷ 26 days ÷ 8 hours, and the pay for your overtime hours.' },
  { slug: 'leave-encashment-calculator', name: 'Leave encashment calculator', app: 'deephr', icon: 'fa-solid fa-umbrella-beach', group: 'payroll', download: PAYROLL_XLSX,
    short: 'Leave encashment from Basic + DA and leave days, and the tax-free part on retirement or resignation with the ₹25 lakh limit.' },
  { slug: 'salary-calculator', name: 'CTC to in-hand salary calculator', app: 'deephr', icon: 'fa-solid fa-wallet', group: 'payroll', download: SALARY_XLSX,
    short: 'Monthly take-home pay from CTC after PF, ESI, professional tax and income tax under the new regime.' },
  { slug: 'pf-esi-calculator', group: 'payroll', download: PAYROLL_XLSX, name: 'PF and ESI calculator', app: 'deephr', icon: 'fa-solid fa-piggy-bank',
    short: 'Employee and employer PF, EPS, EDLI, admin charges and ESI for a month, with the ₹25,000 EPF wage ceiling.' },
  { slug: 'gratuity-calculator', group: 'payroll', download: PAYROLL_XLSX, name: 'Gratuity calculator', app: 'deephr', icon: 'fa-solid fa-hand-holding-dollar',
    short: 'Gratuity under the Code on Social Security: 15/26 formula, the six-month rule, fixed-term staff after one year and the 50% wages rule.' },
  { slug: 'professional-tax-calculator', group: 'payroll', download: PAYROLL_XLSX, name: 'Professional tax calculator', app: 'deephr', icon: 'fa-solid fa-map-location-dot',
    short: 'Professional tax month by month for 14 states, including Tamil Nadu’s and Kerala’s half-yearly slabs.' }
]
export const indiaToolPath = (t: IndiaTool) => `/in/tools/${t.slug}`
