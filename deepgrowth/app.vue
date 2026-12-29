<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup lang="ts">
// The only titleTemplate that takes effect (a function in nuxt.config is not carried into the app).
useHead({
  meta: [{ property: 'og:site_name', content: 'DeepGrowth' }],
  titleTemplate: (chunk?: string) => (chunk ? `${chunk} | DeepGrowth` : 'DeepGrowth — website, AI marketing and lead generation')
})
</script>
