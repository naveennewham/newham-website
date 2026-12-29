<template>
  <div>
    <section class="relative overflow-hidden bg-hero text-white">
      <div class="bg-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true"></div>
      <div class="container-site relative py-20 lg:py-24">
        <p class="eyebrow-dark">Guides</p>
        <h1 class="h-display mt-4 max-w-3xl text-white">Plain guides to websites, search and leads</h1>
        <p class="lead-dark mt-6 max-w-2xl">Short answers to the questions businesses ask us most, written without jargon and without invented numbers.</p>
      </div>
    </section>
    <section class="section">
      <div class="container-site"><PageGuideCards /></div>
    </section>
    <UiCtaBand />
  </div>
</template>

<script setup lang="ts">
const config = useRuntimeConfig()
useSeoMeta({
  title: 'Guides: websites, AI search, SEO and lead generation',
  description: 'Plain guides from DeepGrowth on AI search visibility, website lead generation, SEO versus Google Ads, and tracking where leads come from.',
  ogTitle: 'Guides | DeepGrowth',
  ogDescription: 'Short, plain answers on websites, AI search visibility, SEO and lead generation.'
})
useHead({ link: [{ rel: 'canonical', href: `${config.public.siteUrl}/guides` }] })
</script>
