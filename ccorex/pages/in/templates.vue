<template>
  <div>
    <section class="relative overflow-hidden bg-hero text-white">
      <div class="bg-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true"></div>
      <div class="container-site relative pb-14 pt-14 lg:pt-16">
        <p class="eyebrow-dark">Free templates · India</p>
        <h1 class="h-display mt-4 max-w-4xl text-white">Free Excel templates for contractors and payroll teams</h1>
        <p class="lead-dark mt-5 max-w-2xl">Work order, rate analysis, BBS, DPR, RA bill, salary slip, gratuity and contract labour formats, with the formulas already in. Download any of them free.</p>
      </div>
    </section>

    <section v-for="(group, gi) in groups" :key="group.name" class="section-tight" :class="gi % 2 ? 'bg-ink-50' : ''">
      <div class="container-site">
        <UiSectionHeader eyebrow="Templates" :title="group.name" />
        <ul class="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <li v-for="t in group.items" :id="t.slug" :key="t.slug" class="card flex h-full flex-col">
            <span class="icon-tile"><i :class="t.icon" aria-hidden="true"></i></span>
            <h2 class="mt-4 text-lg font-semibold text-ink-900">{{ t.name }}</h2>
            <p class="mt-2 text-sm leading-relaxed text-ink-600">{{ t.summary }}</p>
            <ul class="mt-3 flex-1 space-y-1 text-sm text-ink-700">
              <li v-for="x in t.inside" :key="x" class="flex gap-2"><i class="fa-solid fa-check mt-1 text-xs text-brand-600" aria-hidden="true"></i>{{ x }}</li>
            </ul>
            <div v-if="open === t.slug" class="mt-5">
              <GuideDownloadGate :file="t.file" :title="`${t.name} (Excel)`" :guide="t.slug" source="/in/templates" region="IN" :app="appOf(t)" cta="Get the free template" />
            </div>
            <div v-else class="mt-5 flex flex-wrap items-center gap-3">
              <button type="button" class="btn-primary" @click="open = t.slug"><i class="fa-solid fa-file-excel text-xs" aria-hidden="true"></i> Get it free</button>
              <NuxtLink :to="`/in/resources/${t.guide}`" class="text-sm font-semibold text-brand-700 hover:text-brand-800">Read the guide</NuxtLink>
            </div>
          </li>
        </ul>
      </div>
    </section>

    <UiCtaBand title="Outgrown the spreadsheets?" lead="DeepPMS issues work orders from approved quotes, certifies running bills against the order and holds labour bills until PF and ESI challans are in. DeepHR runs payroll with PF, ESI, PT and TDS on every run." primary-to="/in/contact" secondary-label="Free calculators" secondary-to="/in/tools" />
  </div>
</template>

<script setup lang="ts">
import { indiaTemplates, type IndiaTemplate } from '~/data/indiaTemplates'
import { indiaApps } from '~/data/india'
definePageMeta({ layout: 'india' })
const open = ref('')
const order = ['Site and contracts', 'Billing and payments', 'Payroll and labour'] as const
const groups = order.map((name) => ({ name, items: indiaTemplates.filter((t) => t.group === name) }))
const appOf = (t: IndiaTemplate) => { const a = indiaApps.find((x) => x.slug === t.app); return a ? { name: a.name, slug: a.slug } : null }
const site = useRuntimeConfig().public.siteUrl as string
const title = 'Free Construction & Payroll Excel Templates (India)'
const description = 'Free Excel templates for Indian contractors: work order format, rate analysis, bar bending schedule, DPR, RA bill, salary slip, gratuity register, MSME payment tracker and contract labour compliance.'
useSeoMeta({ title, description, ogTitle: `${title} | CCorex`, ogDescription: description, ogLocale: 'en_IN' })
useHead({
  htmlAttrs: { lang: 'en-IN' },
  link: [{ rel: 'canonical', href: `${site}/in/templates` }],
  script: [{ type: 'application/ld+json', innerHTML: JSON.stringify({
    '@context': 'https://schema.org', '@type': 'CollectionPage', name: title, url: `${site}/in/templates`, description, inLanguage: 'en-IN',
    mainEntity: { '@type': 'ItemList', itemListElement: indiaTemplates.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, url: `${site}/in/templates#${t.slug}` })) }
  }) }]
})
</script>
