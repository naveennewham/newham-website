<template>
  <div>
    <section class="relative overflow-hidden bg-hero text-white">
      <div class="bg-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true"></div>
      <div class="container-site relative pb-14 pt-14 lg:pt-16">
        <nav aria-label="Breadcrumb" class="text-xs text-ink-300">
          <NuxtLink to="/in" class="hover:text-white">CCorex India</NuxtLink><span class="mx-2" aria-hidden="true">/</span>
          <NuxtLink to="/in/tools" class="hover:text-white">Free calculators</NuxtLink><span class="mx-2" aria-hidden="true">/</span>
          <span class="text-ink-200">{{ tool.name }}</span>
        </nav>
        <p class="eyebrow-dark mt-5">{{ eyebrow }}</p>
        <h1 class="h-display mt-4 max-w-4xl text-white">{{ h1 }}</h1>
        <p class="lead-dark mt-5 max-w-2xl">{{ lead }}</p>
      </div>
    </section>

    <section class="section-tight">
      <div class="container-site">
        <slot />
        <p class="mt-6 flex gap-2 text-xs leading-relaxed text-ink-500">
          <i class="fa-solid fa-circle-info mt-0.5" aria-hidden="true"></i>
          <span>{{ disclaimer }} Nothing you enter leaves your browser or is saved.</span>
        </p>
        <div class="mt-6 grid gap-5" :class="billing ? 'lg:grid-cols-2 lg:items-start' : ''">
          <!-- Free workbook for the billing calculators: a smaller step than a demo (template_download lead, India workspace). -->
          <GuideDownloadGate v-if="billing" file="/downloads/ra-bill-retention-material-reconciliation-india.xlsx" title="Full billing workbook: RA bill, retention register and cement/steel reconciliation (Excel)" cta="Get the free workbook" :guide="slug" :source="indiaToolPath(tool)" region="IN" :app="null" />
          <div class="flex flex-col gap-4 rounded-2xl border border-brand-200 bg-brand-50 p-5 shadow-card sm:flex-row sm:items-center sm:justify-between" :class="billing ? 'lg:flex-col lg:items-start' : ''">
            <div>
              <p class="font-semibold text-ink-900">{{ nudge.title }}</p>
              <p class="mt-1 text-sm text-ink-600">{{ nudge.text }}</p>
            </div>
            <NuxtLink :to="`/in/contact?app=${tool.app}`" class="btn-primary shrink-0" @click="track('demo', 'in_tool_result')">Book a 30-minute demo</NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <section class="section-tight bg-ink-50">
      <div class="container-site grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        <UiSectionHeader eyebrow="Method" title="How it is calculated" />
        <div class="tool-prose text-sm leading-relaxed text-ink-700"><slot name="method" /></div>
      </div>
    </section>

    <section class="section-tight">
      <div class="container-site">
        <div class="flex flex-col gap-6 rounded-2xl border border-brand-100 bg-brand-50 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div class="flex max-w-2xl gap-4">
            <UiAppIcon :app="tool.app" size="md" class="shrink-0" />
            <div><p class="eyebrow">{{ cta.eyebrow }}</p><p class="mt-3 text-ink-700">{{ cta.text }}</p></div>
          </div>
          <div class="flex shrink-0 flex-wrap gap-3">
            <NuxtLink :to="`/in/products/${tool.app}`" class="btn-primary" @click="track('cta', 'in_tool_product')">{{ cta.label }}</NuxtLink>
            <NuxtLink :to="`/in/contact?app=${tool.app}`" class="btn-secondary" @click="track('demo', 'in_tool_product')">Book a demo</NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <section class="section-tight bg-ink-50">
      <div class="container-site grid gap-10 py-6 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <UiSectionHeader eyebrow="FAQ" title="Questions people ask" />
          <p class="mt-8 text-sm font-semibold text-ink-900">Other free calculators</p>
          <ul class="mt-3 space-y-2">
            <li v-for="t in others" :key="t.slug"><NuxtLink :to="indiaToolPath(t)" class="text-sm font-semibold text-brand-700 hover:text-brand-900">{{ t.name }}</NuxtLink></li>
          </ul>
        </div>
        <UiFaqList :items="faqs" />
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
// Shared layout for India calculators (/in/tools/<slug>).
import { indiaTools, indiaToolPath } from '~/data/indiaTools'
import { hreflangLinks, indiaCompany } from '~/data/india'

const props = defineProps<{
  slug: string; seoTitle: string; seoDescription: string; eyebrow: string; h1: string; lead: string
  disclaimer: string; faqs: { q: string; a: string }[]
  nudge: { title: string; text: string }
  cta: { eyebrow: string; text: string; label: string }
}>()
const tool = indiaTools.find((t) => t.slug === props.slug)!
const billing = ['ra-bill-calculator', 'material-reconciliation-calculator', 'price-escalation-calculator', 'msme-payment-calculator'].includes(props.slug)
const others = indiaTools.filter((t) => t.slug !== props.slug)
const { $track } = useNuxtApp() as unknown as { $track?: { event?: (n: string, p: Record<string, string>) => void } }
const track = (target: string, location: string) => $track?.event?.('cta_click', { location, tool: props.slug, target })
const site = useRuntimeConfig().public.siteUrl as string
const url = `${site}${indiaToolPath(tool)}`
useSeoMeta({ title: props.seoTitle, description: props.seoDescription, ogTitle: `${props.seoTitle} | CCorex`, ogDescription: props.seoDescription, ogLocale: 'en_IN' })
useHead({
  htmlAttrs: { lang: 'en-IN' },
  link: [{ rel: 'canonical', href: url }, ...hreflangLinks(site, indiaToolPath(tool))],
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org', '@type': 'WebApplication', name: tool.name, url, description: props.seoDescription,
      applicationCategory: 'BusinessApplication', operatingSystem: 'Web', isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
      areaServed: { '@type': 'Country', name: 'India' },
      publisher: { '@type': 'Organization', name: indiaCompany.name }
    })
  }]
})
</script>

<style scoped>
.tool-prose :deep(h3) { @apply mt-6 text-base font-semibold text-ink-900; }
.tool-prose :deep(h3:first-child) { @apply mt-0; }
.tool-prose :deep(p) { @apply mt-3; }
.tool-prose :deep(ul), .tool-prose :deep(ol) { @apply mt-3 list-disc space-y-1.5 pl-5; }
.tool-prose :deep(a) { @apply font-semibold text-brand-700 hover:text-brand-900; }
.tool-prose :deep(table) { @apply mt-4 w-full overflow-hidden rounded-xl border border-ink-100 bg-white text-left text-sm; }
.tool-prose :deep(th) { @apply bg-ink-50 px-3 py-2 font-semibold text-ink-900; }
.tool-prose :deep(td) { @apply border-t border-ink-100 px-3 py-2; }
.tool-prose :deep(code) { @apply rounded bg-ink-100 px-1.5 py-0.5 text-xs text-ink-900; }
</style>
