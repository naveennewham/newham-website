<template>
  <IndiaProductPage
    app="deephr" app-name="DeepHR" path="/in/products/deephr" category="HR and payroll"
    eyebrow="DeepHR · HR & payroll · India"
    seo-title="Payroll Software India with PF, ESI, PT & TDS — DeepHR"
    seo-description="Payroll and HR software for Indian companies: face and GPS attendance, leave, PF, ESI, professional tax, LWF and TDS, with ECR, 24Q and Form 16 Part B, loans and full & final settlement."
    h1="Payroll and HR software for Indian contractors and companies"
    lead="DeepHR takes attendance from the phone with face and GPS, runs Indian payroll with PF, ESI, professional tax, LWF and TDS, and produces the EPFO ECR, ESIC sheet, 24Q annexures and Form 16 Part B."
    :hero-points="['Face & GPS attendance on the phone', 'PF, ESI, PT, LWF and TDS', 'Old and new tax regime', 'ECR, 24Q and Form 16 Part B', 'Payslips in ₹ with lakh format']"
    :hero-image="{ src: '/images/product/deephr-attendance-analytics.webp', url: 'deephr / attendance', alt: 'DeepHR attendance dashboard with counters for present, absent, late, early out and average hours, a weekly attended-versus-absent chart and a behaviour trends chart' }"
    :page-nav="pageNav"
    problems-title="Site attendance and Indian payroll don’t fit in a spreadsheet"
    problems-lead="Attendance comes from registers and phone photos, then someone re-keys it and works out PF, ESI, PT and TDS by hand every month."
    problems-result="The result: late salaries, wrong deductions, missed due dates and a scramble at every PF or TDS deadline."
    :problems="problems"
    flow-title="From attendance to statutory filings"
    flow-lead="Approved attendance and leave flow into the pay run; the statutory deductions and the files your accountant needs come out the other end."
    tour-title="See the screens HR and employees use"
    tour-lead="Real DeepHR screens from a demo organisation: attendance, approvals, leave and the pay run."
    :tour="tour" :roles="roles" :assist="assist"
    roles-title="One system, the right view for every role"
    roles-lead="From the site to the office: each person sees what they need, and admins can switch to their own self-service."
    :flow="flow" :groups="groups" :faqs="faqs"
    cta-title="See DeepHR run your Indian payroll"
    cta-lead="Bring last month’s attendance and salary sheet to a live demo. We will run the payroll with PF, ESI, PT and TDS and show the filings it produces."
  >
    <template #after-flow>
      <section id="attendance" class="section scroll-mt-20">
        <div class="container-site">
          <UiSectionHeader eyebrow="AI face check-in + GPS" title="Attendance on the worker’s own phone, no biometric machine" lead="Every check-in and check-out is verified by face recognition and the phone’s location against the site. HR reviews each session, and only approved time reaches payroll." />
          <UiReveal class="mt-12"><DemoDeepHrFaceCheckin /></UiReveal>
          <div class="mt-12 grid gap-4 lg:grid-cols-3">
            <div class="card">
              <span class="icon-tile"><i class="fa-solid fa-list-check" aria-hidden="true"></i></span>
              <h3 class="mt-5 text-lg font-semibold">The rules, in order</h3>
              <ol class="mt-4 list-decimal space-y-2 pl-5 text-sm text-ink-700"><li v-for="r in checkinRules" :key="r">{{ r }}</li></ol>
            </div>
            <div class="card">
              <span class="icon-tile"><i class="fa-solid fa-signal" aria-hidden="true"></i></span>
              <h3 class="mt-5 text-lg font-semibold">No signal on site? It still works</h3>
              <p class="mt-4 text-sm leading-relaxed text-ink-700">The phone checks the face and site radius locally and queues the punch. When it reconnects, each punch is re-verified in the order it was taken and applied once.</p>
              <p class="mt-3 text-sm leading-relaxed text-ink-700">Punches over 72 hours old are refused; over 24 hours are accepted but flagged for HR.</p>
            </div>
            <div class="card">
              <span class="icon-tile"><i class="fa-solid fa-user-check" aria-hidden="true"></i></span>
              <h3 class="mt-5 text-lg font-semibold">HR approves every session</h3>
              <p class="mt-4 text-sm leading-relaxed text-ink-700">Each completed session becomes a pending approval. HR approves, rejects, edits times or adds manual records, singly or in bulk.</p>
              <p class="mt-3 text-sm leading-relaxed text-ink-700">Only approved days reach payroll; rejected days count as absent. Open sessions check out automatically at the site’s cut-off.</p>
            </div>
          </div>
        </div>
      </section>
    </template>

    <template #after-groups>
      <section id="statutory" class="section scroll-mt-20">
        <div class="container-site">
          <UiSectionHeader eyebrow="Built for India" title="Indian payroll at a glance" lead="What DeepHR works out and produces on every pay run." />
          <UiReveal class="mt-12">
            <div class="relative overflow-x-auto rounded-2xl border border-ink-100 bg-white shadow-card">
              <table class="w-full min-w-[560px] text-left text-sm">
                <caption class="sr-only">Indian payroll in DeepHR</caption>
                <thead><tr class="border-b border-ink-100 bg-ink-50">
                  <th scope="col" class="w-48 px-5 py-4 font-semibold text-ink-500">Area</th>
                  <th scope="col" class="px-5 py-4 font-display text-base font-bold text-ink-900">What DeepHR does</th>
                </tr></thead>
                <tbody>
                  <tr v-for="r in statutoryRows" :key="r.area" class="border-b border-ink-100 align-top last:border-0">
                    <th scope="row" class="px-5 py-4 font-semibold text-ink-900">{{ r.area }}</th>
                    <td class="px-5 py-4 leading-relaxed text-ink-700">{{ r.text }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </UiReveal>
          <p class="mt-6 text-sm text-ink-500">Statutory rates and wage ceilings follow the pay month. Please check your figures with your payroll adviser or CA.</p>
          <p class="mt-10 text-sm font-semibold text-ink-900">Free calculators using the same rules</p>
          <ul class="mt-3 grid gap-3 sm:grid-cols-3">
            <li v-for="t in hrTools" :key="t.slug">
              <NuxtLink :to="indiaToolPath(t)" class="card flex h-full items-center gap-3 hover:border-brand-200"><i :class="t.icon" class="text-brand-600" aria-hidden="true"></i><span class="font-semibold">{{ t.name }}</span></NuxtLink>
            </li>
          </ul>
        </div>
      </section>
    </template>
  </IndiaProductPage>
</template>

<script setup lang="ts">
import { indiaTools, indiaToolPath } from '~/data/indiaTools'
definePageMeta({ layout: 'india' })
const hrTools = indiaTools.filter((t) => t.app === 'deephr')
const pageNav = [
  { id: 'how-it-works', label: 'How it works' }, { id: 'attendance', label: 'Attendance' }, { id: 'tour', label: 'Product tour' },
  { id: 'payroll', label: 'Statutory payroll' }, { id: 'filings', label: 'Filings' }, { id: 'statutory', label: 'At a glance' }, { id: 'ai', label: 'AI' }
]
const problems = [
  { icon: 'fa-solid fa-book', title: 'Paper registers', text: 'Site attendance in a register or WhatsApp photos, typed in again at month end.' },
  { icon: 'fa-solid fa-user-secret', title: 'Proxy attendance', text: 'Cards and registers are easy to game, and hard to check for workers spread over sites.' },
  { icon: 'fa-solid fa-calculator', title: 'Deductions by hand', text: 'PF, ESI, PT for each state and TDS under two regimes, worked out in a spreadsheet.' },
  { icon: 'fa-solid fa-calendar-xmark', title: 'Deadlines missed', text: 'ECR, ESIC and 24Q files prepared in a hurry, with no calendar of due dates.' }
]
const checkinRules = [
  'The employee must be active.',
  'One session per local day; a second check-in is refused.',
  'The face must match the enrolled samples.',
  'The site must be on the employee’s allowed-site list, where one is set.',
  'The phone’s GPS position must be inside the site’s radius.',
  'Marked on time or late against the site’s start time, in the site’s time zone.'
]
const img = (n: string) => `/images/product/deephr-${n}.webp`
const tour = [
  { label: 'Attendance', icon: 'fa-solid fa-location-dot', tabs: [
    { title: 'Attendance dashboard', text: 'Present, absent, late and early out, with weekly trends.', src: img('attendance-analytics'), url: 'deephr / attendance', alt: 'DeepHR attendance dashboard with counters for present, absent, late, early out and average hours and weekly charts' },
    { title: 'Check-out approvals', text: 'Review sessions before they count as present.', src: img('checkout-approvals'), url: 'deephr / attendance / approvals', alt: 'DeepHR check-out approvals with a pending record showing site, check-in and check-out times, normal and OT hours, and approve, edit and reject actions' },
    { title: 'Site locations', text: 'GPS radius, working hours and time zone (including Asia/Kolkata) for each site.', src: img('attendance-sites'), url: 'deephr / attendance / sites', alt: 'DeepHR site locations table with map coordinates, radius, working hours, time zones such as Asia/Kolkata, and assigned employees' },
    { title: 'Attendance reports', text: 'A per-day register with Excel and PDF export.', src: img('attendance-reports'), url: 'deephr / attendance / reports', alt: 'DeepHR attendance reports with filters, Excel and PDF export, status counters and daily attendance charts' }
  ] },
  { label: 'Approvals', icon: 'fa-solid fa-sitemap', tabs: [
    { title: 'Approval configuration', text: 'Numbered levels per request type, plus conditional rules.', src: img('approval-config'), url: 'deephr / settings / approvals', alt: 'DeepHR approval configuration with leave approval levels by role and reporting line and a conditional rule for requests over two days' },
    { title: 'Pending approvals', text: 'Everything waiting on you: leave, claims, HR letters and timesheets.', src: img('pending-approvals'), url: 'deephr / pending-approvals', alt: 'DeepHR pending approvals with counters for leave requests, expense claims, HR letters and timesheets' },
    { title: 'Policies', text: 'Company policies that employees acknowledge.', src: img('policies'), url: 'deephr / policies', alt: 'DeepHR company policies list with version numbers and acknowledged status' }
  ] },
  { label: 'Employees', icon: 'fa-solid fa-user', tabs: [
    { title: 'Employee dashboard', text: 'Check in, leave balances, requests and documents on the employee’s own login.', src: img('my-dashboard'), url: 'deephr / my-dashboard', alt: 'DeepHR employee dashboard with a check-in button, working days chart, leave balances, pending requests and documents' },
    { title: 'Team leave calendar', text: 'Who is away, colour-coded by leave type.', src: img('leave-calendar'), url: 'deephr / leave / calendar', alt: 'DeepHR team leave calendar month view with a legend for leave types' }
  ] },
  { label: 'Payroll', icon: 'fa-solid fa-indian-rupee-sign', tabs: [
    { title: 'Process a pay run', text: 'Three steps: select employees, select pay items, view summary.', src: img('payroll-run'), url: 'deephr / payroll', alt: 'DeepHR process pay run step 1 of 3 for Meridian Pvt Ltd, with pay period, filters and an employee table with payable days and OT hours' }
  ] }
]
const statutoryRows = [
  { area: 'Provident fund', text: 'Employee and employer PF, EPS, EDLI and admin charges at the EPFO wage ceiling for the pay month; no EPS after 58. EPFO ECR file.' },
  { area: 'ESI', text: 'Employee 0.75% and employer 3.25% within the ESI wage threshold, with ESIC rounding and the daily-wage exemption. ESIC contribution sheet.' },
  { area: 'Professional tax', text: 'Slabs for 14 states, including Tamil Nadu, Karnataka, Maharashtra and Telangana; no-PT states recognised.' },
  { area: 'Labour Welfare Fund', text: '16 states, switched on per employee.' },
  { area: 'TDS on salary', text: 'Old and new regimes, rebate, surcharge, cess, HRA and Chapter VI-A, from year-to-date pay and verified 12BB proofs. 24Q Annexure I and II, Form 16 Part B.' },
  { area: 'Overtime', text: 'Twice the ordinary rate, from basic and DA.' },
  { area: 'Exit', text: 'Full & final settlement with gratuity, leave encashment and loan recovery.' },
  { area: 'Accounts', text: 'Payroll journal as Tally XML or CSV; compliance calendar of PF, ESI, PT and TDS due dates.' }
]
const roles = [
  { icon: 'fa-solid fa-user-gear', title: 'HR admin', text: 'Sets organisation settings and approval chains; runs people, payroll and attendance administration.' },
  { icon: 'fa-solid fa-user-tie', title: 'General manager', text: 'Admin access including payroll and reports.' },
  { icon: 'fa-solid fa-people-group', title: 'Manager', text: 'Self-service plus pending approvals for the team.' },
  { icon: 'fa-solid fa-helmet-safety', title: 'Engineer & site engineer', text: 'Self-service: leave, attendance, timesheets, claims, documents, policies and tasks.' },
  { icon: 'fa-solid fa-screwdriver-wrench', title: 'Technician', text: 'Simple self-service for check-in, leave, claims and tasks.' },
  { icon: 'fa-solid fa-building-user', title: 'External HR', text: 'People administration for a client organisation.' }
]
const assist = {
  about: 'about your people',
  lead: 'HR and managers ask in plain language about employees, leave balances, attendance and expense claims, and get answers from their own organisation’s DeepHR data.',
  questions: ['Who was late more than three times last month?', 'How much earned leave does each person in the site team have left?', 'Show attendance for the Chennai site last week as a chart.', 'List expense claims waiting for approval, with amounts.']
}
const flow = [
  { title: 'Attendance', text: 'Face and GPS punch on the phone, or offline face punch.', icon: 'fa-solid fa-fingerprint' },
  { title: 'Leave', text: 'Leave types and holidays set by your policy.', icon: 'fa-solid fa-calendar-check' },
  { title: 'Payroll', text: 'CTC structure, overtime, loans and statutory deductions.', icon: 'fa-solid fa-indian-rupee-sign' },
  { title: 'Payslips', text: 'Indian payslips and salary register.', icon: 'fa-solid fa-file-invoice' },
  { title: 'Filings', text: 'ECR, ESIC sheet, PT, 24Q annexures and Form 16 Part B.', icon: 'fa-solid fa-building-columns' }
]
const groups = [
  { id: 'payroll', eyebrow: 'Statutory payroll', title: 'PF, ESI, PT, LWF and TDS worked out every month', items: [
    { icon: 'fa-solid fa-piggy-bank', title: 'Provident fund', text: 'Employee and employer PF, EPS, EDLI and admin charges, at the EPFO wage ceiling for the pay month, with no EPS after age 58.' },
    { icon: 'fa-solid fa-hospital', title: 'ESI', text: 'Employee 0.75% and employer 3.25% up to the ESI wage threshold, rounded as ESIC requires, with the daily-wage exemption.' },
    { icon: 'fa-solid fa-map-location-dot', title: 'Professional tax', text: 'PT slabs for 14 states, including Tamil Nadu, Karnataka, Maharashtra, Telangana and West Bengal; states with no PT are handled too.' },
    { icon: 'fa-solid fa-hand-holding-heart', title: 'Labour Welfare Fund', text: 'LWF for 16 states, switched on per employee where it applies.' },
    { icon: 'fa-solid fa-receipt', title: 'TDS on salary', text: 'Old and new tax regimes, rebate, surcharge and cess, HRA and Chapter VI-A deductions, worked out from year-to-date pay.' },
    { icon: 'fa-solid fa-scale-balanced', title: 'Labour Codes ready', text: 'The 50% wage definition applied to PF and gratuity wages, and gratuity for fixed-term staff after one year.' },
    { icon: 'fa-solid fa-gift', title: 'Statutory bonus', text: 'Bonus under the Payment of Bonus Act, worked out for eligible employees.' },
    { icon: 'fa-solid fa-piggy-bank', title: 'Monthly gratuity provision', text: 'Gratuity liability provided month by month for your books.' },
    { icon: 'fa-solid fa-clock', title: 'Overtime at 2×', text: 'Overtime paid at twice the ordinary rate, worked out from basic and DA.' }
  ] },
  { id: 'filings', eyebrow: 'Filings and finance', title: 'The files your accountant asks for', items: [
    { icon: 'fa-solid fa-file-export', title: 'EPFO ECR and ESIC sheet', text: 'The ECR file for EPFO and the ESIC contribution sheet, produced from each pay run.' },
    { icon: 'fa-solid fa-file-lines', title: '24Q, FVU and Form 16', text: '24Q Annexure I and II, the FVU file for TRACES, and Form 16 Part A and Part B from the year’s payroll.' },
    { icon: 'fa-solid fa-building-columns', title: 'Bank salary files', text: 'Salary transfer files in your bank’s format.' },
    { icon: 'fa-solid fa-file-circle-check', title: 'Investment declarations and proofs', text: 'Employees declare investments (Form 12BB) and upload proofs; HR reviews them and TDS uses the proven figures.' },
    { icon: 'fa-solid fa-hand-holding-dollar', title: 'Loans and salary advances', text: 'Monthly instalments recovered in the pay run, and any balance recovered in the full & final settlement.' },
    { icon: 'fa-solid fa-book', title: 'Payroll journal for Tally', text: 'The month’s payroll journal as Tally XML or CSV.' },
    { icon: 'fa-solid fa-calendar-days', title: 'Compliance calendar', text: 'Due dates for PF, ESI, PT and TDS in one calendar.' }
  ] },
  { eyebrow: 'People and attendance', title: 'Attendance from site, straight into payroll', items: [
    { icon: 'fa-solid fa-mobile-screen', title: 'Face and GPS attendance', text: 'Workers punch in on the mobile app with face and location, and the web app supports an offline face punch.' },
    { icon: 'fa-solid fa-sitemap', title: 'CTC salary structures', text: 'Basic, HRA, conveyance and special allowance from the CTC, per employee.' },
    { icon: 'fa-solid fa-user-minus', title: 'Full & final settlement', text: 'Final pay with gratuity, leave encashment and loan recovery, plus salary arrears.' },
    { icon: 'fa-solid fa-calendar-check', title: 'Leave and holidays', text: 'Leave types set by your policy, with India and state holiday lists ready to load.' },
    { icon: 'fa-solid fa-file-invoice', title: 'Payslips and reports', text: 'Indian payslips in ₹ with lakh formatting, a salary register and payroll reports in Excel, CSV or PDF.' },
    { icon: 'fa-solid fa-file-arrow-up', title: 'Bulk employee upload', text: 'Load all your employees at once from an India Excel template.' },
    { icon: 'fa-solid fa-language', title: 'Tamil and Hindi', text: 'Screens in English, Tamil and Hindi.' },
    { icon: 'fa-solid fa-receipt', title: 'Expense claims', text: 'Expense claims with approval, available as an optional module.' }
  ] }
]
const faqs = [
  { q: 'Does DeepHR calculate PF and ESI?', a: 'Yes. DeepHR works out employee and employer PF, EPS, EDLI and admin charges, and employee and employer ESI, in every pay run, and produces the EPFO ECR file and the ESIC contribution sheet.' },
  { q: 'Which states’ professional tax is supported?', a: 'PT slabs are built in for 14 states, including Tamil Nadu, Karnataka, Maharashtra, Telangana, Andhra Pradesh, Gujarat, West Bengal and Kerala. States without PT are recognised so no PT is deducted.' },
  { q: 'Does it handle TDS under both tax regimes?', a: 'Yes. Each employee can be on the old or new regime. DeepHR works out TDS from year-to-date pay with rebate, surcharge, cess, HRA and Chapter VI-A deductions, and uses proven investment figures once HR has verified them.' },
  { q: 'Can DeepHR file our TDS return?', a: 'Yes. DeepHR produces 24Q Annexure I and II and the FVU file for TRACES, and Form 16 Part A and Part B for each employee.' },
  { q: 'Does attendance work at construction sites?', a: 'Yes. Workers punch in with face and GPS on the mobile app, and the web app has an offline face punch for sites with poor signal. Attendance flows into payroll and overtime.' },
  { q: 'Does DeepHR use the new ₹25,000 EPF wage ceiling?', a: 'Yes. DeepHR picks the EPF wage ceiling by pay month, so pay months from September 2026 use ₹25,000 for EPF, EPS and EDLI, and earlier months use ₹15,000.' },
  { q: 'Is DeepHR ready for the Labour Codes?', a: 'Yes. The 50% wage definition is applied to PF and gratuity wages, and fixed-term staff get gratuity after one year of service.' },
  { q: 'Does DeepHR handle exits?', a: 'Yes. The full & final settlement works out final pay with gratuity, leave encashment and loan recovery, and salary arrears are paid through payroll.' },
  { q: 'Can site workers and office staff be in one payroll?', a: 'Yes. Site workers punch in with face and GPS on the mobile app and office staff use the same system; approved attendance from both flows into the same pay run.' },
  { q: 'Can we export payroll to Tally?', a: 'Yes. The payroll journal can be exported as Tally XML or CSV.' },
  { q: 'How is DeepHR priced in India?', a: 'Pricing is shared on request, based on your number of employees. Book a demo or email admin@newhamtech.com.' }
]
</script>
