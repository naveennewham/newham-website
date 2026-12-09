<template>
  <div>
    <section class="relative overflow-hidden bg-hero text-white">
      <div class="bg-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true"></div>
      <div class="container-site relative pb-14 pt-14 lg:pt-16">
        <p class="eyebrow-dark">Free tools · India</p>
        <h1 class="h-display mt-4 max-w-4xl text-white">Free calculators for contractors and payroll teams in India</h1>
        <p class="lead-dark mt-5 max-w-2xl">RA bills, PF and ESI, gratuity and professional tax, worked out with the method shown. Nothing you enter leaves your browser.</p>
      </div>
    </section>
    <section class="section">
      <div class="container-site grid gap-4 sm:grid-cols-2">
        <NuxtLink v-for="t in indiaTools" :key="t.slug" :to="indiaToolPath(t)" class="card flex h-full gap-4 hover:border-brand-200">
          <span class="icon-tile shrink-0"><i :class="t.icon" aria-hidden="true"></i></span>
          <span>
            <span class="block text-lg font-semibold text-ink-900">{{ t.name }}</span>
            <span class="mt-1 block text-sm leading-relaxed text-ink-600">{{ t.short }}</span>
            <span class="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">Open the calculator <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i></span>
          </span>
        </NuxtLink>
      </div>
      <div class="container-site mt-6">
        <a href="/downloads/ra-bill-format-india.xlsx" download class="card flex items-center justify-between gap-4 hover:border-brand-200">
          <span class="flex items-center gap-4"><span class="icon-tile shrink-0"><i class="fa-solid fa-file-excel" aria-hidden="true"></i></span>
            <span><span class="block font-semibold text-ink-900">RA bill format in Excel</span><span class="block text-sm text-ink-600">Abstract of quantities with previous, this bill and cumulative columns, GST, TDS, retention and amount in words.</span></span></span>
          <i class="fa-solid fa-download text-brand-600" aria-hidden="true"></i>
        </a>
      </div>
    </section>
    <UiCtaBand title="Stop working it out by hand" lead="DeepPMS certifies RA bills against each order and budget. DeepHR runs PF, ESI, PT and TDS on every pay run." primary-to="/in/contact" secondary-label="CCorex for India" secondary-to="/in" />
  </div>
</template>

<script setup lang="ts">
import { indiaTools, indiaToolPath } from '~/data/indiaTools'
import { hreflangLinks } from '~/data/india'
definePageMeta({ layout: 'india' })
const site = useRuntimeConfig().public.siteUrl as string
const description = 'Free calculators for India: RA bill calculator with Excel format, PF and ESI, gratuity under the Labour Codes and state-wise professional tax.'
useSeoMeta({ title: 'Free Construction & Payroll Calculators for India', description, ogLocale: 'en_IN' })
useHead({ htmlAttrs: { lang: 'en-IN' }, link: [{ rel: 'canonical', href: `${site}/in/tools` }, ...hreflangLinks(site, '/in/tools')] })
</script>
