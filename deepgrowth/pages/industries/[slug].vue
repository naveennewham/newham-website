<template>
  <div>
    <section class="relative overflow-hidden bg-hero text-white">
      <div class="bg-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true"></div>
      <div class="container-site relative py-20 lg:py-24">
        <p class="eyebrow-dark"><NuxtLink to="/industries" class="hover:text-white">Industries</NuxtLink> · {{ ind.name }}</p>
        <h1 class="mt-4 max-w-4xl font-display text-4xl font-bold leading-[1.08] text-white sm:text-5xl">{{ ind.h1 }}</h1>
        <p class="lead-dark mt-6 max-w-2xl">{{ ind.lead }}</p>
        <div class="mt-8 flex flex-wrap gap-3">
          <NuxtLink to="/contact" class="btn-accent">Book a discovery call <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i></NuxtLink>
          <NuxtLink to="/how-it-works" class="btn-ghost-dark">How it works</NuxtLink>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container-site grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <UiSectionHeader eyebrow="How your buyers search" title="Start from what they look for" />
          <p v-if="ind.note" class="mt-6 rounded-2xl border border-brand-100 bg-brand-50 p-5 text-sm leading-relaxed text-brand-900">{{ ind.note }}</p>
        </div>
        <ul class="space-y-4">
          <li v-for="b in ind.buyers" :key="b" class="card flex gap-4"><i class="fa-solid fa-magnifying-glass mt-1 text-brand-600" aria-hidden="true"></i><span class="leading-relaxed text-ink-700">{{ b }}</span></li>
        </ul>
      </div>
    </section>

    <section class="section bg-ink-50">
      <div class="container-site">
        <UiSectionHeader center eyebrow="What we do" :title="`The package for ${ind.name.toLowerCase().replace('b2b', 'B2B')}`" />
        <ul class="mt-12 grid gap-6 lg:grid-cols-3">
          <li v-for="(p, i) in ind.plan" :key="p.title">
            <NuxtLink :to="`/services/${services[i]!.slug}`" class="card-hover flex h-full flex-col">
              <span class="icon-tile"><i :class="p.icon" aria-hidden="true"></i></span>
              <span class="eyebrow mt-5">0{{ i + 1 }} · {{ p.title }}</span>
              <h3 class="mt-1 text-lg font-bold">{{ services[i]!.name }}</h3>
              <p class="mt-2 flex-1 text-sm leading-relaxed text-ink-600">{{ p.text }}</p>
              <span class="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">{{ services[i]!.name }} <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i></span>
            </NuxtLink>
          </li>
        </ul>
      </div>
    </section>

    <section class="section">
      <div class="container-site grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <UiSectionHeader eyebrow="Questions" :title="`From ${ind.name.toLowerCase().replace('b2b', 'B2B')} firms`" />
        <UiFaqList :items="ind.faqs" />
      </div>
    </section>

    <section class="section bg-ink-50">
      <div class="container-site">
        <UiSectionHeader eyebrow="Guides" title="Read before you decide" />
        <div class="mt-10"><PageGuideCards :limit="3" /></div>
      </div>
    </section>

    <UiCtaBand />
  </div>
</template>

<script setup lang="ts">
import { services } from '~/data/services'
import { industryBySlug } from '~/data/industries'

const found = industryBySlug(String(useRoute().params.slug))
if (!found) throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
const ind = found
const config = useRuntimeConfig()
useSeoMeta({ title: ind.seo.title, description: ind.seo.description, ogTitle: `${ind.seo.title} | DeepGrowth`, ogDescription: ind.seo.description })
useHead({ link: [{ rel: 'canonical', href: `${config.public.siteUrl}/industries/${ind.slug}` }] })
</script>
