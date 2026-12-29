<template>
  <div>
    <section class="relative overflow-hidden bg-hero text-white">
      <div class="bg-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true"></div>
      <div class="container-site relative py-20 lg:py-24">
        <p class="eyebrow-dark">How it works</p>
        <h1 class="h-display mt-4 max-w-3xl text-white">From first call to a monthly rhythm</h1>
        <p class="lead-dark mt-6 max-w-2xl">Five stages, in a fixed order. The groundwork comes first: a site that can be found and can capture an enquiry. Marketing starts once that is in place.</p>
      </div>
    </section>

    <section class="section">
      <div class="container-site">
        <ol class="mx-auto max-w-3xl space-y-6">
          <li v-for="(s, i) in stages" :key="s.title">
            <UiReveal class="card flex gap-5">
              <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-700 text-sm font-bold text-white">{{ i + 1 }}</span>
              <div>
                <h2 class="text-xl font-bold">{{ s.title }}</h2>
                <p class="mt-2 leading-relaxed text-ink-600">{{ s.text }}</p>
                <ul class="mt-4 space-y-2 text-sm">
                  <li v-for="o in s.outputs" :key="o" class="flex gap-2.5 text-ink-700"><i class="fa-solid fa-check mt-1 text-brand-600" aria-hidden="true"></i>{{ o }}</li>
                </ul>
              </div>
            </UiReveal>
          </li>
        </ol>
      </div>
    </section>

    <section class="section bg-ink-50">
      <div class="container-site">
        <UiSectionHeader center eyebrow="What we need from you" title="Your part is small, but it matters" />
        <div class="mt-12 grid gap-6 sm:grid-cols-3">
          <UiFeatureCard v-for="n in needs" :key="n.title" :icon="n.icon" :title="n.title" :text="n.text" />
        </div>
      </div>
    </section>

    <UiCtaBand secondary-label="See the services" secondary-to="/#package" />
  </div>
</template>

<script setup lang="ts">
const stages = [
  { title: 'Discovery call', text: 'Thirty minutes on what you sell, who buys it and where enquiries come from today.', outputs: ['A shared view of your buyers and your offer', 'The enquiries you want more of'] },
  { title: 'Audit and plan', text: 'We review your current website, search presence and marketing, then propose a scope and a price.', outputs: ['What to keep, fix and build', 'A written scope for the website and the channels we will run'] },
  { title: 'Build', text: 'We build or rebuild the website, the landing pages and the enquiry forms, and connect tracking.', outputs: ['A live site you have reviewed page by page', 'Forms that deliver to your inbox or CRM', 'Consent-based tracking in place'] },
  { title: 'Reach', text: 'Search, content, ads and email start bringing the right visitors to those pages.', outputs: ['A content and campaign calendar', 'Drafts produced with AI, edited by a person, approved by you'] },
  { title: 'Review monthly', text: 'Each month we report which sources and pages produced leads, and agree what changes next.', outputs: ['Enquiries by source and by page', 'The changes we recommend for the next month'] }
]
const needs = [
  { icon: 'fa-solid fa-comments', title: 'One point of contact', text: 'Someone who knows the business and can answer questions and approve drafts.' },
  { icon: 'fa-solid fa-key', title: 'Access', text: 'Your domain, current website and any ad or analytics accounts you already have.' },
  { icon: 'fa-solid fa-reply', title: 'Feedback on leads', text: 'Tell us which enquiries were good. It is how the targeting improves.' }
]
const config = useRuntimeConfig()
useSeoMeta({
  title: 'How it works: from discovery call to monthly review',
  description: 'How DeepGrowth runs: a discovery call, an audit and plan, the website build, AI marketing to bring visitors, and a monthly review of leads by source.',
  ogTitle: 'How DeepGrowth works',
  ogDescription: 'Five stages in a fixed order: discovery call, audit and plan, build, reach, and a monthly review.'
})
useHead({ link: [{ rel: 'canonical', href: `${config.public.siteUrl}/how-it-works` }] })
</script>
