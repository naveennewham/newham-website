<template>
  <div>
    <section class="relative overflow-hidden bg-hero text-white">
      <div class="bg-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true"></div>
      <div class="container-site relative pb-14 pt-14 lg:pt-16">
        <p class="eyebrow-dark">Guides · India</p>
        <h1 class="h-display mt-4 max-w-4xl text-white">Guides for contractors and payroll teams in India</h1>
        <p class="lead-dark mt-5 max-w-2xl">RA bills, retention, escalation, material reconciliation, TDS, GST and statutory payroll, explained with worked examples and the current rules.</p>
        <NuxtLink to="/in/templates" class="btn-primary mt-7"><i class="fa-solid fa-file-excel text-xs" aria-hidden="true"></i> Free Excel templates</NuxtLink>
      </div>
    </section>

    <section v-for="sec in sections" :key="sec.title" class="section-tight" :class="sec.tint ? 'bg-ink-50' : ''">
      <div class="container-site">
        <UiSectionHeader :eyebrow="sec.eyebrow" :title="sec.title" />
        <ul class="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <li v-for="p in sec.items" :key="p.slug">
            <NuxtLink :to="`/in/resources/${p.slug}`" class="card card-hover flex h-full flex-col">
              <p class="text-xs font-semibold uppercase tracking-wider text-ink-500">{{ p.minutes }} min read</p>
              <h2 class="mt-2 text-lg font-semibold text-ink-900">{{ p.title }}</h2>
              <p class="mt-2 flex-1 text-sm leading-relaxed text-ink-600">{{ p.description }}</p>
              <span class="mt-5 text-sm font-semibold text-brand-700">Read the guide <i class="fa-solid fa-arrow-right ml-1 text-xs" aria-hidden="true"></i></span>
            </NuxtLink>
          </li>
        </ul>
      </div>
    </section>

    <section class="section-tight">
      <div class="container-site">
        <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <UiSectionHeader eyebrow="Free calculators" title="Work it out now" />
          <NuxtLink to="/in/tools" class="btn-secondary shrink-0">All calculators</NuxtLink>
        </div>
        <ul class="mt-8 grid gap-4 md:grid-cols-3">
          <li v-for="t in indiaTools" :key="t.slug">
            <NuxtLink :to="indiaToolPath(t)" class="card card-hover flex h-full items-start gap-4">
              <span class="icon-tile shrink-0"><i :class="t.icon" aria-hidden="true"></i></span>
              <span><span class="block font-semibold text-ink-900">{{ t.name }}</span><span class="mt-1 block text-sm text-ink-600">{{ t.short }}</span></span>
            </NuxtLink>
          </li>
        </ul>
      </div>
    </section>
    <UiCtaBand title="Stop doing it in Excel" lead="DeepPMS runs budgets, orders and RA bills; DeepHR runs attendance and payroll with PF, ESI, PT and TDS." primary-to="/in/contact" secondary-label="CCorex for India" secondary-to="/in" />
  </div>
</template>

<script setup lang="ts">
import { indiaTools, indiaToolPath } from '~/data/indiaTools'
definePageMeta({ layout: 'india' })
const { data } = await useAsyncData('in-guides', async () => (await import('~/utils/indiaGuides')).indiaGuides.map((g) => ({ slug: g.slug, title: g.title, description: g.description, minutes: g.minutes, related: g.related })))
const all = data.value ?? []
const sections = [
  { eyebrow: 'Contractors', title: 'Billing, contracts and cost control', items: all.filter((g) => g.related !== '/in/products/deephr'), tint: false },
  { eyebrow: 'Payroll', title: 'Indian payroll and labour law', items: all.filter((g) => g.related === '/in/products/deephr'), tint: true }
].filter((s) => s.items.length)
const site = useRuntimeConfig().public.siteUrl as string
const description = 'Free guides for Indian contractors and payroll teams: RA bills, retention, price escalation, cement reconciliation, TDS, GST on works contracts, PF, ESI and professional tax.'
useSeoMeta({ title: 'Construction & Payroll Guides for India', description, ogLocale: 'en_IN' })
useHead({ htmlAttrs: { lang: 'en-IN' }, link: [{ rel: 'canonical', href: `${site}/in/resources` }] })
</script>
