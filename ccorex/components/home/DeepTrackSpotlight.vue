<template>
  <!-- DeepTrack is what most recent enquiries ask about, so it gets its own band near the top. -->
  <section class="section-tight border-b border-ink-100 bg-amber-50" aria-labelledby="deeptrack-spotlight-title">
    <div class="container-site grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:items-center">
      <div>
        <p class="eyebrow"><i class="fa-solid fa-diagram-project" aria-hidden="true"></i> Most requested · DeepTrack</p>
        <h2 id="deeptrack-spotlight-title" class="h-section mt-3">Run every project's budget, purchasing and claims in one place</h2>
        <p class="lead mt-4">DeepTrack is construction cost control and project delivery for contractors: approved budgets, purchase request to PO to invoice with matching, timesheets on the job, and progress claims with retention, 9% GST and a PDF certificate.</p>
        <ul class="mt-6 grid gap-3 sm:grid-cols-2">
          <li v-for="p in points" :key="p" class="flex items-start gap-2 text-sm text-ink-700"><i class="fa-solid fa-circle-check mt-0.5 text-brand-600" aria-hidden="true"></i>{{ p }}</li>
        </ul>
        <div class="mt-8 flex flex-wrap gap-3">
          <NuxtLink to="/contact?app=deeptrack" class="btn-primary" @click="track('demo')">Book a DeepTrack demo</NuxtLink>
          <NuxtLink to="/products/deeptrack" class="btn-secondary" @click="track('product')">See DeepTrack</NuxtLink>
        </div>
      </div>
      <NuxtLink to="/products/deeptrack" class="block overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-card" aria-label="DeepTrack dashboard" @click="track('screenshot')">
        <img src="/images/product/deeptrack-overview.webp" alt="DeepTrack dashboard with projects, budget overview and monthly revenue" width="1800" height="1017" loading="lazy" decoding="async" class="h-auto w-full" />
      </NuxtLink>
    </div>
  </section>
</template>

<script setup lang="ts">
const points = [
  'Budgets approved by GM, and MD above your threshold',
  'Invoices matched to PO and site delivery before payment',
  'Timesheets coded to project and BCA workhead',
  'Sold on its own, or with DeepCost and DeepHR'
]
const { $track } = useNuxtApp()
const track = (target: string) => $track.event('cta_click', { location: 'home_deeptrack_spotlight', target })
</script>
