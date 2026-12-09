<template>
  <IndiaProductPage
    app="deephr" app-name="DeepHR" path="/in/products/deephr" category="HR and payroll"
    eyebrow="DeepHR · HR & payroll · India"
    seo-title="Payroll Software India with PF, ESI, PT & TDS — DeepHR"
    seo-description="Payroll and HR software for Indian companies: face and GPS attendance, leave, PF, ESI, professional tax, LWF and TDS, with ECR, 24Q and Form 16 Part B, loans and full & final settlement."
    h1="Payroll and HR software for Indian contractors and companies"
    lead="DeepHR takes attendance from the phone with face and GPS, runs Indian payroll with PF, ESI, professional tax, LWF and TDS, and produces the EPFO ECR, ESIC sheet, 24Q annexures and Form 16 Part B."
    :hero-points="['Face & GPS attendance on the phone', 'PF, ESI, PT, LWF and TDS', 'Old and new tax regime', 'ECR, 24Q and Form 16 Part B', 'Payslips in ₹ with lakh format']"
    flow-title="From attendance to statutory filings"
    :flow="flow" :groups="groups" :coming="coming" :faqs="faqs"
    cta-title="See DeepHR run your Indian payroll"
    cta-lead="Bring last month’s attendance and salary sheet to a live demo. We will run the payroll with PF, ESI, PT and TDS and show the filings it produces."
  />
</template>

