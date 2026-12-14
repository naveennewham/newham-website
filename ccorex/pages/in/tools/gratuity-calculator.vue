<template>
  <IndiaToolsShell
    slug="gratuity-calculator"
    seo-title="Gratuity Calculator 2026 (New Labour Code Rules)"
    seo-description="Free gratuity calculator for India under the Code on Social Security, 2020: 15/26 formula, the more-than-six-months rule, fixed-term employees after one year, the 50% wages rule and the ₹20 lakh ceiling."
    eyebrow="Free calculator · Indian payroll"
    h1="Gratuity calculator under the new Labour Codes"
    lead="Enter the joining date, last working day and last drawn wages to see the gratuity payable, with the rules of the Code on Social Security: one year for fixed-term staff, and the 50% wages rule."
    disclaimer="An estimate under the general formula. Seasonal establishments, employer schemes more generous than the law and tax exemption limits can change the amount; check with your adviser."
    :nudge="{ title: 'Settling exits every month?', text: 'DeepHR’s full & final settlement works out final pay with gratuity, leave encashment and loan recovery.' }"
    :cta="{ eyebrow: 'Full & final in DeepHR', text: 'DeepHR’s full & final settlement includes gratuity, leave encashment, notice pay and loan recovery, with arrears handled in payroll.', label: 'Explore DeepHR' }"
    :faqs="faqs"
  >
    <IndiaToolsGratuityCalculator />
    <template #method>
      <h3>Formula</h3>
      <p><code>Gratuity = last monthly wages × 15 ÷ 26 × years of service</code></p>
      <ul>
        <li>15 days’ wages for each completed year; a month is taken as 26 working days.</li>
        <li>A part year of more than six months counts as a full year.</li>
        <li>The most payable is ₹20,00,000.</li>
      </ul>
      <h3>Who is eligible</h3>
      <ul>
        <li>Permanent employees after five years of continuous service.</li>
        <li>Fixed-term employees after one year, pro rata, under the Code on Social Security, 2020 (in force from 21 November 2025).</li>
        <li>No minimum service on death or disablement.</li>
      </ul>
      <h3>The 50% wages rule</h3>
      <p>Wages are Basic + DA + retaining allowance. Under the Code, if the allowances left out of wages are more than half of total remuneration, the amount above half is added back to wages. Enter total monthly pay to apply it.</p>
    </template>
  </IndiaToolsShell>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'india' })
const faqs = [
  { q: 'How is gratuity calculated?', a: 'Last drawn monthly wages × 15 ÷ 26 × years of service. For example, ₹30,000 a month for 10 years and 7 months: the part year is more than six months, so 11 years count, and gratuity is ₹30,000 × 15 ÷ 26 × 11 = ₹1,90,384.62.' },
  { q: 'Is gratuity payable after one year?', a: 'For fixed-term employees, yes: under the Code on Social Security, 2020 a fixed-term employee is eligible after one year, pro rata. Permanent employees still need five years of continuous service, except on death or disablement.' },
  { q: 'Does 4 years and 7 months count as 5 years?', a: 'For working out the amount, a part year of more than six months counts as a full year. Whether an employee with 4 years and 7 months meets the five-year eligibility condition has been decided differently by courts; check with your adviser.' },
  { q: 'What wages are used for gratuity?', a: 'The last drawn Basic + DA (and retaining allowance). Under the Labour Codes, if allowances are more than half of total pay, the excess over half is also counted as wages.' },
  { q: 'What is the maximum gratuity?', a: '₹20,00,000.' }
]
</script>
