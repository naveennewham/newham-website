<template>
  <div>
    <section class="relative overflow-hidden bg-hero text-white">
      <div class="bg-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true"></div>
      <div class="container-site relative py-20 lg:py-24">
        <p class="eyebrow-dark">About</p>
        <h1 class="h-display mt-4 max-w-3xl text-white">DeepGrowth is a product of Newham</h1>
        <p class="lead-dark mt-6 max-w-2xl">Newham Solutions Pte. Ltd. is a software company with teams in Singapore and Chennai. DeepGrowth packages the way we build and market our own websites into a service for other businesses.</p>
      </div>
    </section>

    <section class="section">
      <div class="container-site grid gap-12 lg:grid-cols-2">
        <div>
          <UiSectionHeader eyebrow="Where it comes from" title="We run this on our own sites first" />
          <p class="mt-6 leading-relaxed text-ink-600">Newham builds CCorex, a software suite for construction businesses, and runs two public websites: newhamtech.com and ccorex.com. The same team designs the pages, writes the guides, runs the campaigns and follows the enquiries back to their source.</p>
          <p class="mt-4 leading-relaxed text-ink-600">DeepGrowth offers that same work to other businesses: a website, AI-assisted marketing and lead generation, planned together and delivered by one team.</p>
          <div class="mt-8 flex flex-wrap gap-3">
            <a :href="config.public.newhamUrl" target="_blank" rel="noopener" class="btn-secondary">newhamtech.com <i class="fa-solid fa-arrow-up-right-from-square text-xs" aria-hidden="true"></i></a>
            <a :href="config.public.ccorexUrl" target="_blank" rel="noopener" class="btn-secondary">ccorex.com <i class="fa-solid fa-arrow-up-right-from-square text-xs" aria-hidden="true"></i></a>
          </div>
        </div>
        <div class="grid gap-6 sm:grid-cols-2">
          <UiFeatureCard v-for="v in values" :key="v.title" :icon="v.icon" :title="v.title" :text="v.text" />
        </div>
      </div>
    </section>

    <section class="section bg-ink-50">
      <div class="container-site">
        <UiSectionHeader eyebrow="The name" title="Deeper roots. Higher growth." lead="The logo shows three bars rising above a line, each with a root below it. The roots are the groundwork: the site, the tracking and the follow-up. The bars are what you see: enquiries. The tallest bar has the deepest root." />
        <div class="mt-10 flex flex-wrap items-center gap-10">
          <BrandLogo :size="72" text="text-5xl" />
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container-site">
        <UiSectionHeader eyebrow="Offices" title="Singapore and Chennai" />
        <div class="mt-10 grid gap-6 sm:grid-cols-2">
          <div class="card">
            <h3 class="text-lg font-bold">Singapore</h3>
            <p class="mt-2 text-sm leading-relaxed text-ink-600">Newham Solutions Pte. Ltd. · UEN 202346654E<br />101 Kitchener Road, #03-14<br />Jalan Besar Plaza, Singapore 208511</p>
          </div>
          <div class="card">
            <h3 class="text-lg font-bold">Chennai, India</h3>
            <p class="mt-2 text-sm leading-relaxed text-ink-600">3rd Floor, Plot no. 21, Perungudi, OMR<br />Chennai, Tamil Nadu 600096</p>
          </div>
        </div>
      </div>
    </section>

    <UiCtaBand />
  </div>
</template>

<script setup lang="ts">
const config = useRuntimeConfig()
const values = [
  { icon: 'fa-solid fa-seedling', title: 'Groundwork first', text: 'A site that can be found and can capture an enquiry comes before any campaign.' },
  { icon: 'fa-solid fa-user-check', title: 'People review the AI', text: 'AI drafts and analyses. A person edits and decides.' },
  { icon: 'fa-solid fa-scale-balanced', title: 'No invented numbers', text: 'We report what happened, by source, and promise no fixed lead counts.' },
  { icon: 'fa-solid fa-user-shield', title: 'Consent based', text: 'Tracking runs only after a visitor accepts it.' }
]
useSeoMeta({
  title: 'About DeepGrowth, a product of Newham',
  description: 'DeepGrowth is a product of Newham Solutions Pte. Ltd., a software company in Singapore and Chennai. It packages website, AI marketing and lead generation work.',
  ogTitle: 'About DeepGrowth',
  ogDescription: 'DeepGrowth is a product of Newham Solutions Pte. Ltd., with teams in Singapore and Chennai.'
})
useHead({ link: [{ rel: 'canonical', href: `${config.public.siteUrl}/about` }] })
</script>
