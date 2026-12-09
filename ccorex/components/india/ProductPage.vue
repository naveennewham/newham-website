<template>
  <div>
    <!-- Hero -->
    <section class="relative overflow-hidden bg-hero text-white">
      <div class="bg-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true"></div>
      <div class="container-site relative grid items-center gap-12 pb-20 pt-16 lg:grid-cols-[1fr_1.15fr] lg:pt-20">
        <div>
          <p class="eyebrow-dark flex items-center gap-2"><UiAppIcon :app="app" size="xs" />{{ eyebrow }}</p>
          <h1 class="h-display mt-4 text-white">{{ h1 }}</h1>
          <p class="lead-dark mt-6 max-w-xl">{{ lead }}</p>
          <ul v-if="heroImage || $slots.hero" class="mt-6 flex flex-wrap gap-2">
            <li v-for="p in heroPoints" :key="p" class="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-ink-100">
              <i class="fa-solid fa-check text-[10px] text-cyan-400" aria-hidden="true"></i>{{ p }}
            </li>
          </ul>
          <div class="mt-8 flex flex-wrap gap-3">
            <NuxtLink :to="`/in/contact?app=${app}`" class="btn-accent" @click="track('hero')">Book a live demo <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i></NuxtLink>
            <a v-if="coming?.length" href="#coming-next" class="btn-ghost-dark">What’s coming next</a>
          </div>
        </div>
        <UiBrowserFrame v-if="heroImage" dark eager :src="heroImage.src" :alt="heroImage.alt" :url="heroImage.url" aspect="16/10" />
        <slot v-else-if="$slots.hero" name="hero" />
        <figure v-else class="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur" :aria-label="`What ${appName} covers`">
          <figcaption class="text-xs font-semibold uppercase tracking-wider text-cyan-300">In {{ appName }} today</figcaption>
          <ul class="mt-4 space-y-2">
            <li v-for="p in heroPoints" :key="p" class="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white">
              <span>{{ p }}</span><i class="fa-solid fa-check text-xs text-cyan-400" aria-hidden="true"></i>
            </li>
          </ul>
        </figure>
      </div>
    </section>

    <!-- Customer proof -->
    <section v-if="proof" class="border-b border-ink-100 bg-white">
      <div class="container-site flex flex-col gap-2 py-5 text-sm sm:flex-row sm:items-center sm:gap-4">
        <span v-if="proofLogo" class="light-surface inline-flex w-fit shrink-0 items-center rounded-lg bg-white px-3 py-1.5 ring-1 ring-ink-100"><img :src="proofLogo.src" :alt="proofLogo.alt" width="124" height="40" class="h-8 w-auto" loading="lazy" /></span>
        <span v-else class="inline-flex w-fit items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200"><i class="fa-solid fa-circle-check" aria-hidden="true"></i>In use</span>
        <p class="text-ink-700">{{ proof }}</p>
      </div>
    </section>

    <!-- Section nav -->
    <nav v-if="pageNav?.length" aria-label="On this page" class="border-b border-ink-100 bg-white">
      <ul class="container-site flex gap-1 overflow-x-auto py-2 text-sm">
        <li v-for="l in pageNav" :key="l.id"><a :href="`#${l.id}`" class="block whitespace-nowrap rounded-full px-3 py-1.5 font-medium text-ink-600 hover:bg-ink-50 hover:text-ink-900">{{ l.label }}</a></li>
      </ul>
    </nav>

    <!-- Problem -->
    <section v-if="problems?.length" class="section">
      <div class="container-site grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">
        <div>
          <UiSectionHeader eyebrow="The problem" :title="problemsTitle" :lead="problemsLead" />
          <p v-if="problemsResult" class="mt-6 rounded-xl bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">{{ problemsResult }}</p>
        </div>
        <div class="grid gap-4 sm:grid-cols-2">
          <UiFeatureCard v-for="p in problems" :key="p.title" :icon="p.icon" :title="p.title" :text="p.text" tone="bg-rose-50 text-rose-600" />
        </div>
      </div>
    </section>

    <!-- Flow -->
    <section v-if="flow?.length" id="how-it-works" class="section scroll-mt-20 bg-ink-50">
      <div class="container-site">
        <UiSectionHeader center eyebrow="How it works" :title="flowTitle" :lead="flowLead" />
        <div class="mt-12"><UiFlowPipeline :steps="flow" :interval="2000" /></div>
      </div>
    </section>

    <slot name="after-flow" />

    <!-- Product tour (real screens) -->
    <section v-if="tour?.length" id="tour" class="section scroll-mt-20">
      <div class="container-site">
        <UiSectionHeader eyebrow="Product tour" :title="tourTitle" :lead="tourLead" />
        <div role="tablist" aria-label="Product tour area" class="mt-10 flex gap-2 overflow-x-auto pb-1">
          <button
            v-for="(g, i) in tour" :id="`tour-group-${i}`" :key="g.label" type="button" role="tab"
            :aria-selected="tourGroup === i" aria-controls="tour-group-panel"
            class="inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors"
            :class="tourGroup === i ? 'border-brand-700 bg-brand-700 text-white' : 'border-ink-200 bg-white text-ink-700 hover:border-brand-300'"
            @click="tourGroup = i"
          >
            <i :class="g.icon" class="text-xs" aria-hidden="true"></i>{{ g.label }}
          </button>
        </div>
        <div id="tour-group-panel" role="tabpanel" :aria-labelledby="`tour-group-${tourGroup}`" class="mt-8">
          <UiScreenshotTabs :key="tourGroup" :tabs="tour[tourGroup]!.tabs" :label="`${appName} ${tour[tourGroup]!.label} screens`" />
        </div>
        <p class="mt-6 text-xs text-ink-500">Screens from a demo organisation; personal data redacted.</p>
      </div>
    </section>

    <!-- Feature groups -->
    <section v-for="(g, i) in groups" :id="g.id" :key="g.title" class="section scroll-mt-20" :class="i % 2 ? '' : 'bg-ink-50'">
      <div class="container-site">
        <UiSectionHeader :eyebrow="g.eyebrow" :title="g.title" :lead="g.lead" />
        <div class="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <UiFeatureCard v-for="f in g.items" :key="f.title" :icon="f.icon" :title="f.title" :text="f.text" />
        </div>
      </div>
    </section>

    <slot name="after-groups" />

    <!-- Roles -->
    <section v-if="roles?.length" class="section bg-ink-50">
      <div class="container-site">
        <UiSectionHeader center eyebrow="Built for your whole team" :title="rolesTitle" :lead="rolesLead" />
        <div class="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <UiFeatureCard v-for="r in roles" :key="r.title" :icon="r.icon" :title="r.title" :text="r.text" />
        </div>
      </div>
    </section>

    <!-- DeepAssist -->
    <section v-if="assist" id="ai" class="section relative scroll-mt-20 overflow-hidden bg-hero text-white">
      <div class="bg-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden="true"></div>
      <div class="container-site relative grid gap-14 lg:grid-cols-2 lg:items-center">
        <div>
          <UiSectionHeader dark eyebrow="AI with DeepAssist" :lead="assist.lead">
            <template #title>Ask <span class="text-ai-gradient">DeepAssist</span> {{ assist.about }}</template>
          </UiSectionHeader>
          <ul class="mt-8 grid gap-4 sm:grid-cols-2">
            <li v-for="a in assistPoints" :key="a.title" class="rounded-2xl border border-white/10 bg-white/5 p-5">
              <i :class="a.icon" class="text-cyan-400" aria-hidden="true"></i>
              <p class="mt-3 font-semibold text-white">{{ a.title }}</p>
              <p class="mt-1 text-sm leading-relaxed text-ink-300">{{ a.text }}</p>
            </li>
          </ul>
          <div class="mt-8"><NuxtLink to="/in/products/deepassist" class="btn-accent">Explore DeepAssist</NuxtLink></div>
        </div>
        <div class="rounded-2xl border border-white/10 bg-[#0b111c]/80 p-6 shadow-frame">
          <p class="flex items-center gap-3 text-sm font-semibold text-white">
            <span class="flex h-8 w-8 items-center justify-center rounded-lg bg-ai-gradient"><i class="fa-solid fa-wand-magic-sparkles text-sm" aria-hidden="true"></i></span>
            Things your team can ask
          </p>
          <ul class="mt-5 space-y-3">
            <li v-for="q in assist.questions" :key="q" class="flex items-start gap-3 rounded-xl bg-white/5 px-4 py-3 text-sm text-ink-100">
              <i class="fa-regular fa-comment mt-0.5 text-cyan-400" aria-hidden="true"></i>{{ q }}
            </li>
          </ul>
          <p class="mt-5 text-xs text-ink-300">Example questions. DeepAssist reads, but never changes, your data, and answers follow each user’s role.</p>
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

    <!-- Other India apps -->
    <section class="section">
      <div class="container-site">
        <UiSectionHeader eyebrow="CCorex for India" title="One sign-in for every app" lead="Each app works on its own or together. Your admin adds a user once and assigns the apps they need." />
        <ul class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <li v-for="a in otherApps" :key="a.slug">
            <NuxtLink :to="a.to" class="card flex h-full flex-col gap-3 hover:border-brand-200">
              <span class="flex items-center gap-3"><UiAppIcon :app="a.slug" size="sm" /><span class="font-semibold text-ink-900">{{ a.name }}</span></span>
              <span class="text-xs font-semibold uppercase tracking-wider text-ink-500">{{ a.category }}</span>
              <span class="text-sm leading-relaxed text-ink-600">{{ a.summary }}</span>
            </NuxtLink>
          </li>
        </ul>
      </div>
    </section>

    <!-- FAQ -->
    <section class="section-tight bg-ink-50">
      <div class="container-site grid gap-10 py-6 lg:grid-cols-[1fr_1.6fr]">
        <UiSectionHeader eyebrow="FAQ" :title="`${appName} questions buyers ask`" :lead="`Anything else? Email ${indiaCompany.email} or book a demo.`" />
        <UiFaqList :items="faqs" />
      </div>
    </section>

    <UiCtaBand :title="ctaTitle" :lead="ctaLead" :primary-to="`/in/contact?app=${app}`" secondary-label="All products for India" secondary-to="/in" />
  </div>
