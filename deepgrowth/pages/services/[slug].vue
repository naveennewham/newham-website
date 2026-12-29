<template>
  <div>
    <section class="relative overflow-hidden bg-hero text-white">
      <div class="bg-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true"></div>
      <div class="container-site relative grid items-center gap-12 py-20 lg:grid-cols-[1.2fr_1fr] lg:py-24">
        <div>
          <p class="eyebrow-dark">{{ service.stage }} · DeepGrowth<span v-if="service.ai" class="chip-ai ml-1">AI</span></p>
          <h1 class="h-display mt-4 text-white">{{ service.name }}</h1>
          <p class="lead-dark mt-6 max-w-xl">{{ service.lead }}</p>
          <div class="mt-8 flex flex-wrap gap-3">
            <NuxtLink :to="`/contact?service=${service.slug}`" class="btn-accent">Book a discovery call <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i></NuxtLink>
            <a href="#included" class="btn-ghost-dark">What is included</a>
          </div>
        </div>
        <div class="theme-keep rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur sm:p-8">
          <span class="flex h-14 w-14 items-center justify-center rounded-2xl text-2xl" :class="service.ai ? 'bg-ai-gradient text-white' : 'bg-white/10 text-cyan-400'"><i :class="service.icon" aria-hidden="true"></i></span>
          <p class="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-cyan-400">In short</p>
          <ul class="mt-3 space-y-3">
            <li v-for="p in service.points" :key="p" class="flex gap-3 text-base text-white"><i class="fa-solid fa-check mt-1 text-cyan-400" aria-hidden="true"></i>{{ p }}</li>
          </ul>
        </div>
      </div>
    </section>

    <section id="included" class="section scroll-mt-16">
      <div class="container-site">
        <UiSectionHeader eyebrow="What is included" :title="`${service.name}, part by part`" :lead="service.summary" />
        <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <UiReveal v-for="(f, i) in service.includes" :key="f.title" :delay="(i % 3) * 70" class="h-full"><UiFeatureCard :icon="f.icon" :title="f.title" :text="f.text" /></UiReveal>
        </div>
      </div>
    </section>

    <section class="section bg-ink-50">
      <div class="container-site">
        <UiSectionHeader center eyebrow="How we run it" title="Four steps, in order" />
        <div class="mt-12"><UiStepFlow :steps="service.steps" /></div>
      </div>
    </section>

    <section class="section">
      <div class="container-site">
        <UiSectionHeader eyebrow="The rest of the package" title="Built to work with the other two parts" lead="Each part can stand alone, but they are planned together: the site is built for the campaigns, and the campaigns are measured by the leads." />
        <ul class="mt-10 grid gap-6 md:grid-cols-2">
          <li v-for="o in others" :key="o.slug">
            <NuxtLink :to="`/services/${o.slug}`" class="card-hover flex h-full items-start gap-4">
              <span class="icon-tile shrink-0" :class="o.ai ? '!bg-ai-50 !text-ai-700' : ''"><i :class="o.icon" aria-hidden="true"></i></span>
              <span>
                <span class="eyebrow">{{ o.stage }}</span>
                <span class="mt-1 block text-lg font-bold text-ink-900">{{ o.name }}</span>
                <span class="mt-1 block text-sm leading-relaxed text-ink-600">{{ o.summary }}</span>
              </span>
            </NuxtLink>
          </li>
        </ul>
      </div>
    </section>

    <!-- Where and for whom: links to the location and industry pages. -->
    <section class="section-tight border-t border-ink-100">
      <div class="container-site grid gap-10 md:grid-cols-2">
        <div>
          <h2 class="text-xl font-bold">Where we work</h2>
          <p class="mt-2 text-sm leading-relaxed text-ink-600">{{ service.name }} for businesses in Singapore and across India, from our offices in Singapore and Chennai.</p>
          <ul class="mt-4 flex flex-wrap gap-2">
            <li v-for="l in locations" :key="l.slug"><NuxtLink :to="`/${l.slug}`" class="chip hover:border-brand-500"><i class="fa-solid fa-location-dot text-brand-600" aria-hidden="true"></i>{{ l.city }}</NuxtLink></li>
          </ul>
        </div>
        <div>
          <h2 class="text-xl font-bold">Who we work with</h2>
          <p class="mt-2 text-sm leading-relaxed text-ink-600">The approach changes with how your buyers search.</p>
          <ul class="mt-4 flex flex-wrap gap-2">
            <li v-for="i in industries" :key="i.slug"><NuxtLink :to="`/industries/${i.slug}`" class="chip hover:border-brand-500"><i :class="i.icon" class="text-brand-600" aria-hidden="true"></i>{{ i.name }}</NuxtLink></li>
          </ul>
        </div>
      </div>
    </section>

    <section v-if="hasGuides" class="section bg-ink-50">
      <div class="container-site">
        <UiSectionHeader eyebrow="Guides" :title="`Guides on ${service.name.toLowerCase().replace('ai ', 'AI ')}`" />
        <div class="mt-10"><PageGuideCards :only="service.slug" /></div>
      </div>
    </section>

    <section class="section" :class="hasGuides ? '' : 'bg-ink-50'">
      <div class="container-site grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <UiSectionHeader eyebrow="Questions" :title="`About ${service.name.toLowerCase().replace('ai ', 'AI ')}`" />
        <UiFaqList :items="service.faqs" />
      </div>
    </section>

    <UiCtaBand />
  </div>
</template>

<script setup lang="ts">
import { services, serviceBySlug } from '~/data/services'
import { locations } from '~/data/locations'
import { industries } from '~/data/industries'
import { guides } from '~/data/guides'

const route = useRoute()
const found = serviceBySlug(String(route.params.slug))
if (!found) throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
const service = found
const others = services.filter((s) => s.slug !== service.slug)
const hasGuides = guides.some((g) => g.service === service.slug)
const config = useRuntimeConfig()

useSeoMeta({ title: service.seo.title, description: service.seo.description, ogTitle: `${service.name} | DeepGrowth`, ogDescription: service.seo.description })
useHead({
  link: [{ rel: 'canonical', href: `${config.public.siteUrl}/services/${service.slug}` }],
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org', '@type': 'Service', name: service.name, description: service.summary,
      url: `${config.public.siteUrl}/services/${service.slug}`,
      serviceType: service.name, areaServed: [{ '@type': 'Country', name: 'Singapore' }, { '@type': 'Country', name: 'India' }],
      provider: { '@id': `${config.public.siteUrl}/#org` }
    })
  }]
})
</script>
