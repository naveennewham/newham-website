<template>
  <div>
    <!-- Hero -->
    <section class="relative overflow-hidden bg-hero text-white">
      <div class="bg-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true"></div>
      <div class="container-site relative grid items-center gap-12 pb-20 pt-16 lg:grid-cols-[1.2fr_1fr] lg:pt-20">
        <div>
          <p class="eyebrow-dark flex items-center gap-2"><UiAppIcon :app="app" size="xs" />{{ eyebrow }}</p>
          <h1 class="h-display mt-4 text-white">{{ h1 }}</h1>
          <p class="lead-dark mt-6 max-w-xl">{{ lead }}</p>
          <div class="mt-8 flex flex-wrap gap-3">
            <NuxtLink :to="`/in/contact?app=${app}`" class="btn-accent" @click="track('hero')">Book a live demo <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i></NuxtLink>
            <a v-if="coming?.length" href="#coming-next" class="btn-ghost-dark">What’s coming next</a>
          </div>
        </div>
        <figure class="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur" :aria-label="`What ${appName} covers`">
          <figcaption class="text-xs font-semibold uppercase tracking-wider text-cyan-300">In {{ appName }} today</figcaption>
          <ul class="mt-4 space-y-2">
            <li v-for="p in heroPoints" :key="p" class="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white">
              <span>{{ p }}</span><i class="fa-solid fa-check text-xs text-cyan-400" aria-hidden="true"></i>
            </li>
          </ul>
        </figure>
      </div>
    </section>

    <!-- Flow -->
    <section v-if="flow?.length" class="section bg-ink-50">
      <div class="container-site">
        <UiSectionHeader center eyebrow="How it works" :title="flowTitle" />
        <div class="mt-12"><UiFlowPipeline :steps="flow" :interval="2000" /></div>
      </div>
    </section>

    <!-- Feature groups -->
    <section v-for="(g, i) in groups" :key="g.title" class="section" :class="i % 2 ? 'bg-ink-50' : ''">
      <div class="container-site">
        <UiSectionHeader :eyebrow="g.eyebrow" :title="g.title" :lead="g.lead" />
        <div class="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <UiFeatureCard v-for="f in g.items" :key="f.title" :icon="f.icon" :title="f.title" :text="f.text" />
        </div>
      </div>
    </section>

    <!-- Coming next: not built yet, never presented as available -->
    <section v-if="coming?.length" id="coming-next" class="section scroll-mt-20 bg-ink-50">
      <div class="container-site">
        <UiSectionHeader eyebrow="Coming next" :title="`On the ${appName} roadmap`" lead="These are planned or in development, not available today. Ask about them in your demo." />
        <ul class="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <li v-for="c in coming" :key="c" class="flex items-start gap-3 rounded-xl border border-ink-100 bg-white px-4 py-3 text-sm text-ink-700">
            <span class="mt-0.5 rounded-full bg-cyan-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-cyan-700 ring-1 ring-cyan-200">Planned</span>{{ c }}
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

    <UiCtaBand :title="ctaTitle" :lead="ctaLead" :primary-to="`/in/contact?app=${app}`" secondary-label="All products for India" secondary-to="/in" />
  </div>
</template>

<script setup lang="ts">
// Shared layout for India product pages (/in/products/<app>). Content and SEO come from the page.
import { hreflangLinks, indiaCompany } from '~/data/india'
interface Card { icon: string; title: string; text: string }
const props = defineProps<{
  app: string; appName: string; path: string; eyebrow: string
  seoTitle: string; seoDescription: string; h1: string; lead: string; heroPoints: string[]
  flowTitle?: string; flow?: { title: string; text: string; icon: string }[]
  groups: { eyebrow: string; title: string; lead?: string; items: Card[] }[]
  coming?: string[]
  faqs: { q: string; a: string }[]
  ctaTitle: string; ctaLead: string
  category: string
}>()

const { $track } = useNuxtApp() as unknown as { $track?: { event?: (n: string, p: Record<string, string>) => void } }
const track = (where: string) => $track?.event?.('cta_click', { location: `in_${props.app}_${where}` })

const site = useRuntimeConfig().public.siteUrl as string
const url = `${site}${props.path}`
useSeoMeta({ title: props.seoTitle, description: props.seoDescription, ogTitle: `${props.seoTitle} | CCorex`, ogDescription: props.seoDescription, ogLocale: 'en_IN' })
useHead({
  htmlAttrs: { lang: 'en-IN' },
  link: [{ rel: 'canonical', href: url }, ...hreflangLinks(site, props.path)],
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: props.appName,
      applicationCategory: 'BusinessApplication', applicationSubCategory: props.category, operatingSystem: 'Web', url,
      description: props.seoDescription, areaServed: { '@type': 'Country', name: 'India' },
      publisher: { '@type': 'Organization', name: indiaCompany.name }
    })
  }]
})
</script>
