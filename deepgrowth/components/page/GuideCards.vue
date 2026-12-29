<template>
  <ul class="grid gap-6 md:grid-cols-2" :class="list.length > 2 ? 'lg:grid-cols-3' : ''">
    <li v-for="g in list" :key="g.slug">
      <NuxtLink :to="`/guides/${g.slug}`" class="card-hover flex h-full flex-col">
        <span class="eyebrow">{{ serviceName(g.service) }} · {{ g.minutes }} min read</span>
        <h3 class="mt-3 text-lg font-bold leading-snug">{{ g.title }}</h3>
        <p class="mt-2 flex-1 text-sm leading-relaxed text-ink-600">{{ g.description }}</p>
        <span class="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">Read the guide <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i></span>
      </NuxtLink>
    </li>
  </ul>
</template>

<script setup lang="ts">
import { guides } from '~/data/guides'
import { serviceBySlug } from '~/data/services'

// only: guides for one service. exclude: leave one out (the guide being read). limit: at most this many.
const props = defineProps<{ only?: string; exclude?: string; limit?: number }>()
const list = computed(() => guides.filter((g) => (!props.only || g.service === props.only) && g.slug !== props.exclude).slice(0, props.limit ?? guides.length))
const serviceName = (slug: string) => serviceBySlug(slug)?.name ?? 'Guide'
</script>
