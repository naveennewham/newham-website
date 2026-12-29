<template>
  <section class="section" :class="tone === 'tint' ? 'bg-ink-50' : ''">
    <div class="container-site">
      <UiSectionHeader eyebrow="Who we work with" title="Built around how your buyers search" lead="Buyers in each field look for a supplier differently. The site and the marketing follow that." />
      <ul class="mt-10 grid gap-6 md:grid-cols-3">
        <li v-for="i in industries" :key="i.slug">
          <NuxtLink :to="`/industries/${i.slug}`" class="card-hover flex h-full flex-col">
            <span class="icon-tile"><i :class="i.icon" aria-hidden="true"></i></span>
            <h3 class="mt-5 text-lg font-bold">{{ i.name }}</h3>
            <p class="mt-2 flex-1 text-sm leading-relaxed text-ink-600">{{ i.summary }}</p>
            <span class="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">How we help <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i></span>
          </NuxtLink>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
import { industries } from '~/data/industries'
defineProps<{ tone?: 'tint' }>()
</script>
