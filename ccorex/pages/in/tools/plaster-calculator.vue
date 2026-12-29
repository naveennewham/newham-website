<template>
  <IndiaToolsShell
    slug="plaster-calculator"
    seo-title="Plaster Calculator: Cement & Sand for 12 mm and 20 mm Plaster"
    seo-description="Free plaster calculator for India: cement bags and sand for 6, 12, 15 or 20 mm plaster in 1:3 to 1:6 mortar from the wall or ceiling area, with an allowance for uneven surfaces."
    eyebrow="Free calculator · Site materials"
    h1="Plaster calculator: cement and sand"
    lead="Enter the area, thickness and mix to see the cement bags and sand for internal walls, external walls or ceilings."
    disclaimer="An estimate with a dry mortar factor of 1.27 and your allowance for uneven surfaces and wastage."
    :nudge="{ title: 'Plastering contractors billing by the square metre?', text: 'DeepPMS certifies each labour contractor’s running bill against the labour order’s quantity and rate, and holds it until that month’s PF and ESI challans are uploaded.' }"
    :cta="{ eyebrow: 'Labour orders in DeepPMS', text: 'Labour quotes compared against the budget, labour orders with a PDF, and labour bills certified against the order with TDS and retention.', label: 'Explore DeepPMS' }"
    :faqs="faqs"
  >
    <IndiaToolsPlasterCalculator />
    <template #method>
      <ol>
        <li>Wet volume = area × thickness, plus an allowance for uneven surfaces, joints and wastage (often 20%).</li>
        <li>Dry volume = wet volume × 1.27.</li>
        <li>For a 1 : n mix, cement = dry ÷ (1 + n) × 1,440 kg ÷ 50 kg a bag; sand = dry × n ÷ (1 + n).</li>
      </ol>
      <table>
        <thead><tr><th>Surface</th><th>Usual thickness</th><th>Usual mix</th></tr></thead>
        <tbody>
          <tr><td>Ceiling</td><td>6 mm</td><td>1 : 3</td></tr>
          <tr><td>Internal wall</td><td>12 mm</td><td>1 : 6 or 1 : 5</td></tr>
          <tr><td>External wall</td><td>20 mm (two coats)</td><td>1 : 4</td></tr>
        </tbody>
      </table>
      <p>Follow the specification for your project. For the wall itself, use the <NuxtLink to="/in/tools/brick-calculator">brick calculator</NuxtLink>.</p>
    </template>
  </IndiaToolsShell>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'india' })
const faqs = [
  { q: 'How much cement for 100 m² of 12 mm plaster in 1:6?', a: 'About 7.52 bags with a 20% allowance: 100 × 0.012 × 1.2 = 1.44 m³ wet, × 1.27 = 1.83 m³ dry, one seventh of which is cement (1,440 kg/m³, 50 kg bags).' },
  { q: 'Why multiply by 1.27?', a: 'Dry cement and sand lose volume when water is added, so about 27% more dry material is needed than the wet volume of plaster.' },
  { q: 'What thickness should internal plaster be?', a: '12 mm is usual for internal walls, 6 mm for ceilings and 20 mm in two coats for external walls, but follow your project specification.' },
  { q: 'How do I convert square feet to square metres?', a: 'Divide by 10.764. For example, 1,000 sq ft is about 92.9 m².' },
  { q: 'Should openings be deducted?', a: 'Measurement rules differ by contract and schedule; many deduct openings above a set size and add the reveals. Use the method in your contract.' }
]
</script>
