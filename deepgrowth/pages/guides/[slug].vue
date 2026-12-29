<template>
  <div>
    <section class="relative overflow-hidden bg-hero text-white">
      <div class="bg-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true"></div>
      <div class="container-site relative py-16 lg:py-20">
        <p class="eyebrow-dark"><NuxtLink to="/guides" class="hover:text-white">Guides</NuxtLink> · {{ service?.name }}</p>
        <h1 class="mt-4 max-w-4xl font-display text-3xl font-bold leading-tight text-white sm:text-5xl sm:leading-[1.1]">{{ guide.title }}</h1>
        <p class="mt-5 text-sm text-ink-200">By the DeepGrowth team at Newham · <time :datetime="guide.updated ?? guide.date">{{ dateLabel }}</time> · {{ guide.minutes }} min read</p>
      </div>
    </section>

    <article class="section">
      <div class="container-site grid gap-12 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <div class="max-w-3xl">
          <!-- The answer first, so it can be quoted on its own. -->
          <p class="text-xl leading-relaxed text-ink-800">{{ guide.intro }}</p>
          <div class="mt-8 rounded-2xl border border-brand-100 bg-brand-50 p-6">
            <h2 class="text-sm font-semibold uppercase tracking-[0.14em] text-brand-700">In short</h2>
            <ul class="mt-3 space-y-2">
              <li v-for="t in guide.takeaways" :key="t" class="flex gap-2.5 text-brand-900"><i class="fa-solid fa-check mt-1 text-brand-600" aria-hidden="true"></i>{{ t }}</li>
            </ul>
          </div>
          <section v-for="s in guide.sections" :key="s.h" class="mt-10">
            <h2 class="text-2xl font-bold">{{ s.h }}</h2>
            <p v-for="p in s.p" :key="p" class="mt-4 leading-relaxed text-ink-700">{{ p }}</p>
            <ul v-if="s.list" class="mt-4 space-y-2.5">
              <li v-for="l in s.list" :key="l" class="flex gap-2.5 leading-relaxed text-ink-700"><i class="fa-solid fa-circle mt-2.5 text-[6px] text-brand-600" aria-hidden="true"></i>{{ l }}</li>
            </ul>
          </section>
          <section class="mt-12">
            <h2 class="text-2xl font-bold">Common questions</h2>
            <div class="mt-5"><UiFaqList :items="guide.faqs" /></div>
          </section>
        </div>

        <aside class="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div v-if="service" class="card">
            <span class="icon-tile" :class="service.ai ? '!bg-ai-50 !text-ai-700' : ''"><i :class="service.icon" aria-hidden="true"></i></span>
            <p class="eyebrow mt-4">{{ service.stage }} · DeepGrowth</p>
            <h2 class="mt-1 text-lg font-bold">{{ service.name }}</h2>
            <p class="mt-2 text-sm leading-relaxed text-ink-600">{{ service.summary }}</p>
            <NuxtLink :to="`/services/${service.slug}`" class="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">About this service <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i></NuxtLink>
          </div>
          <div class="theme-keep rounded-2xl bg-[#03191f] p-6 text-white">
            <h2 class="text-lg font-bold text-white">Want us to look at your site?</h2>
            <p class="mt-2 text-sm leading-relaxed text-ink-200">Book a 30-minute discovery call about your website, your marketing and where enquiries come from today.</p>
            <NuxtLink :to="`/contact?service=${guide.service}`" class="btn-accent mt-5 w-full">Book a discovery call <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i></NuxtLink>
          </div>
        </aside>
      </div>
    </article>

    <section class="section bg-ink-50">
      <div class="container-site">
        <UiSectionHeader eyebrow="More guides" title="Keep reading" />
        <div class="mt-10"><PageGuideCards :exclude="guide.slug" :limit="3" /></div>
      </div>
    </section>

    <UiCtaBand />
  </div>
</template>

<script setup lang="ts">
import { guideBySlug } from '~/data/guides'
import { serviceBySlug } from '~/data/services'

const found = guideBySlug(String(useRoute().params.slug))
if (!found) throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
const guide = found
const service = serviceBySlug(guide.service)
const config = useRuntimeConfig()
const url = `${config.public.siteUrl}/guides/${guide.slug}`
const dateLabel = new Date(`${guide.updated ?? guide.date}T00:00:00Z`).toLocaleDateString('en-SG', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

useSeoMeta({ title: guide.seoTitle ?? guide.title, description: guide.description, ogTitle: guide.title, ogDescription: guide.description, ogType: 'article', articlePublishedTime: guide.date, articleModifiedTime: guide.updated ?? guide.date })
useHead({
  link: [{ rel: 'canonical', href: url }],
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org', '@type': 'Article', headline: guide.title, description: guide.description,
      datePublished: guide.date, dateModified: guide.updated ?? guide.date, mainEntityOfPage: url,
      image: `${config.public.siteUrl}/images/og-deepgrowth.jpg`,
      author: { '@type': 'Organization', name: 'DeepGrowth by Newham', url: config.public.siteUrl },
      publisher: { '@id': `${config.public.siteUrl}/#org` }
    })
  }]
})
</script>
