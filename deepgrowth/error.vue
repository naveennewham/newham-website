<template>
  <NuxtLayout>
    <section class="relative overflow-hidden bg-hero text-white">
      <div class="bg-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true"></div>
      <div class="container-site relative py-24 lg:py-32">
        <p class="eyebrow-dark">{{ is404 ? 'Error 404' : 'Something went wrong' }}</p>
        <h1 class="h-display mt-4 max-w-3xl text-white">{{ is404 ? 'We could not find that page' : 'This page could not be loaded' }}</h1>
        <p class="lead-dark mt-6 max-w-xl">{{ is404 ? 'It may have moved when we updated the site.' : 'Please try again in a moment.' }}</p>
        <div class="mt-8 flex flex-wrap gap-3">
          <button type="button" class="btn-accent" @click="clearError({ redirect: '/' })">Go to the homepage</button>
          <NuxtLink to="/contact" class="btn-ghost-dark" @click="clearError()">Book a discovery call</NuxtLink>
        </div>
      </div>
    </section>
  </NuxtLayout>
</template>

<script setup lang="ts">
const props = defineProps<{ error: { statusCode?: number } }>()
const is404 = computed(() => props.error?.statusCode === 404)
// error.vue renders in place of app.vue, so app.vue's titleTemplate does not apply here.
// noindex only for real 404s (any other error can be a file that failed to load in a crawler).
const host = new URL(useRuntimeConfig().public.siteUrl as string).hostname
useHead({ titleTemplate: '%s | DeepGrowth' })
useSeoMeta({
  title: is404.value ? 'Page not found' : 'This page could not be loaded',
  description: is404.value
    ? `We could not find that page on ${host}. It may have moved when we updated the site. Go to the homepage or book a discovery call.`
    : `This ${host} page could not be loaded. Please try again in a moment, or go to the homepage.`,
  robots: is404.value ? 'noindex' : undefined
})
</script>
