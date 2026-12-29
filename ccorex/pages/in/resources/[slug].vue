<template>
  <div v-if="g">
    <section class="relative overflow-hidden bg-hero text-white">
      <div class="bg-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true"></div>
      <div class="container-site relative py-16 lg:py-20">
        <nav aria-label="Breadcrumb" class="text-sm text-ink-300"><NuxtLink to="/in" class="hover:text-white">CCorex India</NuxtLink> <span aria-hidden="true">/</span> <NuxtLink to="/in/resources" class="hover:text-white">Guides</NuxtLink></nav>
        <h1 class="h-display mt-5 max-w-4xl text-white">{{ g.title }}</h1>
        <p class="lead-dark mt-5 max-w-3xl">{{ g.description }}</p>
        <p class="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-300">
          <span><i class="fa-regular fa-user mr-1" aria-hidden="true"></i>{{ g.author }}<template v-if="g.authorRole"> · {{ g.authorRole }}</template></span>
          <span><i class="fa-regular fa-calendar mr-1" aria-hidden="true"></i><time :datetime="g.updated ?? g.date">{{ g.updated ? `Updated ${fmt(g.updated)}` : fmt(g.date) }}</time></span>
          <span><i class="fa-regular fa-clock mr-1" aria-hidden="true"></i>{{ g.minutes }} min read</span>
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container-site grid gap-12 lg:grid-cols-[minmax(0,1fr)_300px]">
        <article class="min-w-0">
          <div class="guide-body" v-html="parts[0]"></div>
          <div v-if="tool || app" class="my-10 flex flex-col gap-4 rounded-2xl border border-brand-200 bg-brand-50 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p class="font-semibold text-ink-900">{{ tool ? `Free ${tool.name.toLowerCase()}` : `See ${app!.name} on your projects` }}</p>
              <p class="mt-1 text-sm text-ink-700">{{ tool ? tool.short : app!.summary }}</p>
            </div>
            <NuxtLink :to="tool ? indiaToolPath(tool) : `/in/contact?app=${app!.slug}`" class="btn-primary shrink-0">{{ tool ? 'Open the calculator' : 'Book a demo' }}</NuxtLink>
          </div>
          <div v-if="parts[1]" class="guide-body" v-html="parts[1]"></div>
        </article>
        <aside class="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <GuideDownloadGate v-if="g.download" :file="g.download.file" :title="g.download.title" :guide="g.slug" :source="`/in/resources/${g.slug}`" region="IN" :app="app ? { name: app.name, slug: app.slug } : null" />
          <div v-if="app" class="card">
            <p class="eyebrow">Related product</p>
            <p class="mt-2 font-semibold text-ink-900">{{ app.name }}</p>
            <p class="mt-1 text-sm text-ink-600">{{ app.summary }}</p>
            <NuxtLink :to="`/in/products/${app.slug}`" class="mt-4 inline-flex text-sm font-semibold text-brand-700 hover:text-brand-900">See {{ app.name }} <i class="fa-solid fa-arrow-right ml-1 mt-1 text-xs" aria-hidden="true"></i></NuxtLink>
            <NuxtLink v-if="solution" :to="indiaSolutionPath(solution)" class="mt-2 block text-sm font-semibold text-brand-700 hover:text-brand-900">{{ solution.name }} for contractors <i class="fa-solid fa-arrow-right ml-1 text-xs" aria-hidden="true"></i></NuxtLink>
          </div>
          <div v-if="tool" class="card">
            <p class="eyebrow">Free calculator</p>
            <NuxtLink :to="indiaToolPath(tool)" class="mt-2 block font-semibold text-ink-900 hover:text-brand-700">{{ tool.name }}</NuxtLink>
          </div>
          <div class="card">
            <p class="font-semibold text-ink-900">See it on your own project</p>
            <p class="mt-1 text-sm text-ink-600">A 30-minute demo with your BOQ, bills or payroll.</p>
            <NuxtLink :to="app ? `/in/contact?app=${app.slug}` : '/in/contact'" class="btn-primary mt-4 w-full">Book a demo</NuxtLink>
          </div>
          <div v-if="more.length" class="card">
            <p class="font-semibold text-ink-900">More guides</p>
            <ul class="mt-3 space-y-2 text-sm">
              <li v-for="m in more" :key="m.slug"><NuxtLink :to="`/in/resources/${m.slug}`" class="text-brand-700 hover:text-brand-900">{{ m.title }}</NuxtLink></li>
            </ul>
          </div>
        </aside>
      </div>
    </section>

    <section v-if="g.faq.length" class="section bg-ink-50">
      <div class="container-site max-w-3xl">
        <UiSectionHeader eyebrow="FAQ" title="Common questions" />
        <div class="mt-8"><UiFaqList :items="g.faq" /></div>
      </div>
    </section>
    <UiCtaBand :title="app ? `See ${app.name} on your work` : 'See CCorex on your work'" lead="A 30-minute demo on your own project." :primary-to="app ? `/in/contact?app=${app.slug}` : '/in/contact'" secondary-label="CCorex for India" secondary-to="/in" />
  </div>
</template>

<script setup lang="ts">
import { indiaApps } from '~/data/india'
import { indiaTools, indiaToolPath } from '~/data/indiaTools'
import { indiaSolutions, indiaSolutionPath } from '~/data/indiaSolutions'
definePageMeta({ layout: 'india' })

