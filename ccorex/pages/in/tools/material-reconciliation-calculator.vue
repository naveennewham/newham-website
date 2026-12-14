<template>
  <IndiaToolsShell
    slug="material-reconciliation-calculator"
    seo-title="Cement & Steel Reconciliation Calculator (Theoretical Consumption)"
    seo-description="Free cement and steel reconciliation calculator for contractors in India: theoretical consumption from work done, actual consumption, permissible variation and recovery at the penal rate for client-issued material."
    eyebrow="Free calculator · Contractors"
    h1="Cement and steel reconciliation calculator"
    lead="When the client issues cement or steel, the final bill checks what the work should have used against what you were given. Work it out on every RA bill, before the excess is recovered at a penal rate."
    disclaimer="An estimate. Coefficients, permissible variation and penal rates are set by your contract and schedule of rates; the cement presets are nominal-mix values and may differ from yours. Nothing you enter leaves your browser or is saved."
    :nudge="{ title: 'Reconciling material on several sites?', text: 'DeepPMS reconciles issued cement and steel against certified quantities on every RA bill, so excess shows up months before the final bill.' }"
    :cta="{ eyebrow: 'Material reconciliation in DeepPMS', text: 'Issue, return and site stock recorded against each project, with theoretical consumption worked out from the RA bill quantities.', label: 'Explore DeepPMS' }"
    :faqs="faqs"
  >
    <IndiaToolsMaterialRecoCalculator />
    <template #method>
      <h3>Theoretical consumption</h3>
      <p><code>Σ quantity of work done × coefficient per unit</code></p>
      <p>The coefficient is the cement (bags) or steel (MT) per unit of the item in your contract or schedule of rates. For steel it is usually taken from the bar bending schedule, so the coefficient is 1.</p>
      <h3>Actual consumption</h3>
      <p><code>Issued − returned − stock still at site</code></p>
      <h3>Permissible variation and recovery</h3>
      <ul>
        <li>No recovery while actual consumption is within ± the permissible variation of theoretical, for example 3%.</li>
        <li>Consumption above the upper limit is recovered at the penal rate, often twice the issue rate.</li>
        <li>Consumption below the lower limit is questioned, because it can mean less cement in the work than specified.</li>
      </ul>
      <h3>Cement presets</h3>
      <p>Nominal mixes: dry volume 1.54 × cement share × 1,440 kg per cum ÷ 50 kg a bag. 1:4:8 = 3.41, 1:3:6 = 4.44, 1:2:4 = 6.34 and 1:1.5:3 = 8.06 bags per cum. Replace them with your contract’s coefficients.</p>
    </template>
  </IndiaToolsShell>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'india' })
const faqs = [
  { q: 'What is cement reconciliation?', a: 'A statement comparing the cement the work should have used (theoretical consumption from the measured quantities) with the cement actually consumed (issued less returned and stock at site). It is required where the client issues cement or steel to the contractor.' },
  { q: 'How is theoretical consumption of cement calculated?', a: 'Multiply each item’s measured quantity by its cement coefficient from the contract or schedule of rates and add them up. For example 100 cum of PCC 1:4:8 at 3.41 bags and 200 cum of M20 at 8.06 bags need 1,953 bags.' },
  { q: 'What is the permissible variation?', a: 'The tolerance the contract allows between actual and theoretical consumption, commonly 2–3% for cement; it differs between departments and contracts, so use the figure in yours.' },
  { q: 'What is the penal rate for excess cement?', a: 'Many contracts recover cement or steel used above the permissible limit at a penal rate, often twice the issue rate. Check the rate in your contract.' },
  { q: 'Why is less consumption than theoretical a problem?', a: 'It can mean less cement went into the work than specified, so it is questioned as a quality issue and may lead to recovery or tests.' },
  { q: 'How many bags of cement are in 1 cum of M20 concrete?', a: 'For a nominal 1:1.5:3 mix, about 8.06 bags of 50 kg, using a dry volume of 1.54. Design mixes and schedules of rates use their own coefficients.' }
]
</script>
