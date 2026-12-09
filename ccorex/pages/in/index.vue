<template>
  <div>
    <!-- Hero -->
    <section class="relative overflow-hidden bg-hero text-white">
      <div class="bg-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true"></div>
      <div class="container-site relative grid items-center gap-12 pb-20 pt-16 lg:grid-cols-[1.15fr_1fr] lg:pt-20">
        <div>
          <p class="eyebrow-dark">CCorex India · Chennai</p>
          <h1 class="h-display mt-4 text-white">Project cost control and payroll for Indian construction companies</h1>
          <p class="lead-dark mt-6 max-w-xl">DeepPMS runs every rupee from the client BOQ to the certified bill. DeepHR runs attendance and Indian payroll with PF, ESI, PT and TDS. One login, with DeepAssist, PDF Editor and Deep Drive alongside.</p>
          <div class="mt-8 flex flex-wrap gap-3">
            <NuxtLink to="/in/contact" class="btn-accent" @click="track('hero')">Book a live demo <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i></NuxtLink>
            <NuxtLink to="/in/products/deeppms" class="btn-ghost-dark">See DeepPMS</NuxtLink>
          </div>
        </div>
        <ul class="grid gap-3" aria-label="CCorex apps for India">
          <li v-for="a in indiaApps.slice(0, 3)" :key="a.slug">
            <NuxtLink :to="a.to" class="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur hover:border-cyan-400/50">
              <UiAppIcon :app="a.slug" size="md" />
              <span>
                <span class="block text-[11px] font-semibold uppercase tracking-wider text-cyan-300">{{ a.category }}</span>
                <span class="block text-lg font-bold text-white">{{ a.name }}</span>
                <span class="mt-1 block text-sm text-ink-300">{{ a.summary }}</span>
              </span>
            </NuxtLink>
          </li>
        </ul>
      </div>
    </section>

    <!-- Why -->
    <section class="section">
      <div class="container-site">
        <UiSectionHeader eyebrow="The problem today" title="Budgets in one sheet, bills in another, payroll in a third" />
        <div class="mt-12 grid gap-4 md:grid-cols-3">
          <UiFeatureCard v-for="p in problems" :key="p.title" :icon="p.icon" :title="p.title" :text="p.text" tone="bg-rose-50 text-rose-600" />
        </div>
      </div>
    </section>

    <!-- DeepPMS -->
    <section class="section bg-ink-50">
      <div class="container-site grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p class="eyebrow flex items-center gap-2"><UiAppIcon app="deeppms" size="xs" />DeepPMS · Construction project management</p>
          <h2 class="h-section mt-3">Nothing is ordered or paid above the zero-cost budget without the MD</h2>
          <p class="mt-4 text-ink-700">Client BOQ, unit rate analysis, vendor and labour quotes, work, labour and purchase orders, running bills and certification, in one chain.</p>
          <div class="mt-5 flex flex-wrap items-center gap-3 text-sm text-ink-600">
            <span class="light-surface inline-flex rounded-lg bg-white px-3 py-1.5 ring-1 ring-ink-100"><img :src="deeppmsCustomer.logo" :alt="`${deeppmsCustomer.name} logo`" width="124" height="40" class="h-8 w-auto" loading="lazy" /></span>
            <span>In use at {{ deeppmsCustomer.name }} since {{ deeppmsCustomer.since }}.</span>
          </div>
          <NuxtLink to="/in/products/deeppms" class="btn-primary mt-6">Explore DeepPMS</NuxtLink>
        </div>
        <ul class="grid gap-3 sm:grid-cols-2">
          <li v-for="p in pmsPoints" :key="p" class="flex items-start gap-3 rounded-xl border border-ink-100 bg-white px-4 py-3 text-sm text-ink-800"><i class="fa-solid fa-check mt-1 text-xs text-brand-600" aria-hidden="true"></i>{{ p }}</li>
        </ul>
      </div>
    </section>

    <!-- DeepHR -->
    <section class="section">
      <div class="container-site grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p class="eyebrow flex items-center gap-2"><UiAppIcon app="deephr" size="xs" />DeepHR · HR & Indian payroll</p>
          <h2 class="h-section mt-3">Site attendance on the phone, payroll with every statutory deduction</h2>
          <p class="mt-4 text-ink-700">Face and GPS attendance flows into payroll with PF, ESI, professional tax, LWF and TDS, and the filings come out of the same pay run.</p>
          <NuxtLink to="/in/products/deephr" class="btn-primary mt-6">Explore DeepHR</NuxtLink>
        </div>
        <ul class="grid gap-3 sm:grid-cols-2">
          <li v-for="p in hrPoints" :key="p" class="flex items-start gap-3 rounded-xl border border-ink-100 bg-white px-4 py-3 text-sm text-ink-800"><i class="fa-solid fa-check mt-1 text-xs text-brand-600" aria-hidden="true"></i>{{ p }}</li>
        </ul>
      </div>
    </section>

    <!-- Common apps -->
    <section class="section bg-ink-50">
      <div class="container-site">
        <UiSectionHeader eyebrow="On the same login" title="DeepAssist, PDF Editor and Deep Drive" />
        <div class="mt-10 grid gap-4 md:grid-cols-3">
          <NuxtLink v-for="a in indiaApps.slice(2)" :key="a.slug" :to="a.to" class="card flex items-start gap-4 hover:border-brand-200">
            <UiAppIcon :app="a.slug" size="md" />
            <span><span class="block font-semibold text-ink-900">{{ a.name }}</span><span class="mt-1 block text-sm text-ink-600">{{ a.summary }}</span></span>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Free tools -->
    <section class="section-tight">
      <div class="container-site">
        <UiSectionHeader eyebrow="Free tools" title="Free calculators for contractors and payroll teams" />
        <ul class="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <li v-for="t in indiaTools" :key="t.slug">
            <NuxtLink :to="indiaToolPath(t)" class="card flex h-full flex-col gap-2 hover:border-brand-200">
              <span class="flex items-center gap-3"><i :class="t.icon" class="text-brand-600" aria-hidden="true"></i><span class="font-semibold text-ink-900">{{ t.name }}</span></span>
              <span class="text-sm leading-relaxed text-ink-600">{{ t.short }}</span>
            </NuxtLink>
          </li>
        </ul>
      </div>
    </section>

    <!-- FAQ -->
    <section class="section-tight">
      <div class="container-site grid gap-10 py-6 lg:grid-cols-[1fr_1.6fr]">
        <UiSectionHeader eyebrow="FAQ" title="Questions we are asked" />
        <UiFaqList :items="faqs" />
      </div>
    </section>

    <UiCtaBand title="See CCorex on your own project and payroll" lead="Book a 30-minute live demo with our Chennai team. Bring a client BOQ or last month’s salary sheet and we will run it in DeepPMS or DeepHR." primary-to="/in/contact" secondary-label="See DeepPMS" secondary-to="/in/products/deeppms" />
  </div>
