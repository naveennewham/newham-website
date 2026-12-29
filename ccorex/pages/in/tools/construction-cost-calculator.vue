<template>
  <IndiaToolsShell
    slug="construction-cost-calculator"
    seo-title="House Construction Cost Calculator (India): Cost & Materials"
    seo-description="Free house construction cost calculator for India: total cost from built-up area, floors and your rate per sq ft, plus cement, steel, sand, aggregate and bricks by thumb rule, priced at your local rates."
    eyebrow="Free calculator · Site materials"
    h1="House construction cost calculator"
    lead="Enter the built-up area, floors and the rate per sq ft from your builder to see the total cost, and the cement, steel, sand, aggregate and bricks it needs."
    disclaimer="An early-stage estimate. Thumb-rule quantities suit an RCC-framed house; a BOQ from your drawings gives exact quantities. We do not publish construction rates: use quotes for your city and specification."
    :nudge="{ title: 'Building more than one house a year?', text: 'DeepPMS turns the client BOQ into a material and labour budget from your own rate analysis and checks every purchase order against it.' }"
    :cta="{ eyebrow: 'Cost control in DeepPMS', text: 'BOQ to zero-cost budget, work, labour and purchase orders checked against it, and running bills certified against the order.', label: 'Explore DeepPMS' }"
    :faqs="faqs"
  >
    <IndiaToolsHouseCostCalculator />
    <template #method>
      <ol>
        <li>Built-up area = area per floor × number of floors.</li>
        <li>Construction cost = built-up area × your rate per sq ft, plus a percentage for design, approvals and contingency.</li>
        <li>Main materials by thumb rule, per sq ft of built-up area: cement 0.4 bags, steel 4 kg, sand 1.816 cft, aggregate 1.35 cft and bricks 8.</li>
      </ol>
      <p>For accurate quantities, work from the drawings with the <NuxtLink to="/in/tools/concrete-calculator">concrete</NuxtLink>, <NuxtLink to="/in/tools/brick-calculator">brick</NuxtLink>, <NuxtLink to="/in/tools/plaster-calculator">plaster</NuxtLink> and <NuxtLink to="/in/tools/steel-weight-calculator">steel</NuxtLink> calculators, and price items with <NuxtLink to="/in/resources/rate-analysis-construction">rate analysis</NuxtLink>.</p>
    </template>
  </IndiaToolsShell>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'india' })
const faqs = [
  { q: 'How is house construction cost calculated?', a: 'Multiply the total built-up area (all floors) by the rate per sq ft for your city and specification, then add design, approval and contingency costs. For a closer figure, prepare a BOQ from the drawings and price it item by item.' },
  { q: 'How much cement is needed per sq ft?', a: 'A common thumb rule for an RCC-framed house is about 0.4 bags of cement per sq ft of built-up area. A 1,000 sq ft floor needs about 400 bags.' },
  { q: 'How much steel is needed per sq ft?', a: 'About 4 kg per sq ft of built-up area as a thumb rule for a residential RCC frame, so roughly 4 tonnes for 1,000 sq ft. Structural design sets the actual figure.' },
  { q: 'Why does this calculator not show a rate?', a: 'Construction rates differ widely by city, soil, design, specification and finishes, and change often. Use quotes from builders or contractors near you, then enter the rate here.' },
  { q: 'Is built-up area the same as carpet area?', a: 'No. Built-up area includes the walls and is usually 10 to 20% more than carpet area. Construction cost is normally quoted per sq ft of built-up area.' }
]
</script>
