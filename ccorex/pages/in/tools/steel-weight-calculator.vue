<template>
  <IndiaToolsShell
    slug="steel-weight-calculator"
    seo-title="Steel Weight Calculator: TMT Bar Weight per Metre (D²/162)"
    seo-description="Free steel weight calculator for TMT bars: kg per metre and per 12 m bar for 6 to 40 mm, and the total weight in kg and tonnes for your bars, using D²/162."
    eyebrow="Free calculator · Site materials"
    h1="Steel weight calculator for TMT bars"
    lead="Add the bar diameter, number of bars and length to get the weight in kg and tonnes, with a weight table for 6 to 40 mm bars."
    disclaimer="Theoretical weights from D²/162. Rolled bars vary within the tolerance in IS 1786; weigh deliveries for billing."
    :nudge="{ title: 'Tracking steel issued to subcontractors?', text: 'DeepPMS reconciles client-issued steel and cement against theoretical consumption from the certified RA bill quantities, so excess use shows on every bill.' }"
    :cta="{ eyebrow: 'Steel in DeepPMS', text: 'Purchase orders checked against the budgeted quantity and rate, goods receipt and site stock, and steel reconciliation on every running bill.', label: 'Explore DeepPMS' }"
    :faqs="faqs"
  >
    <IndiaToolsSteelWeightCalculator />
    <template #method>
      <p>A steel bar of diameter D mm and length 1 m weighs π/4 × D² × 7,850 kg/m³ ÷ 1,000,000, which simplifies to <code>D² ÷ 162</code> kg.</p>
      <table>
        <thead><tr><th>Dia</th><th>kg per m</th><th>kg per 12 m bar</th></tr></thead>
        <tbody>
          <tr><td>8 mm</td><td>0.395</td><td>4.74</td></tr>
          <tr><td>10 mm</td><td>0.617</td><td>7.41</td></tr>
          <tr><td>12 mm</td><td>0.889</td><td>10.67</td></tr>
          <tr><td>16 mm</td><td>1.580</td><td>18.96</td></tr>
          <tr><td>20 mm</td><td>2.469</td><td>29.63</td></tr>
          <tr><td>25 mm</td><td>3.858</td><td>46.30</td></tr>
        </tbody>
      </table>
      <p>For cutting lengths and bend deductions, see the <NuxtLink to="/in/resources/bar-bending-schedule">bar bending schedule guide</NuxtLink>.</p>
    </template>
  </IndiaToolsShell>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'india' })
const faqs = [
  { q: 'What is the formula for steel weight?', a: 'Weight in kg per metre = D² ÷ 162, where D is the bar diameter in mm. It comes from the density of steel, 7,850 kg/m³.' },
  { q: 'What is the weight of a 12 mm bar?', a: '0.889 kg per metre, or about 10.67 kg for a standard 12 m bar.' },
  { q: 'What is the weight of a 16 mm bar?', a: '1.58 kg per metre, or about 18.96 kg for a 12 m bar.' },
  { q: 'How many 12 mm bars make a tonne?', a: 'About 94 bars of 12 m (1,000 ÷ 10.67).' },
  { q: 'Why does the weighed steel differ from the calculation?', a: 'Rolled bars vary in mass within the tolerance allowed by IS 1786, so actual weight can be a little above or below the theoretical D²/162 figure.' }
]
</script>