</template>

<script setup lang="ts">
// Shared layout for India product pages (/in/products/<app>). Content and SEO come from the page;
// pages add their own illustrations through the #hero, #after-flow and #after-groups slots.
import { hreflangLinks, indiaCompany, indiaApps } from '~/data/india'
interface Card { icon: string; title: string; text: string }
interface Tab { title: string; text: string; src: string; alt: string; url?: string }
const props = defineProps<{
  app: string; appName: string; path: string; eyebrow: string
  seoTitle: string; seoDescription: string; h1: string; lead: string; heroPoints: string[]
  heroImage?: { src: string; alt: string; url?: string }
  proof?: string
  proofLogo?: { src: string; alt: string }
  pageNav?: { id: string; label: string }[]
  problemsTitle?: string; problemsLead?: string; problemsResult?: string; problems?: Card[]
  flowTitle?: string; flowLead?: string; flow?: { title: string; text: string; icon: string }[]
  tourTitle?: string; tourLead?: string; tour?: { label: string; icon: string; tabs: Tab[] }[]
  groups: { id?: string; eyebrow: string; title: string; lead?: string; items: Card[] }[]
  rolesTitle?: string; rolesLead?: string; roles?: Card[]
  assist?: { about: string; lead: string; questions: string[] }
  coming?: string[]
  faqs: { q: string; a: string }[]
  ctaTitle: string; ctaLead: string
  category: string
}>()

const tourGroup = ref(0)
const otherApps = indiaApps.filter(a => a.slug !== props.app)
const assistPoints = [
  { icon: 'fa-regular fa-comments', title: 'Plain language', text: 'Ask the way you would ask a colleague.' },
  { icon: 'fa-solid fa-chart-column', title: 'Charts and exports', text: 'Turn an answer into a chart, or export it to Excel or PDF.' },
  { icon: 'fa-solid fa-eye', title: 'Read-only', text: 'DeepAssist looks things up. It never creates, edits or approves anything.' },
  { icon: 'fa-solid fa-user-shield', title: 'Role-aware', text: 'Staff see their own records; managers and admins see their team’s.' }
]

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
