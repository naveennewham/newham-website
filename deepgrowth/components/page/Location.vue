<template>
  <div>
    <section class="relative overflow-hidden bg-hero text-white">
      <div class="bg-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true"></div>
      <div class="container-site relative grid items-center gap-12 py-20 lg:grid-cols-[1.3fr_1fr] lg:py-24">
        <div>
          <p class="eyebrow-dark"><i class="fa-solid fa-location-dot" aria-hidden="true"></i>{{ loc.city }}</p>
          <h1 class="mt-4 font-display text-4xl font-bold leading-[1.08] text-white sm:text-5xl">{{ loc.h1 }}</h1>
          <p class="lead-dark mt-6 max-w-xl">{{ loc.lead }}</p>
          <div class="mt-8 flex flex-wrap gap-3">
            <NuxtLink to="/contact" class="btn-accent">Book a discovery call <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i></NuxtLink>
            <NuxtLink to="/how-it-works" class="btn-ghost-dark">How it works</NuxtLink>
          </div>
        </div>
        <address class="theme-keep rounded-3xl border border-white/10 bg-white/5 p-6 not-italic backdrop-blur sm:p-8">
          <p class="text-xs font-semibold uppercase tracking-[0.14em] text-cyan-400">Our {{ loc.city }} office</p>
          <p class="mt-3 leading-relaxed text-white"><template v-for="(l, i) in loc.office" :key="l">{{ l }}<br v-if="i < loc.office.length - 1" /></template></p>
          <p class="mt-4 text-sm"><a href="mailto:admin@newhamtech.com" class="font-semibold text-white hover:text-cyan-400">admin@newhamtech.com</a></p>
          <p class="mt-1 text-sm"><a href="tel:+6587848588" class="font-semibold text-white hover:text-cyan-400">+65 8784 8588</a></p>
        </address>
      </div>
    </section>

    <section class="section">
      <div class="container-site">
        <UiSectionHeader eyebrow="What we do" :title="`Three services for businesses in ${loc.city}`" lead="Planned together and delivered by one team, so each part is built to feed the next." />
        <ul class="mt-12 grid gap-6 lg:grid-cols-3">
          <li v-for="(s, i) in services" :key="s.slug">
            <NuxtLink :to="`/services/${s.slug}`" class="card-hover flex h-full flex-col">
              <span class="flex items-center justify-between">
                <span class="icon-tile" :class="s.ai ? '!bg-ai-50 !text-ai-700' : ''"><i :class="s.icon" aria-hidden="true"></i></span>
                <span class="eyebrow">0{{ i + 1 }} · {{ s.stage }}</span>
              </span>
              <h3 class="mt-5 text-xl font-bold">{{ s.name }}</h3>
              <p class="mt-2 flex-1 text-sm leading-relaxed text-ink-600">{{ s.summary }}</p>
              <span class="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">{{ s.name }} <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i></span>
            </NuxtLink>
          </li>
        </ul>
      </div>
    </section>

    <section class="section bg-ink-50">
      <div class="container-site">
        <UiSectionHeader :eyebrow="`In ${loc.city}`" title="What is different here" />
        <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <UiFeatureCard v-for="f in loc.facts" :key="f.title" :icon="f.icon" :title="f.title" :text="f.text" />
        </div>
      </div>
    </section>

    <PageIndustryLinks />

    <section class="section bg-ink-50">
      <div class="container-site grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <UiSectionHeader eyebrow="Questions" :title="`Working with us in ${loc.city}`" />
        <UiFaqList :items="loc.faqs" />
      </div>
    </section>

    <UiCtaBand />
  </div>
</template>

<script setup lang="ts">
import { services } from '~/data/services'
import { locationBySlug } from '~/data/locations'

const props = defineProps<{ slug: string }>()
const loc = locationBySlug(props.slug)!
const config = useRuntimeConfig()
useSeoMeta({ title: loc.seo.title, description: loc.seo.description, ogTitle: `${loc.seo.title} | DeepGrowth`, ogDescription: loc.seo.description })
useHead({ link: [{ rel: 'canonical', href: `${config.public.siteUrl}/${loc.slug}` }] })
</script>
