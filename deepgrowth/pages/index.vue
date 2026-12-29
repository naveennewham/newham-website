<template>
  <div>
    <!-- Hero -->
    <section class="relative overflow-hidden bg-hero text-white">
      <div class="bg-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true"></div>
      <div class="container-site relative grid items-center gap-12 py-20 lg:grid-cols-[1.1fr_1fr] lg:py-28">
        <div>
          <p class="eyebrow-dark">Website · AI marketing · Lead generation</p>
          <h1 class="h-display mt-4 text-white">Deeper roots.<br /><span class="text-cyan-400">Higher growth.</span></h1>
          <p class="lead-dark mt-6 max-w-xl">DeepGrowth builds your website, brings the right visitors to it with AI marketing, and turns them into leads. One team and one package, for businesses in Singapore and India.</p>
          <div class="mt-8 flex flex-wrap gap-3">
            <NuxtLink to="/contact" class="btn-accent">Book a discovery call <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i></NuxtLink>
            <NuxtLink to="/how-it-works" class="btn-ghost-dark">See how it works</NuxtLink>
          </div>
          <ul class="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-200">
            <li v-for="p in proof" :key="p" class="flex items-center gap-2"><i class="fa-solid fa-check text-cyan-400" aria-hidden="true"></i>{{ p }}</li>
          </ul>
        </div>
        <HomeHeroVisual />
      </div>
    </section>

    <!-- The package -->
    <section id="package" class="section scroll-mt-16">
      <div class="container-site">
        <UiSectionHeader center eyebrow="What is in the package" title="Three parts that work as one" lead="Most businesses buy a website from one supplier, marketing from another and chase leads themselves. DeepGrowth runs all three together, so each part is built to feed the next." />
        <ul class="mt-12 grid gap-6 lg:grid-cols-3">
          <li v-for="(s, i) in services" :key="s.slug">
            <UiReveal :delay="i * 80" class="h-full">
              <NuxtLink :to="`/services/${s.slug}`" class="card-hover flex h-full flex-col">
                <span class="flex items-center justify-between">
                  <span class="icon-tile" :class="s.ai ? '!bg-ai-50 !text-ai-700' : ''"><i :class="s.icon" aria-hidden="true"></i></span>
                  <span class="eyebrow">0{{ i + 1 }} · {{ s.stage }}</span>
                </span>
                <h3 class="mt-5 flex items-center gap-2 text-xl font-bold">{{ s.name }}<span v-if="s.ai" class="chip-ai">AI</span></h3>
                <p class="mt-2 text-sm leading-relaxed text-ink-600">{{ s.summary }}</p>
                <ul class="mt-5 flex-1 space-y-2.5 text-sm">
                  <li v-for="p in s.points" :key="p" class="flex gap-2.5 text-ink-700"><i class="fa-solid fa-check mt-1 text-brand-600" aria-hidden="true"></i>{{ p }}</li>
                </ul>
                <span class="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">{{ s.name }} <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i></span>
              </NuxtLink>
            </UiReveal>
          </li>
        </ul>
      </div>
    </section>

    <!-- Why one package -->
    <section class="section bg-ink-50">
      <div class="container-site">
        <UiSectionHeader eyebrow="Why one package" title="The website, the marketing and the leads belong to the same plan" />
        <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <UiReveal v-for="(w, i) in why" :key="w.title" :delay="i * 60" class="h-full"><UiFeatureCard :icon="w.icon" :title="w.title" :text="w.text" /></UiReveal>
        </div>
      </div>
    </section>

    <!-- AI -->
    <section class="section relative overflow-hidden bg-hero text-white">
      <div class="bg-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden="true"></div>
      <div class="container-site relative">
        <UiSectionHeader dark center eyebrow="How we use AI" lead="AI speeds up the research, drafting and analysis. A person on our team reviews everything before it is published or sent, and you approve the plan.">
          <template #title>AI does the drafting. <span class="text-ai-gradient">People decide what goes out.</span></template>
        </UiSectionHeader>
        <div class="mt-12"><UiFlowPipeline dark :steps="aiFlow" /></div>
        <div class="mt-10 flex justify-center"><NuxtLink to="/services/ai-marketing" class="btn-ghost-dark">More about AI marketing <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i></NuxtLink></div>
      </div>
    </section>

    <!-- How it works -->
    <section class="section">
      <div class="container-site">
        <UiSectionHeader center eyebrow="How it works" title="From first call to a monthly rhythm" lead="A short, fixed sequence. You always know what is being built, what is going out and what it produced." />
        <div class="mt-12"><UiStepFlow :steps="steps" /></div>
        <div class="mt-10 flex justify-center"><NuxtLink to="/how-it-works" class="btn-secondary">The full process <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i></NuxtLink></div>
      </div>
    </section>

    <!-- Who we work with -->
    <PageIndustryLinks tone="tint" />

    <!-- Guides -->
    <section class="section">
      <div class="container-site">
        <div class="flex flex-wrap items-end justify-between gap-6">
          <UiSectionHeader eyebrow="Guides" title="Plain answers before you spend" lead="Short guides on websites, search and leads, without jargon or invented numbers." />
          <NuxtLink to="/guides" class="btn-secondary">All guides <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i></NuxtLink>
        </div>
        <div class="mt-10"><PageGuideCards :limit="3" /></div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="section bg-ink-50">
      <div class="container-site grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <UiSectionHeader eyebrow="Questions" title="Before you book a call" lead="Short answers to what businesses ask us first." />
        <UiFaqList :items="faqs" />
      </div>
    </section>

    <UiCtaBand />
  </div>