const route = useRoute()
const slug = String(route.params.slug)
const { data } = await useAsyncData(`in-guide-${slug}`, async () => {
  const mod = await import('~/utils/indiaGuides')
  const g = mod.indiaGuideBySlug(slug) ?? null
  const more = mod.indiaGuides.filter((x) => x.slug !== slug).slice(0, 5).map((x) => ({ slug: x.slug, title: x.title }))
  return { g, more }
})
const g = data.value?.g
if (!g) throw createError({ statusCode: 404, statusMessage: 'Guide not found', fatal: true })
const more = data.value?.more ?? []

const app = computed(() => {
  const s = g?.related?.replace(/^\/in\/products\//, '')
  return s ? indiaApps.find((a) => a.slug === s) : undefined
})
// Guide → the search-led solution page it supports (passes rank from guides to buyer pages).
const solutionFor: Record<string, string> = {
  'ra-bill-in-construction': 'ra-bill-software', 'measurement-book-construction': 'ra-bill-software', 'retention-money-construction-india': 'ra-bill-software',
  'tds-on-contractor-payments': 'ra-bill-software', 'gst-on-works-contract': 'ra-bill-software',
  'cement-reconciliation-statement': 'construction-cost-control-software', 'price-escalation-clause-construction': 'construction-cost-control-software', 'msme-45-day-payment-rule-contractors': 'construction-cost-control-software',
  'principal-employer-contract-labour-compliance': 'construction-payroll-software', 'pf-calculation-india': 'construction-payroll-software',
  'gratuity-calculation-new-labour-code': 'construction-payroll-software', 'professional-tax-tamil-nadu': 'construction-payroll-software',
  'salary-slip-format-india': 'construction-payroll-software', 'overtime-rules-india': 'construction-payroll-software',
  'rate-analysis-construction': 'construction-cost-control-software', 'bar-bending-schedule': 'construction-cost-control-software',
  'daily-progress-report-construction': 'construction-cost-control-software', 'work-order-format-construction': 'ra-bill-software'
}
const solution = indiaSolutions.find((s) => s.slug === solutionFor[slug])
const tool = computed(() => (g?.tool ? indiaTools.find((t) => t.slug === g.tool) : undefined))
const parts = computed(() => {
  const html = g?.html ?? ''
  const heads = [...html.matchAll(/<h2[\s>]/g)].map((m) => m.index ?? 0)
  const at = heads.length >= 3 ? heads[2]! : heads.length >= 2 ? heads[heads.length - 1]! : -1
  return at > 0 ? [html.slice(0, at), html.slice(at)] : [html, '']
})
const fmt = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

const site = useRuntimeConfig().public.siteUrl as string
const url = `${site}/in/resources/${g!.slug}`
useSeoMeta({ title: g!.seoTitle ?? g!.title, description: g!.description, ogTitle: g!.seoTitle ?? g!.title, ogDescription: g!.description, ogType: 'article', ogLocale: 'en_IN' })
useHead({
  htmlAttrs: { lang: 'en-IN' },
  link: [{ rel: 'canonical', href: url }],
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify([
      { '@context': 'https://schema.org', '@type': 'Article', headline: g!.title, description: g!.description, inLanguage: 'en-IN',
        datePublished: g!.date, dateModified: g!.updated ?? g!.date, mainEntityOfPage: url, keywords: g!.keywords.join(', '),
        author: { '@type': 'Organization', name: g!.author, url: `${site}/in` },
        publisher: { '@type': 'Organization', name: 'Newham Solutions', url: 'https://newhamtech.com' } },
      { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'CCorex India', item: `${site}/in` },
        { '@type': 'ListItem', position: 2, name: 'Guides', item: `${site}/in/resources` },
        { '@type': 'ListItem', position: 3, name: g!.title, item: url }] }
    ])
  }]
})
</script>

<style scoped>
.guide-body { max-width: 72ch; color: rgb(var(--ink-700)); font-size: 1.0625rem; line-height: 1.75; }
.guide-body :deep(h2) { @apply mt-12 text-2xl font-bold text-ink-900; }
.guide-body :deep(h3) { @apply mt-8 text-lg font-semibold text-ink-900; }
.guide-body :deep(p) { @apply mt-4; }
.guide-body :deep(ul), .guide-body :deep(ol) { @apply mt-4 space-y-2 pl-6; }
.guide-body :deep(ul) { list-style: disc; }
.guide-body :deep(ol) { list-style: decimal; }
.guide-body :deep(a) { @apply font-semibold text-brand-700 underline underline-offset-2; }
.guide-body :deep(strong) { @apply text-ink-900; }
.guide-body :deep(blockquote) { @apply mt-6 rounded-xl border-l-4 border-brand-500 bg-brand-50 px-5 py-3 text-ink-800; }
.guide-body :deep(table) { @apply mt-6 block w-full overflow-x-auto text-sm; border-collapse: collapse; }
.guide-body :deep(th), .guide-body :deep(td) { @apply border-b border-ink-100 px-3 py-2 text-left; }
.guide-body :deep(code) { @apply rounded bg-ink-100 px-1.5 py-0.5 text-sm; }
.guide-body > :deep(*:first-child) { margin-top: 0; }
</style>
