<template>
  <div>
    <!-- Hero -->
    <section class="relative overflow-hidden bg-hero text-white">
      <div class="bg-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true"></div>
      <div class="container-site relative grid items-center gap-12 pb-20 pt-16 lg:grid-cols-[1.2fr_1fr] lg:pt-20">
        <div>
          <p class="eyebrow-dark">{{ eyebrow }}</p>
          <h1 class="h-display mt-4 text-white">{{ h1 }}</h1>
          <p class="lead-dark mt-6 max-w-xl">{{ lead }}</p>
          <div class="mt-8 flex flex-wrap gap-3">
            <NuxtLink :to="`/in/contact?app=${app}`" class="btn-accent" @click="track('hero')">Book a live demo <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i></NuxtLink>
            <NuxtLink :to="`/in/products/${app}`" class="btn-ghost-dark">See {{ appName }}</NuxtLink>
          </div>
        </div>
        <figure class="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur" :aria-label="`What ${appName} covers`">
          <figcaption class="text-xs font-semibold uppercase tracking-wider text-cyan-300">In {{ appName }}</figcaption>
          <ul class="mt-4 space-y-2">
            <li v-for="p in heroPoints" :key="p" class="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white">
              <span>{{ p }}</span><i class="fa-solid fa-check text-xs text-cyan-400" aria-hidden="true"></i>
            </li>
          </ul>
        </figure>
      </div>
    </section>

    <!-- Problems -->
    <section class="section">
      <div class="container-site">
        <UiSectionHeader eyebrow="The problem today" :title="problemTitle" />
        <div class="mt-12 grid gap-4 md:grid-cols-3">
          <UiFeatureCard v-for="p in problems" :key="p.title" :icon="p.icon" :title="p.title" :text="p.text" tone="bg-rose-50 text-rose-600" />
        </div>
      </div>
    </section>

    <!-- Workflow -->
    <section class="section bg-ink-50">
      <div class="container-site">
        <UiSectionHeader center eyebrow="How it works" :title="flowTitle" />
        <div class="mt-12"><UiFlowPipeline :steps="flow" :interval="2000" /></div>
      </div>
    </section>

    <!-- Features -->
    <section class="section">
      <div class="container-site">
        <UiSectionHeader eyebrow="What you get" :title="featureTitle" />
        <div class="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <UiFeatureCard v-for="f in features" :key="f.title" :icon="f.icon" :title="f.title" :text="f.text" />
        </div>
      </div>
    </section>

    <!-- Buyer checklist -->
    <section class="section bg-ink-50">
      <div class="container-site">
        <UiSectionHeader eyebrow="Buyer checklist" :title="checklistTitle" :lead="checklistLead" />
        <div class="relative mt-10 overflow-x-auto rounded-2xl border border-ink-100 bg-white shadow-card">
          <table class="w-full min-w-[560px] text-left text-sm">
            <caption class="sr-only">{{ checklistTitle }}</caption>
            <thead class="bg-ink-50 text-xs uppercase tracking-wider text-ink-500">
              <tr><th scope="col" class="w-1/3 px-5 py-3 font-semibold">What to look for</th><th scope="col" class="px-5 py-3 font-semibold">In {{ appName }}</th></tr>
            </thead>
            <tbody class="divide-y divide-ink-100">
              <tr v-for="c in checklist" :key="c.need" class="align-top">
                <th scope="row" class="px-5 py-4 font-semibold text-ink-900">{{ c.need }}</th>
                <td class="px-5 py-4 leading-relaxed text-ink-700">{{ c.how }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- Other solutions, guides and calculators -->
    <section class="section-tight">
      <div class="container-site grid gap-8 lg:grid-cols-2">
        <div>
          <p class="eyebrow">Also for Indian contractors</p>
          <ul class="mt-4 grid gap-3">
            <li v-for="s in otherSolutions" :key="s.slug">
              <NuxtLink :to="indiaSolutionPath(s)" class="card flex items-center gap-3 hover:border-brand-200"><i :class="s.icon" class="text-brand-600" aria-hidden="true"></i><span class="font-semibold">{{ s.name }}</span></NuxtLink>
            </li>
          </ul>
          <p class="mt-6 text-sm font-semibold text-ink-900">Free calculators</p>
          <ul class="mt-3 flex flex-wrap gap-2">
            <li v-for="t in tools" :key="t.slug"><NuxtLink :to="indiaToolPath(t)" class="chip hover:border-brand-300 hover:text-brand-800">{{ t.name }}</NuxtLink></li>
          </ul>
        </div>
        <div>
          <p class="eyebrow">Guides</p>
          <ul class="mt-4 space-y-3">
            <li v-for="g in guideLinks" :key="g.to">
              <NuxtLink :to="g.to" class="card flex items-center justify-between gap-3 hover:border-brand-200"><span class="font-semibold">{{ g.title }}</span><i class="fa-solid fa-arrow-right text-xs text-brand-600" aria-hidden="true"></i></NuxtLink>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="section-tight bg-ink-50">
      <div class="container-site grid gap-10 py-6 lg:grid-cols-[1fr_1.6fr]">
        <UiSectionHeader eyebrow="FAQ" title="Questions we are asked" />
        <UiFaqList :items="faqs" />
      </div>
    </section>

    <UiCtaBand :title="ctaTitle" :lead="ctaLead" :primary-to="`/in/contact?app=${app}`" secondary-label="All products for India" secondary-to="/in" />
  </div>
</template>

<script setup lang="ts">
// Shared layout for search-led India solution pages (/in/solutions/<slug>). Content and SEO come from the page.
// Only describe features that are on the matching /in/products page.
import { indiaCompany } from '~/data/india'
import { indiaSolutions, indiaSolutionPath } from '~/data/indiaSolutions'
import { indiaTools, indiaToolPath } from '~/data/indiaTools'
interface Card { icon: string; title: string; text: string }
const props = defineProps<{
  slug: string; app: 'deeppms' | 'deephr'; appName: string; eyebrow: string; category: string
  seoTitle: string; seoDescription: string; h1: string; lead: string; heroPoints: string[]
  problemTitle: string; problems: Card[]
  flowTitle: string; flow: { title: string; text: string; icon: string }[]
  featureTitle: string; features: Card[]
  checklistTitle: string; checklistLead: string; checklist: { need: string; how: string }[]
  guideLinks: { to: string; title: string }[]
  toolSlugs: string[]
  faqs: { q: string; a: string }[]
  ctaTitle: string; ctaLead: string
}>()

const otherSolutions = indiaSolutions.filter((s) => s.slug !== props.slug)
const tools = indiaTools.filter((t) => props.toolSlugs.includes(t.slug))

const { $track } = useNuxtApp() as unknown as { $track?: { event?: (n: string, p: Record<string, string>) => void } }
const track = (where: string) => $track?.event?.('cta_click', { location: `in_solution_${props.slug}_${where}` })

const site = useRuntimeConfig().public.siteUrl as string
const url = `${site}/in/solutions/${props.slug}`
useSeoMeta({ title: props.seoTitle, description: props.seoDescription, ogTitle: `${props.seoTitle} | CCorex`, ogDescription: props.seoDescription, ogLocale: 'en_IN' })
useHead({
  htmlAttrs: { lang: 'en-IN' },
  link: [{ rel: 'canonical', href: url }],
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: props.appName,
      applicationCategory: 'BusinessApplication', applicationSubCategory: props.category, operatingSystem: 'Web', url,
      description: props.seoDescription, areaServed: { '@type': 'Country', name: 'India' },
      isPartOf: { '@type': 'SoftwareApplication', name: 'CCorex', url: site },
      publisher: { '@type': 'Organization', name: indiaCompany.name }
    })
  }]
})
</script>
