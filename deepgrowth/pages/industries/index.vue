<template>
  <div>
    <section class="relative overflow-hidden bg-hero text-white">
      <div class="bg-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true"></div>
      <div class="container-site relative py-20 lg:py-24">
        <p class="eyebrow-dark">Industries</p>
        <h1 class="h-display mt-4 max-w-3xl text-white">Websites and marketing by industry</h1>
        <p class="lead-dark mt-6 max-w-2xl">The package is the same: website, AI marketing and lead generation. What changes is how your buyers search and what they need to see before they enquire.</p>
      </div>
    </section>
    <PageIndustryLinks />
    <UiCtaBand />
  </div>
</template>

<script setup lang="ts">
const config = useRuntimeConfig()
useSeoMeta({
  title: 'Websites and marketing by industry',
  description: 'How DeepGrowth adapts website development, AI marketing and lead generation for construction, B2B software and services, and local service businesses.',
  ogTitle: 'Industries | DeepGrowth',
  ogDescription: 'Website, AI marketing and lead generation, adapted to how buyers in your field search.'
})
useHead({ link: [{ rel: 'canonical', href: `${config.public.siteUrl}/industries` }] })
</script>
