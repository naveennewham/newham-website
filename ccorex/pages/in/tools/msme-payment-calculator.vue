<template>
  <IndiaToolsShell
    slug="msme-payment-calculator"
    seo-title="MSME 45 Days Payment Rule Calculator (Interest & 43B(h))"
    seo-description="Free MSME 45-day payment calculator: due date for a supplier bill under the MSMED Act, compound interest at three times the RBI bank rate, and whether the expense is disallowed under section 37(2)(g) of the Income-tax Act, 2025 (43B(h))."
    eyebrow="Free calculator · Contractors and accounts"
    h1="MSME 45-day payment calculator"
    lead="Contractors buy from hundreds of small suppliers. Pay a registered micro or small supplier late and you owe interest at three times the bank rate, and the expense can move to next year for income tax."
    disclaimer="An estimate. The rules apply to suppliers registered as micro or small enterprises (Udyam) for goods and services; traders and medium enterprises are treated differently. Check with your CA. Nothing you enter leaves your browser or is saved."
    :nudge="{ title: 'Hundreds of supplier bills a month?', text: 'DeepPMS flags MSME supplier bills before they cross 45 days, against the certified bills and payments of every project.' }"
    :cta="{ eyebrow: 'Supplier payments in DeepPMS', text: 'Payments recorded against certified bills, with MSME suppliers flagged and their due dates on one list.', label: 'Explore DeepPMS' }"
    :faqs="faqs"
  >
    <IndiaToolsMsmePaymentCalculator />
    <template #method>
      <h3>When payment is due (MSMED Act, section 15)</h3>
      <ul>
        <li>By the date in the written agreement, but never more than 45 days from acceptance of the goods or service.</li>
        <li>Within 15 days of acceptance where there is no written agreement.</li>
      </ul>
      <h3>Interest (section 16)</h3>
      <p>Compound interest with monthly rests at three times the bank rate notified by the RBI, from the due date to the payment date. It is not deductible for income tax.</p>
      <h3>Income tax</h3>
      <p>An amount owed to a micro or small enterprise and not paid within these limits is deductible only in the year it is paid: section 37(2)(g) of the Income-tax Act, 2025 from tax year 2026-27, section 43B(h) of the 1961 Act before.</p>
    </template>
  </IndiaToolsShell>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'india' })
const faqs = [
  { q: 'What is the MSME 45-day rule?', a: 'A buyer must pay a registered micro or small enterprise within the agreed credit period, which cannot be more than 45 days, or within 15 days if there is no written agreement. Paying later means interest to the supplier and, if the year end passes, the expense is deductible only when paid.' },
  { q: 'What is section 43B(h) called now?', a: 'Under the Income-tax Act, 2025, in force from 1 April 2026, the same rule is in section 37(2)(g).' },
  { q: 'What interest is payable on late MSME payments?', a: 'Compound interest with monthly rests at three times the RBI bank rate, from the due date. This interest is not deductible for income tax.' },
  { q: 'Does the rule apply to medium enterprises and traders?', a: 'The tax disallowance applies to micro and small enterprises only. Traders registered on Udyam for priority-sector lending are generally treated as outside it; check with your CA.' },
  { q: 'What if we pay before 31 March?', a: 'Interest still runs from the due date, but if the bill is paid before the year end the expense stays deductible in that year.' }
]
</script>