</template>

<script setup lang="ts">
import { services } from '~/data/services'

const config = useRuntimeConfig()
const proof = ['One team for all three', 'AI-assisted, reviewed by people', 'Singapore and Chennai']

const why = [
  { icon: 'fa-solid fa-people-group', title: 'One team, one plan', text: 'The people who build your pages also plan the campaigns that point at them.' },
  { icon: 'fa-solid fa-wand-magic-sparkles', title: 'AI where it saves time', text: 'Research, drafts and analysis move faster, so more of the budget goes into work you can see.' },
  { icon: 'fa-solid fa-route', title: 'Every lead has a source', text: 'With the visitor’s consent, each enquiry records the search, ad or post that brought it.' },
  { icon: 'fa-solid fa-layer-group', title: 'Built like our own sites', text: 'The same team builds and markets ccorex.com and newhamtech.com, using the same methods.' }
]

const aiFlow = [
  { title: 'Research', text: 'Search terms, competitors and questions buyers ask', icon: 'fa-solid fa-magnifying-glass', ai: true },
  { title: 'Draft', text: 'Pages, posts, ads and emails', icon: 'fa-solid fa-pen-nib', ai: true },
  { title: 'Edit', text: 'A person checks facts, tone and fit', icon: 'fa-solid fa-user-check' },
  { title: 'Approve', text: 'You sign off the plan', icon: 'fa-solid fa-circle-check' },
  { title: 'Publish', text: 'Site, search, social and email', icon: 'fa-solid fa-paper-plane' },
  { title: 'Measure', text: 'What produced enquiries', icon: 'fa-solid fa-chart-line', ai: true }
]

const steps = [
  { title: 'Discovery call', text: 'Your business, your buyers and where enquiries come from today.' },
  { title: 'Audit and plan', text: 'We review your site and marketing, then propose a scope.' },
  { title: 'Build', text: 'Website, landing pages, forms and tracking go live.' },
  { title: 'Reach', text: 'Search, content, ads and email start bringing visitors.' },
  { title: 'Review monthly', text: 'Leads by source, and what changes next month.' }
]

const faqs = [
  { q: 'What is DeepGrowth?', a: 'DeepGrowth is a package from Newham that combines website development, AI marketing and lead generation, delivered by one team under one plan.' },
  { q: 'Who delivers the work?', a: 'The Newham team in Singapore and Chennai: the same people who build and market ccorex.com and newhamtech.com.' },
  { q: 'Where do you work?', a: 'With businesses in Singapore and across India. Newham Solutions Pte. Ltd. is registered in Singapore, and the delivery team works from Perungudi, Chennai.' },
  { q: 'How is AI used?', a: 'For research, first drafts and analysis. A person on our team reviews and edits everything before it is published or sent.' },
  { q: 'How do we start?', a: 'With a discovery call. We then review your current website and marketing and send a proposal with a clear scope.' },
  { q: 'What does it cost?', a: 'It depends on the scope: the size of the website and the channels we run. We quote after the discovery call.' }
]

useSeoMeta({
  title: 'Website development, AI marketing and lead generation',
  description: 'DeepGrowth by Newham builds your website, brings visitors with AI marketing and SEO, and turns them into leads. One team for businesses in Singapore and India.',
  ogTitle: 'DeepGrowth — website, AI marketing and lead generation',
  ogDescription: 'One package from Newham: a fast website, AI marketing that brings the right visitors, and lead generation that turns them into enquiries.'
})
// Organisation and WebSite structured data come from plugins/schema.ts.
useHead({ link: [{ rel: 'canonical', href: `${config.public.siteUrl}/` }] })
</script>
