<template>
  <IndiaSolutionPage
    slug="construction-payroll-software" app="deephr" app-name="DeepHR" category="Construction payroll"
    eyebrow="Construction payroll · India"
    seo-title="Construction Payroll Software India: Site Attendance, PF & ESI — DeepHR"
    seo-description="Payroll software for Indian construction companies: face and GPS attendance at each site, PF, ESI, professional tax, LWF and TDS on every pay run, ECR and ESIC files, and labour contractor bills held until PF and ESI challans are uploaded."
    h1="Construction payroll software for Indian contractors"
    lead="DeepHR takes attendance on the worker’s phone at each site with face and GPS, runs payroll with PF, ESI, professional tax, LWF and TDS, and produces the ECR, ESIC and 24Q files. With DeepPMS, a labour contractor’s bill can be held until that month’s PF and ESI challans are uploaded."
    :hero-points="['Face and GPS attendance per site', 'PF, ESI, PT for 14 states, LWF', 'Overtime at 2×', 'ECR, ESIC sheet, 24Q and Form 16', 'Payroll journal for Tally']"
    problem-title="Site payroll built from registers and WhatsApp photos"
    :problems="problems"
    flow-title="From site attendance to statutory filings"
    :flow="flow"
    feature-title="What HR and accounts get"
    :features="features"
    checklist-title="What to look for in construction payroll software"
    checklist-lead="The checks HR and accounts teams in construction ask about before moving site payroll off spreadsheets."
    :checklist="checklist"
    :guide-links="guides"
    :tool-slugs="['pf-esi-calculator', 'gratuity-calculator', 'professional-tax-calculator']"
    :faqs="faqs"
    cta-title="Run one month of site payroll in DeepHR"
    cta-lead="Bring last month’s attendance and salary sheet to a live demo. We will run the pay run with PF, ESI and PT and show the ECR and ESIC files."
  />
</template>

<script setup lang="ts">
definePageMeta({ layout: 'india' })
const problems = [
  { icon: 'fa-solid fa-book', title: 'Paper registers', text: 'Site attendance in a register or WhatsApp photos, typed in again at month end.' },
  { icon: 'fa-solid fa-user-secret', title: 'Proxy attendance', text: 'Cards and registers are easy to game, and hard to check for workers spread over sites.' },
  { icon: 'fa-solid fa-calculator', title: 'Deductions by hand', text: 'PF, ESI, PT for each state and TDS, worked out in a spreadsheet, with filings prepared in a hurry.' }
]
const flow = [
  { title: 'Site check-in', text: 'Face and GPS punch on the phone, or offline face punch.', icon: 'fa-solid fa-location-dot' },
  { title: 'Approved', text: 'Sessions reviewed before they count as present.', icon: 'fa-solid fa-user-check' },
  { title: 'Pay run', text: 'Overtime, loans and statutory deductions.', icon: 'fa-solid fa-calculator' },
  { title: 'Payslips', text: 'Indian payslips, salary register and bank files.', icon: 'fa-solid fa-file-invoice' },
  { title: 'Filings', text: 'ECR, ESIC sheet, PT, 24Q and Form 16.', icon: 'fa-solid fa-file-export' }
]
const features = [
  { icon: 'fa-solid fa-location-dot', title: 'Attendance at each site', text: 'Face and GPS punch on the worker’s phone, with a GPS radius and working hours per site; offline face punch where signal is poor.' },
  { icon: 'fa-solid fa-piggy-bank', title: 'PF and ESI', text: 'Employee and employer PF, EPS and EDLI at the EPFO wage ceiling; ESI at 0.75% and 3.25% up to the wage threshold, with the daily-wage exemption.' },
  { icon: 'fa-solid fa-map-location-dot', title: 'Professional tax and LWF', text: 'PT slabs for 14 states and Labour Welfare Fund for 16 states, switched on per employee where they apply.' },
  { icon: 'fa-solid fa-clock', title: 'Overtime at 2×', text: 'Overtime paid at twice the ordinary rate, worked out from basic and DA.' },
  { icon: 'fa-solid fa-file-export', title: 'Statutory files', text: 'The EPFO ECR file and ESIC sheet from each pay run; 24Q annexures, the FVU file and Form 16 Part A and Part B.' },
  { icon: 'fa-solid fa-user-shield', title: 'Labour contractor compliance', text: 'With DeepPMS, a labour contractor’s bill is held until that month’s PF and ESI challans and wage register are uploaded.' }
]
const checklist = [
  { need: 'Attendance that cannot be proxied', how: 'Face and GPS punch on the phone within each site’s GPS radius, with check-out approvals before a session counts.' },
  { need: 'PF and ESI correct by default', how: 'PF at the EPFO wage ceiling for the pay month with no EPS after 58; ESI with ESIC rounding and the daily-wage exemption.' },
  { need: 'State rules', how: 'Professional tax for 14 states and LWF for 16 states.' },
  { need: 'Labour Codes', how: 'The 50% wage definition applied to PF and gratuity wages; gratuity for fixed-term staff after one year.' },
  { need: 'Filings ready', how: 'ECR, ESIC sheet, PT, 24Q annexures, FVU and Form 16 Part B from the year’s payroll.' },
  { need: 'Contract labour as principal employer', how: 'With DeepPMS, labour bills held until PF and ESI challans and the wage register are uploaded.' },
  { need: 'Accounts hand-off', how: 'Bank salary files in your bank’s format and the payroll journal as Tally XML or CSV.' }
]
const guides = [
  { to: '/in/resources/principal-employer-contract-labour-compliance', title: 'PF and ESI rules for contract labour: principal employer' },
  { to: '/in/resources/pf-calculation-india', title: 'PF calculation in India' },
  { to: '/in/resources/gratuity-calculation-new-labour-code', title: 'Gratuity formula under the new Labour Code' },
  { to: '/in/resources/professional-tax-tamil-nadu', title: 'Professional tax in Tamil Nadu' }
]
const faqs = [
  { q: 'What is construction payroll software?', a: 'Payroll software that handles the way construction companies work: staff and workers spread across sites, attendance taken on site, overtime, and statutory deductions such as PF, ESI and professional tax, with the filings produced from each pay run.' },
  { q: 'How is attendance taken on site?', a: 'Workers check in on their own phone with face and GPS, inside the GPS radius set for each site. Offline face punch is available, and sessions can be reviewed before they count as present.' },
  { q: 'Which statutory deductions are covered?', a: 'PF (with EPS and EDLI), ESI, professional tax for 14 states, Labour Welfare Fund for 16 states, and TDS on salary under the old and new regimes.' },
  { q: 'Which files does DeepHR produce?', a: 'The EPFO ECR file, the ESIC contribution sheet, PT, 24Q Annexure I and II, the FVU file for TRACES, and Form 16 Part A and Part B, plus bank salary files and a payroll journal for Tally.' },
  { q: 'How does it help with contract labour?', a: 'As principal employer you can be liable for a labour contractor’s unpaid PF and ESI. With DeepPMS on the same sign-in, a labour contractor’s bill can be held until that month’s PF and ESI challans and wage register are uploaded.' },
  { q: 'Is overtime handled?', a: 'Yes. Overtime is paid at twice the ordinary rate, worked out from basic and DA.' },
  { q: 'How is DeepHR priced?', a: 'Pricing is shared on request, based on your employees. Book a demo or email admin@newhamtech.com.' }
]
</script>
