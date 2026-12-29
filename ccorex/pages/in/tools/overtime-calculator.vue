<template>
  <IndiaToolsShell
    slug="overtime-calculator"
    seo-title="Overtime Calculator India: OT Pay at 2× Basic + DA"
    seo-description="Free overtime calculator for India: hourly ordinary rate from Basic + DA ÷ 26 days ÷ 8 hours, overtime at twice the ordinary rate, and the overtime pay for the month."
    eyebrow="Free calculator · Indian payroll"
    h1="Overtime calculator for India"
    lead="Enter Basic + DA and the overtime hours to see the hourly ordinary rate, the overtime rate at twice that, and the overtime pay for the month."
    disclaimer="An estimate. Overtime limits and the days basis can differ by state and by your standing orders or settlement."
    :nudge="{ title: 'Working out overtime for a whole site every month?', text: 'DeepHR records attendance with face and GPS at each site and pays overtime at twice the ordinary rate from basic and DA in the same pay run as PF, ESI and PT.' }"
    :cta="{ eyebrow: 'Overtime in DeepHR', text: 'Approved attendance flows into payroll; overtime is paid at 2× from basic and DA, with PF, ESI, PT, LWF and TDS on the same run.', label: 'Explore DeepHR' }"
    :faqs="faqs"
  >
    <IndiaToolsOvertimeCalculator />
    <template #method>
      <ol>
        <li>Ordinary rate of wages = Basic + DA for the month (plus retaining allowance, if any). HRA, bonus and overtime itself are left out.</li>
        <li>Daily rate = monthly wages ÷ 26 (some employers use 30). Hourly rate = daily rate ÷ normal hours a day (usually 8).</li>
        <li>Overtime rate = twice the hourly ordinary rate. Overtime pay = overtime rate × overtime hours.</li>
      </ol>
      <p>Example: ₹26,000 ÷ 26 ÷ 8 = ₹125 an hour; overtime at ₹250 an hour; 12 hours = ₹3,000.</p>
      <p>Daily, weekly and quarterly overtime limits are set by the state rules that apply to you. See <NuxtLink to="/in/resources/overtime-rules-india">overtime rules in India</NuxtLink>.</p>
    </template>
  </IndiaToolsShell>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'india' })
const faqs = [
  { q: 'What is the overtime rate in India?', a: 'Twice the ordinary rate of wages for each hour of overtime, under the Code on Wages and the earlier Factories Act and most state shops and establishments laws.' },
  { q: 'Which wages count for overtime?', a: 'The ordinary rate of wages: basic pay and dearness allowance (and retaining allowance, if any). HRA, bonus and overtime itself are not included.' },
  { q: 'How is the hourly rate worked out?', a: 'Monthly Basic + DA ÷ 26 working days ÷ 8 hours is the common method. Some employers divide by 30 days; use what your standing orders or settlement say.' },
  { q: 'How much overtime is allowed?', a: 'Daily, weekly and quarterly limits are set by state rules and differ between states and between factories and shops. Check the rules for your state and establishment.' },
  { q: 'Is overtime part of PF wages?', a: 'No. Overtime is excluded from PF wages, so PF is not deducted on it. ESI is worked out on gross wages, which include overtime.' }
]
</script>