</template>

<script setup lang="ts">
import { indiaApps, indiaCompany, hreflangLinks, deeppmsCustomer } from '~/data/india'
import { indiaTools, indiaToolPath } from '~/data/indiaTools'
definePageMeta({ layout: 'india' })
const problems = [
  { icon: 'fa-solid fa-table', title: 'Cost known only at the end', text: 'The BOQ, the budget and the vendor bills live in different sheets, so overruns show up after the money is spent.' },
  { icon: 'fa-solid fa-file-invoice', title: 'Bills paid without a check', text: 'Running bills are certified without comparing quantity and rate against the order.' },
  { icon: 'fa-solid fa-user-clock', title: 'Payroll rebuilt every month', text: 'Site attendance is typed in by hand, then PF, ESI, PT and TDS are worked out in a spreadsheet.' }
]
const pmsPoints = ['Client BOQ with NT flags', 'Zero-cost budget from URA templates', 'Vendor and labour quote comparison', 'Numbered work, labour and purchase orders', 'Running bills checked against the order', 'BOQ vs budget vs certified vs claimed']
const hrPoints = ['Face & GPS attendance', 'PF, ESI, PT (14 states) and LWF', 'TDS, old and new regime', 'ECR, 24Q and Form 16 Part B', 'Loans and full & final settlement', 'Payroll journal for Tally']
const faqs = [
  { q: 'What is CCorex?', a: 'CCorex is a suite of apps for construction companies on one login. In India it offers DeepPMS for project cost control, DeepHR for attendance and Indian payroll, DeepAssist, an AI assistant, plus PDF Editor and Deep Drive for documents.' },
  { q: 'Who delivers CCorex in India?', a: `${indiaCompany.name}, ${indiaCompany.city}, part of Newham, which also delivers CCorex in Singapore.` },
  { q: 'Do we have to buy every app?', a: 'No. Start with DeepPMS or DeepHR and add other apps later on the same login.' },
  { q: 'How is CCorex priced in India?', a: 'Pricing is shared on request, based on your users, employees and projects. Book a demo or email admin@newhamtech.com.' },
  { q: 'Do you help us set up?', a: 'Yes. Onboarding includes setting up your company, roles and masters, and importing data such as your BOQ, vendors, materials and employees.' }
]
const { $track } = useNuxtApp() as unknown as { $track?: { event?: (n: string, p: Record<string, string>) => void } }
const track = (where: string) => $track?.event?.('cta_click', { location: `in_home_${where}` })
const site = useRuntimeConfig().public.siteUrl as string
useSeoMeta({
  title: 'Construction Project Management & Payroll Software India',
  description: 'CCorex India: DeepPMS for BOQ-driven project cost control and DeepHR for attendance and payroll with PF, ESI, PT and TDS, for Indian construction companies.',
  ogLocale: 'en_IN'
})
useHead({
  htmlAttrs: { lang: 'en-IN' },
  link: [{ rel: 'canonical', href: `${site}/in` }, ...hreflangLinks(site, '/in')],
  script: [{ type: 'application/ld+json', innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Organization', name: indiaCompany.name, url: `${site}/in`, email: indiaCompany.email, address: { '@type': 'PostalAddress', streetAddress: '3rd Floor, Plot no. 21, Perungudi, OMR', postalCode: '600096', addressLocality: 'Chennai', addressRegion: 'Tamil Nadu', addressCountry: 'IN' } }) }]
})
</script>
