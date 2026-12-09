<template>
  <IndiaToolsShell
    slug="price-escalation-calculator"
    seo-title="Price Escalation Calculator for Contracts (10CC Price Variation)"
    seo-description="Free price escalation calculator for Indian works contracts: price variation for a quarter from materials, labour and fuel indices against the base month, using the 10CC-type formula V = W × X% × (Li − Lo) ÷ Lo."
    eyebrow="Free calculator · Government and PSU contracts"
    h1="Price escalation calculator for works contracts"
    lead="Work out the price variation for a quarter from the component shares in your contract and the price indices for the base month and the quarter. Contractors who do not claim it every quarter leave money with the client."
    disclaimer="An estimate using the common 10CC-type formula. CPWD revised its clause 10CC formula in 2023 (Technical Instruction No. 138) and many contracts set their own components, indices and exclusions; use the formula and schedule in your contract. Nothing you enter leaves your browser or is saved."
    :nudge="{ title: 'Claiming escalation on several contracts?', text: 'DeepPMS works out price variation from the certified RA bills of each quarter, so the claim is ready when the quarter closes.' }"
    :cta="{ eyebrow: 'Escalation in DeepPMS', text: 'Component shares and base indices are set once per contract; each quarter’s claim is built from the bills certified in it.', label: 'Explore DeepPMS' }"
    :faqs="faqs"
  >
    <IndiaToolsEscalationCalculator />
    <template #method>
      <h3>Formula</h3>
      <p><code>V = W × X% × (Li − Lo) ÷ Lo</code>, worked out for each component and added together.</p>
      <ul>
        <li><strong>W</strong>: value of work done in the quarter, less items not eligible, multiplied by the variable share (85% where 15% is kept for profit and overheads).</li>
        <li><strong>X</strong>: the component’s share, from the contract schedule (Schedule F in CPWD item-rate contracts).</li>
        <li><strong>Lo</strong>: the index for the base month, usually the month the tender was due.</li>
        <li><strong>Li</strong>: the average index for the quarter the work was done in.</li>
      </ul>
      <p>When indices fall, V is negative and the amount is recovered from the contractor.</p>
    </template>
  </IndiaToolsShell>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'india' })
const faqs = [
  { q: 'What is clause 10CC?', a: 'The price adjustment clause in CPWD’s general conditions of contract. It compensates the contractor (or recovers from them) for changes in the cost of materials, labour and fuel during the contract, using published price indices.' },
  { q: 'How is price escalation calculated?', a: 'For each component: work done in the quarter (after exclusions, and 85% of it where the contract says so) × the component’s share × the change in its index from the base month. For example ₹68 lakh × 50% × 8% = ₹2,72,000 for materials.' },
  { q: 'Which indices are used?', a: 'The ones named in your contract, usually the Wholesale Price Index for materials, the Consumer Price Index for labour, and fuel indices, with the tender’s base month as Lo.' },
  { q: 'What is excluded from the work done?', a: 'Typically materials issued by the client at fixed rates, items with their own price adjustment (such as cement and steel under a separate clause), and extra items paid at current rates. Your contract lists them.' },
  { q: 'Can escalation be negative?', a: 'Yes. If indices fall below the base month, the variation is recovered from the contractor.' }
]
</script>
