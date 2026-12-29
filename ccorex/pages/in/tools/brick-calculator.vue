<template>
  <IndiaToolsShell
    slug="brick-calculator"
    seo-title="Brick Calculator: Bricks, Cement & Sand for a Wall"
    seo-description="Free brick calculator for India: number of bricks, cement bags and sand for a 9 inch or 4.5 inch wall, for modular or conventional bricks and 1:4 to 1:6 mortar."
    eyebrow="Free calculator · Site materials"
    h1="Brick calculator: bricks, cement and sand"
    lead="Enter the wall length, height and thickness to see how many bricks you need and the cement and sand for the mortar."
    disclaimer="An estimate with 10 mm joints and a dry mortar factor of 1.33. Brick sizes vary by kiln; measure a sample of your bricks."
    :nudge="{ title: 'Estimating every wall on every project?', text: 'DeepPMS builds the zero-cost budget from your own rate analysis and checks each material PO and labour order against it.' }"
    :cta="{ eyebrow: 'Budgets in DeepPMS', text: 'BOQ to zero-cost budget, quotes compared against it, work, labour and purchase orders, and running bills certified against the order.', label: 'Explore DeepPMS' }"
    :faqs="faqs"
  >
    <IndiaToolsBrickCalculator />
    <template #method>
      <ol>
        <li>Volume of brickwork = length × height × thickness, less openings.</li>
        <li>Bricks = volume ÷ volume of one brick with a 10 mm joint. A modular brick (190 × 90 × 90 mm) becomes 200 × 100 × 100 mm, so 500 bricks per m³.</li>
        <li>Wet mortar = brickwork volume − volume of the bricks themselves. Dry mortar = wet × 1.33.</li>
        <li>Cement = dry mortar ÷ (1 + n) × 1,440 kg ÷ 50 kg a bag for a 1 : n mix; sand = dry mortar × n ÷ (1 + n).</li>
      </ol>
      <p>Then plaster the wall with the <NuxtLink to="/in/tools/plaster-calculator">plaster calculator</NuxtLink>, or price it with <NuxtLink to="/in/resources/rate-analysis-construction">rate analysis</NuxtLink>.</p>
    </template>
  </IndiaToolsShell>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'india' })
const faqs = [
  { q: 'How many bricks are in 1 m³ of brickwork?', a: 'About 500 modular bricks (190 × 90 × 90 mm) with 10 mm joints, or about 408 conventional bricks (230 × 110 × 75 mm). Add 3 to 5% for breakage.' },
  { q: 'How many bricks for a 9 inch wall per square metre?', a: 'A 230 mm wall is 0.23 m³ per m², so about 115 modular bricks per m² before wastage.' },
  { q: 'Which mortar ratio should I use?', a: '1 : 6 is common for 9 inch walls and 1 : 4 for 4.5 inch partition walls, but follow the specification for your project.' },
  { q: 'How much cement for 1 m³ of brickwork in 1:6?', a: 'With modular bricks, about 1.26 bags: 0.23 m³ wet mortar × 1.33 = 0.31 m³ dry, of which one seventh is cement.' },
  { q: 'Why is mortar multiplied by 1.33?', a: 'Dry cement and sand shrink in volume when mixed with water and fill the frog and joints, so about a third more dry material is needed.' }
]
</script>
