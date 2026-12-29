<template>
  <footer class="bg-brand-950 text-ink-300">
    <div class="container-site grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-[1.5fr_repeat(4,1fr)]">
      <div class="max-w-xs">
        <BrandLogo on-dark />
        <p class="mt-4 text-sm leading-relaxed">Website, AI marketing and lead generation in one package.</p>
        <p class="mt-4 text-sm">Delivered by <a :href="config.public.newhamUrl" class="font-semibold text-white hover:text-cyan-400">Newham Solutions Pte. Ltd.</a>, Singapore.</p>
        <p class="mt-2 text-xs text-ink-400">UEN 202346654E<br />101 Kitchener Road, #03-14, Jalan Besar Plaza, Singapore 208511</p>
        <p class="mt-2 text-xs text-ink-400">Chennai: 3rd Floor, Plot no. 21, Perungudi, OMR, Chennai 600096</p>
      </div>
      <div>
        <h2 class="text-sm font-semibold text-white">Services</h2>
        <ul class="mt-4 space-y-2.5 text-sm">
          <li v-for="s in services" :key="s.slug"><NuxtLink :to="`/services/${s.slug}`" class="hover:text-white">{{ s.name }}</NuxtLink></li>
          <li><NuxtLink to="/how-it-works" class="hover:text-white">How it works</NuxtLink></li>
        </ul>
        <h2 class="mt-8 text-sm font-semibold text-white">Guides</h2>
        <ul class="mt-4 space-y-2.5 text-sm">
          <li v-for="g in guides" :key="g.slug"><NuxtLink :to="`/guides/${g.slug}`" class="hover:text-white">{{ shortTitle(g.title) }}</NuxtLink></li>
          <li><NuxtLink to="/guides" class="hover:text-white">All guides</NuxtLink></li>
        </ul>
      </div>
      <div>
        <h2 class="text-sm font-semibold text-white">Industries</h2>
        <ul class="mt-4 space-y-2.5 text-sm">
          <li v-for="i in industries" :key="i.slug"><NuxtLink :to="`/industries/${i.slug}`" class="hover:text-white">{{ i.name }}</NuxtLink></li>
        </ul>
        <h2 class="mt-8 text-sm font-semibold text-white">Locations</h2>
        <ul class="mt-4 space-y-2.5 text-sm">
          <li v-for="l in locations" :key="l.slug"><NuxtLink :to="`/${l.slug}`" class="hover:text-white">{{ l.city }}</NuxtLink></li>
        </ul>
      </div>
      <div>
        <h2 class="text-sm font-semibold text-white">Company</h2>
        <ul class="mt-4 space-y-2.5 text-sm">
          <li><NuxtLink to="/about" class="hover:text-white">About</NuxtLink></li>
          <li><NuxtLink to="/contact" class="hover:text-white">Contact</NuxtLink></li>
          <li><a href="mailto:admin@newhamtech.com" class="hover:text-white">admin@newhamtech.com</a></li>
          <li><a href="tel:+6587848588" class="hover:text-white">+65 8784 8588</a></li>
        </ul>
      </div>
      <div>
        <h2 class="text-sm font-semibold text-white">From Newham</h2>
        <ul class="mt-4 space-y-2.5 text-sm">
          <li><a :href="config.public.newhamUrl" target="_blank" rel="noopener" class="hover:text-white">newhamtech.com <i class="fa-solid fa-arrow-up-right-from-square text-[10px]" aria-hidden="true"></i></a></li>
          <li><a :href="config.public.ccorexUrl" target="_blank" rel="noopener" class="hover:text-white">CCorex construction software <i class="fa-solid fa-arrow-up-right-from-square text-[10px]" aria-hidden="true"></i></a></li>
        </ul>
      </div>
    </div>
    <div class="border-t border-white/10">
      <div class="container-site flex flex-col gap-2 py-6 text-xs text-ink-400 sm:flex-row sm:items-center sm:justify-between">
        <p>© {{ year }} Newham Solutions Pte. Ltd. DeepGrowth is a product of Newham.</p>
        <p class="flex flex-wrap items-center gap-x-4 gap-y-1">
          <NuxtLink to="/privacy" class="hover:text-white">Privacy</NuxtLink>
          <button type="button" class="hover:text-white" @click="openSettings">Cookie settings</button>
          <span>Deeper roots. Higher growth.</span>
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { services } from '~/data/services'
import { industries } from '~/data/industries'
import { locations } from '~/data/locations'
import { guides } from '~/data/guides'
// Footer links use the part of a guide's title before the colon or question mark.
const shortTitle = (t: string) => t.split(/[:?]/)[0]! + (t.includes('?') && !t.includes(':') ? '?' : '')
const config = useRuntimeConfig()
const year = new Date().getFullYear()
const { openSettings } = useConsent()
</script>
