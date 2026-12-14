<template>
  <IndiaToolsShell
    slug="pf-esi-calculator"
    seo-title="PF and ESI Calculator 2026 (₹25,000 EPF Wage Ceiling)"
    seo-description="Free PF and ESI calculator for India: employee and employer PF, EPS, EDLI, admin charges and ESI for a month, with the ₹25,000 EPF wage ceiling from September 2026 and the ₹21,000 ESI ceiling."
    eyebrow="Free calculator · Indian payroll"
    h1="PF and ESI calculator for 2026"
    lead="Enter an employee’s Basic + DA and gross wages to see the PF and ESI deducted from salary and what the employer pays, split into EPF, EPS, EDLI and admin charges, with the new ₹25,000 EPF wage ceiling."
    disclaimer="An estimate using the published EPFO and ESIC rates. Check special cases, such as international workers or establishments with their own PF trust, with your PF consultant."
    :nudge="{ title: 'Working this out for every worker, every month?', text: 'DeepHR works out PF, ESI, professional tax and TDS on every pay run from approved attendance, and produces the EPFO ECR file and the ESIC sheet.' }"
    :cta="{ eyebrow: 'PF and ESI in DeepHR', text: 'DeepHR applies the EPF wage ceiling for the pay month, stops EPS at 58, applies the ESI ceiling and daily-wage exemption, and produces the ECR and ESIC files from each pay run.', label: 'Explore DeepHR' }"
    :faqs="faqs"
  >
    <IndiaToolsPfEsiCalculator />
    <template #method>
      <h3>Provident fund</h3>
      <table>
        <thead><tr><th>Contribution</th><th>Rate</th><th>On</th></tr></thead>
        <tbody>
          <tr><td>Employee PF</td><td>12%</td><td>PF wages up to the ceiling (or full wages, if both choose)</td></tr>
          <tr><td>Employer EPS (pension)</td><td>8.33%</td><td>PF wages up to the ceiling; nil from age 58</td></tr>
          <tr><td>Employer EPF</td><td>12% less EPS</td><td>Same basis as the employee PF</td></tr>
          <tr><td>EDLI</td><td>0.5%</td><td>PF wages up to the ceiling</td></tr>
          <tr><td>EPF admin charges</td><td>0.5%</td><td>PF wages up to the ceiling</td></tr>
        </tbody>
      </table>
      <p>The EPF wage ceiling was raised from ₹15,000 to ₹25,000 a month by Gazette notification S.O. 5109(E) of 17 September 2026, for EPF, EPS and EDLI. At the ceiling the EPS contribution is ₹2,083 (it was ₹1,250 at ₹15,000). Each amount is rounded to the nearest rupee.</p>
      <h3>ESI</h3>
      <p>Employees with gross wages up to ₹21,000 a month (₹25,000 for a person with disability) are covered. The employee pays 0.75% and the employer 3.25%, each rounded up to the next rupee. Where the average daily wage is ₹176 or less, the employee pays nothing and the employer still pays 3.25%. Daily wage here is monthly gross ÷ 26.</p>
    </template>
  </IndiaToolsShell>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'india' })
const faqs = [
  { q: 'What is the EPF wage ceiling in 2026?', a: '₹25,000 a month. The Government raised it from ₹15,000 by Gazette notification S.O. 5109(E), effective 17 September 2026, for EPF, EPS and EDLI. Employees earning up to the ceiling must be covered, and contributions above it are optional.' },
  { q: 'How much PF does the employer pay?', a: '12% of PF wages, split into 8.33% to the pension scheme (EPS, on wages up to the ceiling) and the rest to the employee’s EPF account. The employer also pays 0.5% EDLI and 0.5% admin charges.' },
  { q: 'How much EPS is paid at the new ceiling?', a: 'At the ₹25,000 ceiling, EPS is 8.33% × ₹25,000 = ₹2,083 a month (rounded). At the old ₹15,000 ceiling it was ₹1,250.' },
  { q: 'Who is covered by ESI?', a: 'Employees in covered establishments whose gross wages are up to ₹21,000 a month, or ₹25,000 for a person with disability. The employee pays 0.75% and the employer 3.25%.' },
  { q: 'When does an employee not pay ESI?', a: 'When the average daily wage is ₹176 or less, the employee’s share is nil. The employer still pays its 3.25%.' },
  { q: 'Does EPS stop at 58?', a: 'Yes. No EPS contribution is made from the month the member turns 58; the full employer share goes to EPF instead.' }
]
</script>