<script setup lang="ts">
definePageMeta({ layout: 'india' })
const flow = [
  { title: 'Attendance', text: 'Face and GPS punch on the phone, or offline face punch.', icon: 'fa-solid fa-fingerprint' },
  { title: 'Leave', text: 'Leave types and holidays set by your policy.', icon: 'fa-solid fa-calendar-check' },
  { title: 'Payroll', text: 'CTC structure, overtime, loans and statutory deductions.', icon: 'fa-solid fa-indian-rupee-sign' },
  { title: 'Payslips', text: 'Indian payslips and salary register.', icon: 'fa-solid fa-file-invoice' },
  { title: 'Filings', text: 'ECR, ESIC sheet, PT, 24Q annexures and Form 16 Part B.', icon: 'fa-solid fa-building-columns' }
]
const groups = [
  { eyebrow: 'Statutory payroll', title: 'PF, ESI, PT, LWF and TDS worked out every month', items: [
    { icon: 'fa-solid fa-piggy-bank', title: 'Provident fund', text: 'Employee and employer PF, EPS, EDLI and admin charges, at the EPFO wage ceiling for the pay month, with no EPS after age 58.' },
    { icon: 'fa-solid fa-hospital', title: 'ESI', text: 'Employee 0.75% and employer 3.25% up to the ESI wage threshold, rounded as ESIC requires, with the daily-wage exemption.' },
    { icon: 'fa-solid fa-map-location-dot', title: 'Professional tax', text: 'PT slabs for 14 states, including Tamil Nadu, Karnataka, Maharashtra, Telangana and West Bengal; states with no PT are handled too.' },
    { icon: 'fa-solid fa-hand-holding-heart', title: 'Labour Welfare Fund', text: 'LWF for 16 states, switched on per employee where it applies.' },
    { icon: 'fa-solid fa-receipt', title: 'TDS on salary', text: 'Old and new tax regimes, rebate, surcharge and cess, HRA and Chapter VI-A deductions, worked out from year-to-date pay.' },
    { icon: 'fa-solid fa-clock', title: 'Overtime at 2×', text: 'Overtime paid at twice the ordinary rate, worked out from basic and DA.' }
  ] },
  { eyebrow: 'Filings and finance', title: 'The files your accountant asks for', items: [
    { icon: 'fa-solid fa-file-export', title: 'EPFO ECR and ESIC sheet', text: 'The ECR file for EPFO and the ESIC contribution sheet, produced from each pay run.' },
    { icon: 'fa-solid fa-file-lines', title: '24Q and Form 16 Part B', text: '24Q Annexure I and II and Form 16 Part B from the year’s payroll.' },
    { icon: 'fa-solid fa-file-circle-check', title: 'Investment declarations and proofs', text: 'Employees declare investments (Form 12BB) and upload proofs; HR reviews them and TDS uses the proven figures.' },
    { icon: 'fa-solid fa-hand-holding-dollar', title: 'Loans and salary advances', text: 'Monthly instalments recovered in the pay run, and any balance recovered in the full & final settlement.' },
    { icon: 'fa-solid fa-book', title: 'Payroll journal for Tally', text: 'The month’s payroll journal as Tally XML or CSV.' },
    { icon: 'fa-solid fa-calendar-days', title: 'Compliance calendar', text: 'Due dates for PF, ESI, PT and TDS in one calendar.' }
  ] },
  { eyebrow: 'People and attendance', title: 'Attendance from site, straight into payroll', items: [
    { icon: 'fa-solid fa-mobile-screen', title: 'Face and GPS attendance', text: 'Workers punch in on the mobile app with face and location, and the web app supports an offline face punch.' },
    { icon: 'fa-solid fa-sitemap', title: 'CTC salary structures', text: 'Basic, HRA, conveyance and special allowance from the CTC, per employee.' },
    { icon: 'fa-solid fa-user-minus', title: 'Full & final settlement', text: 'Final pay with gratuity, leave encashment and loan recovery, plus salary arrears.' },
    { icon: 'fa-solid fa-calendar-check', title: 'Leave and holidays', text: 'Leave types set by your policy, with India and Tamil Nadu holiday lists ready to load.' },
    { icon: 'fa-solid fa-file-invoice', title: 'Payslips and reports', text: 'Indian payslips in ₹ with lakh formatting, a salary register and payroll reports in Excel, CSV or PDF.' },
    { icon: 'fa-solid fa-receipt', title: 'Expense claims', text: 'Expense claims with approval, available as an optional module.' }
  ] }
]
const coming = [
  'Form 16 Part A and the 24Q FVU file for TRACES', 'Statutory bonus (Payment of Bonus Act)', 'Labour Codes wage definition',
  'Holiday lists for more states', 'Bank-specific salary transfer files', 'Tamil and Hindi screens', 'Monthly gratuity provision', 'India template for bulk employee upload'
]
const faqs = [
  { q: 'Does DeepHR calculate PF and ESI?', a: 'Yes. DeepHR works out employee and employer PF, EPS, EDLI and admin charges, and employee and employer ESI, in every pay run, and produces the EPFO ECR file and the ESIC contribution sheet.' },
  { q: 'Which states’ professional tax is supported?', a: 'PT slabs are built in for 14 states, including Tamil Nadu, Karnataka, Maharashtra, Telangana, Andhra Pradesh, Gujarat, West Bengal and Kerala. States without PT are recognised so no PT is deducted.' },
  { q: 'Does it handle TDS under both tax regimes?', a: 'Yes. Each employee can be on the old or new regime. DeepHR works out TDS from year-to-date pay with rebate, surcharge, cess, HRA and Chapter VI-A deductions, and uses proven investment figures once HR has verified them.' },
  { q: 'Can DeepHR file our TDS return?', a: 'DeepHR produces 24Q Annexure I and II and Form 16 Part B. The FVU file for TRACES and Form 16 Part A are on the roadmap, so today the return is filed through your usual utility.' },
  { q: 'Does attendance work at construction sites?', a: 'Yes. Workers punch in with face and GPS on the mobile app, and the web app has an offline face punch for sites with poor signal. Attendance flows into payroll and overtime.' },
  { q: 'Can we export payroll to Tally?', a: 'Yes. The payroll journal can be exported as Tally XML or CSV.' },
  { q: 'How is DeepHR priced in India?', a: 'Pricing is shared on request, based on your number of employees. Book a demo or email admin@newhamtech.com.' }
]
</script>
