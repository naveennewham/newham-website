<template>
  <IndiaToolsShell
    slug="salary-calculator"
    seo-title="CTC to In-Hand Salary Calculator (New Tax Regime 2026)"
    seo-description="Free in-hand salary calculator for India: take-home pay from CTC after employer PF, gratuity, employee PF, ESI, professional tax and income tax under the new regime with the ₹75,000 standard deduction and ₹12 lakh rebate."
    eyebrow="Free calculator · Indian payroll"
    h1="CTC to in-hand salary calculator"
    lead="Enter your CTC to see your monthly take-home pay after PF, ESI, professional tax and income tax under the new tax regime."
    disclaimer="An estimate under the new tax regime for a resident salaried employee with no other income. Your salary structure, allowances, perquisites and the old regime can change the figures."
    :nudge="{ title: 'Running payroll for site and office staff?', text: 'DeepHR runs Indian payroll from approved attendance with PF, ESI, PT, LWF and TDS on every run, and produces payslips, the salary register, ECR and ESIC files.' }"
    :cta="{ eyebrow: 'Payroll in DeepHR', text: 'Salary structures with the Labour Codes 50% wages check, statutory deductions for 14 PT states, TDS on projected income and payslips on each employee’s login.', label: 'Explore DeepHR' }"
    :faqs="faqs"
  >
    <IndiaToolsSalaryCalculator />
    <template #method>
      <ol>
        <li><strong>Gross salary</strong> = CTC − employer PF − gratuity provision (15/26 of a month’s basic a year) − employer ESI, for whichever of these your CTC includes.</li>
        <li><strong>Deductions</strong>: employee PF (12% of Basic + DA, up to ₹25,000 a month unless on full basic), ESI (0.75% where gross is up to ₹21,000 a month), professional tax for your state, and income tax.</li>
        <li><strong>Income tax</strong> on gross − ₹75,000 standard deduction, at the new-regime slabs below, with the section 87A rebate and 4% health and education cess.</li>
      </ol>
      <table>
        <thead><tr><th>Taxable income</th><th>Rate</th></tr></thead>
        <tbody>
          <tr><td>Up to ₹4 lakh</td><td>Nil</td></tr>
          <tr><td>₹4–8 lakh</td><td>5%</td></tr>
          <tr><td>₹8–12 lakh</td><td>10%</td></tr>
          <tr><td>₹12–16 lakh</td><td>15%</td></tr>
          <tr><td>₹16–20 lakh</td><td>20%</td></tr>
          <tr><td>₹20–24 lakh</td><td>25%</td></tr>
          <tr><td>Above ₹24 lakh</td><td>30%</td></tr>
        </tbody>
      </table>
      <p>Tax is nil where taxable income is up to ₹12 lakh (₹12.75 lakh of salary after the standard deduction), with marginal relief just above it. Surcharge applies above ₹50 lakh. See also the <NuxtLink to="/in/resources/salary-slip-format-india">salary slip format</NuxtLink> and the <NuxtLink to="/in/tools/pf-esi-calculator">PF and ESI calculator</NuxtLink>.</p>
    </template>
  </IndiaToolsShell>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'india' })
const faqs = [
  { q: 'How is in-hand salary calculated from CTC?', a: 'Take out what the employer pays on your behalf (employer PF, gratuity provision and employer ESI, if they are in your CTC) to get gross salary, then deduct employee PF, ESI, professional tax and income tax. What is left, divided by 12, is your monthly in-hand pay.' },
  { q: 'What is the in-hand salary for 12 LPA?', a: 'With Basic at 50% of CTC, PF on the ₹25,000 ceiling, employer PF and gratuity in CTC, and Karnataka professional tax, about ₹91,400 a month. Income tax is nil because taxable income after the ₹75,000 standard deduction is under ₹12 lakh.' },
  { q: 'Is income up to ₹12 lakh tax-free?', a: 'Under the new regime, the section 87A rebate makes tax nil where total income is up to ₹12 lakh. For a salaried employee with no other income that means salary up to ₹12.75 lakh after the ₹75,000 standard deduction.' },
  { q: 'Why is gratuity part of CTC?', a: 'Many employers include the gratuity they provide for each year (15/26 of a month’s basic, about 4.81% of basic) in CTC, although it is paid only when you leave after becoming eligible.' },
  { q: 'Does this cover the old tax regime?', a: 'No. It uses the new regime, which is the default. Under the old regime, deductions such as HRA, 80C and professional tax change the tax; work those out with your employer or tax adviser.' }
]
</script>
