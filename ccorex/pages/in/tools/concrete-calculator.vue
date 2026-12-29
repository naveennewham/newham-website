<template>
  <IndiaToolsShell
    slug="concrete-calculator"
    seo-title="Concrete Calculator: Cement, Sand & Aggregate (M20, M25)"
    seo-description="Free concrete calculator for India: cement bags, sand and aggregate in m³ and cft for M10, M15, M20 and M25 nominal mixes, from length, width and depth or the volume, with water."
    eyebrow="Free calculator · Site materials"
    h1="Concrete calculator: cement, sand and aggregate"
    lead="Enter the slab, beam, column or footing size (or the volume) and the grade to see how many cement bags and how much sand, aggregate and water a nominal mix needs."
    disclaimer="An estimate for nominal mixes. Design mixes (M25 and above on most projects) follow the approved mix design, which usually needs less cement."
    :nudge="{ title: 'Working out materials for every BOQ line?', text: 'DeepPMS turns the client BOQ into a zero-cost material and labour budget from your own rate analysis, then checks every purchase order against it.' }"
    :cta="{ eyebrow: 'Material budgets in DeepPMS', text: 'Unit rate analysis templates hold the material per unit for each item. Apply them to the BOQ for the project budget, and POs above the budgeted rate or quantity go to the MD.', label: 'Explore DeepPMS' }"
    :faqs="faqs"
  >
    <IndiaToolsConcreteCalculator />
    <template #method>
      <table>
        <thead><tr><th>Grade</th><th>Nominal mix (cement : sand : aggregate)</th><th>Cement per m³</th></tr></thead>
        <tbody>
          <tr><td>M10</td><td>1 : 3 : 6</td><td>4.44 bags</td></tr>
          <tr><td>M15</td><td>1 : 2 : 4</td><td>6.34 bags</td></tr>
          <tr><td>M20</td><td>1 : 1.5 : 3</td><td>8.06 bags</td></tr>
          <tr><td>M25</td><td>1 : 1 : 2</td><td>11.09 bags</td></tr>
        </tbody>
      </table>
      <h3>Steps</h3>
      <ol>
        <li>Wet volume = length × width × depth, plus wastage.</li>
        <li>Dry volume = wet volume × 1.54 (voids in sand and aggregate and the shrinkage when water is added).</li>
        <li>Each material = dry volume × its share of the mix (for M20, cement is 1 of 5.5 parts).</li>
        <li>Cement in bags = cement m³ × 1,440 kg/m³ ÷ 50 kg. Water = cement kg × the water-cement ratio.</li>
      </ol>
      <p>For a full estimate, see <NuxtLink to="/in/resources/rate-analysis-construction">rate analysis in construction</NuxtLink>, and the <NuxtLink to="/in/tools/steel-weight-calculator">steel weight calculator</NuxtLink> for reinforcement.</p>
    </template>
  </IndiaToolsShell>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'india' })
const faqs = [
  { q: 'How many cement bags are needed for 1 m³ of M20 concrete?', a: 'About 8.06 bags for a 1 : 1.5 : 3 nominal mix: 1.54 m³ dry volume × 1/5.5 × 1,440 kg ÷ 50 kg. Add wastage, usually 2 to 5%.' },
  { q: 'How much sand and aggregate for 1 m³ of M20?', a: 'About 0.42 m³ (14.8 cft) of sand and 0.84 m³ (29.7 cft) of 20 mm aggregate for a nominal 1 : 1.5 : 3 mix.' },
  { q: 'Why multiply by 1.54?', a: 'Dry sand and aggregate have voids that the cement paste fills, and the mix shrinks once water is added, so about 54% more dry material is needed than the wet volume.' },
  { q: 'What is the mix ratio of M25?', a: 'As a nominal mix it is 1 : 1 : 2. On most projects M25 and above are design mixes, where the proportions come from the approved mix design rather than a fixed ratio.' },
  { q: 'How do I convert m³ to cft?', a: 'Multiply by 35.31. One cubic metre is 35.31 cubic feet.' },
  { q: 'How much water is needed?', a: 'Cement weight × the water-cement ratio. At 0.5, 1 m³ of M20 needs about 200 litres. Follow the mix design and avoid adding water on site.' }
]
</script>
