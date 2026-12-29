<template>
  <IndiaToolsShell
    slug="leave-encashment-calculator"
    seo-title="Leave Encashment Calculator 2026 (₹25 Lakh Tax Exemption)"
    seo-description="Free leave encashment calculator for India: encashment from Basic + DA and leave days, and the tax-free part on retirement or resignation with the ₹25 lakh limit for non-government employees."
    eyebrow="Free calculator · Indian payroll"
    h1="Leave encashment calculator"
    lead="Enter Basic + DA and the leave days to see the encashment, and on retirement or resignation, how much of it is tax-free."
    disclaimer="An estimate for non-government employees. Your leave policy sets the days basis and which pay counts; confirm the tax treatment with your tax adviser."
    :nudge="{ title: 'Settling leave for every leaver?', text: 'DeepHR keeps leave balances by type and policy and pays the final settlement in the pay run, with loans and advances recovered.' }"
    :cta="{ eyebrow: 'Leave and settlement in DeepHR', text: 'Leave types and holidays set by your policy, balances on each employee’s login, and full & final settlement in payroll.', label: 'Explore DeepHR' }"
    :faqs="faqs"
  >
    <IndiaToolsLeaveEncashmentCalculator />
    <template #method>
      <p>Encashment = Basic + DA ÷ days basis (30 or 26, as your policy says) × leave days.</p>
      <h3>Tax-free part on retirement or resignation (non-government employees)</h3>
      <p>The least of:</p>
      <ul>
        <li>the amount actually received;</li>
        <li>₹25,00,000 (the limit raised from ₹3,00,000 from April 2023);</li>
        <li>10 months’ average salary (average of the last 10 months);</li>
        <li>cash value of leave at 30 days for each completed year of service, less leave taken or encashed in service, at the average monthly salary.</li>
      </ul>
      <p>The ₹25 lakh is a lifetime limit across employers. Encashment while still in service is fully taxable. Government employees’ encashment on retirement is fully exempt.</p>
    </template>
  </IndiaToolsShell>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'india' })
const faqs = [
  { q: 'How is leave encashment calculated?', a: 'Basic + DA ÷ 30 (or 26, if your policy says so) × the number of leave days. For example, ₹40,000 ÷ 30 × 30 days = ₹40,000.' },
  { q: 'Is leave encashment taxable?', a: 'Encashment while in service is taxable as salary. On retirement or resignation, a non-government employee’s encashment is tax-free up to the least of the amount received, ₹25 lakh, 10 months’ average salary and 30 days a year of service.' },
  { q: 'What is the leave encashment exemption limit?', a: '₹25,00,000 for non-government employees, raised from ₹3,00,000 from April 2023. It is a lifetime limit across all employers.' },
  { q: 'Which salary is used?', a: 'Basic pay and dearness allowance (where it counts for retirement benefits), plus commission at a fixed percentage of turnover. HRA and other allowances are left out.' },
  { q: 'Can leave be carried forward instead?', a: 'Leave policies and state laws set how much earned leave can be carried forward and when it must be encashed. Check your policy and the rules for your state.' }
]
</script>
