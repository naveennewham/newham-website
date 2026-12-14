<template>
  <IndiaToolsShell
    slug="professional-tax-calculator"
    seo-title="Professional Tax Calculator: State-wise PT Slabs 2026"
    seo-description="Free state-wise professional tax calculator: monthly PT deduction and annual total for Tamil Nadu, Karnataka, Maharashtra, Kerala, West Bengal, Telangana, Andhra Pradesh, Gujarat and more."
    eyebrow="Free calculator · Indian payroll"
    h1="Professional tax calculator, state by state"
    lead="Pick the state and enter the monthly gross salary to see professional tax for each month of the financial year, including the half-yearly deduction in Tamil Nadu and Kerala and the February amount in Karnataka and Maharashtra."
    disclaimer="An estimate using published state slabs. Local bodies, municipal rules and exemptions (for example for persons with disability) can differ; check with your state’s PT department."
    :nudge="{ title: 'Employees in more than one state?', text: 'DeepHR deducts professional tax by each employee’s state on every pay run, for 14 states, and treats states without PT correctly.' }"
    :cta="{ eyebrow: 'Professional tax in DeepHR', text: 'DeepHR has PT slabs for 14 states, including Tamil Nadu’s half-yearly deduction and the February adjustment in Karnataka and Maharashtra, and produces PT reports for filing.', label: 'Explore DeepHR' }"
    :faqs="faqs"
  >
    <IndiaToolsPtCalculator />
    <template #method>
      <h3>Three kinds of state rules</h3>
      <ul>
        <li><strong>Monthly slabs</strong> (Karnataka, Maharashtra, West Bengal, Telangana, Andhra Pradesh, Gujarat, Assam, Punjab): a fixed amount each month by monthly gross. Karnataka and Maharashtra take ₹300 in February so the year totals ₹2,500.</li>
        <li><strong>Half-yearly slabs</strong> (Tamil Nadu, Kerala): slabs on half-yearly income, with the half-year’s tax deducted in one month: September and March in Tamil Nadu, August and February in Kerala.</li>
        <li><strong>Annual slabs</strong> (Madhya Pradesh, Odisha, Bihar, Jharkhand): slabs on annual income, deducted monthly with a different amount in March.</li>
      </ul>
      <p>Professional tax cannot exceed ₹2,500 a year under Article 276 of the Constitution. Tamil Nadu figures are the Greater Chennai Corporation slabs; other local bodies in Tamil Nadu set their own.</p>
    </template>
  </IndiaToolsShell>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'india' })
const faqs = [
  { q: 'What is the maximum professional tax in a year?', a: '₹2,500. Article 276 of the Constitution caps professional tax at ₹2,500 a year per person.' },
  { q: 'How is professional tax deducted in Tamil Nadu?', a: 'Tamil Nadu uses half-yearly slabs on half-yearly income. The tax for each half-year is deducted once, in September and in March. Under the Greater Chennai Corporation slabs, half-yearly income of ₹45,001 to ₹60,000 pays ₹930 a half-year, and above ₹75,000 pays ₹1,250.' },
  { q: 'Why is PT ₹300 in February in Karnataka and Maharashtra?', a: 'Both states charge ₹200 a month and ₹300 in February, so the year adds up to the ₹2,500 cap.' },
  { q: 'Which states do not levy professional tax?', a: 'Among others, Delhi, Haryana, Uttar Pradesh, Uttarakhand, Rajasthan, Himachal Pradesh, Jammu and Kashmir, Ladakh, Goa, Arunachal Pradesh and Chandigarh do not levy professional tax on salaries.' },
  { q: 'Is professional tax deductible from taxable salary?', a: 'Professional tax paid is deductible from salary income under the old tax regime. Check the current treatment under the regime the employee has chosen.' }
]
</script>
