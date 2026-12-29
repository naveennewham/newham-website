<template>
  <footer class="bg-brand-950 text-ink-300">
    <div class="container-site grid gap-10 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
      <div class="max-w-sm">
        <img src="/ccorex-logo-sm.png" alt="CCorex" class="h-7 w-auto brightness-0 invert" width="112" height="28" loading="lazy" />
        <p class="mt-4 text-sm leading-relaxed">Project cost control and Indian payroll for construction companies, on one login.</p>
        <p class="mt-4 text-sm">Delivered in India by <span class="font-semibold text-white">{{ indiaCompany.name }}</span>, {{ indiaCompany.city }}.</p>
        <p class="mt-2 text-xs text-ink-400">{{ indiaCompany.address }}</p>
      </div>
      <div>
        <h2 class="text-sm font-semibold text-white">Products for India</h2>
        <ul class="mt-4 space-y-2.5 text-sm">
          <li v-for="a in indiaApps" :key="a.slug"><NuxtLink :to="a.to" class="hover:text-white">{{ a.name }}</NuxtLink></li>
        </ul>
        <h2 class="mt-8 text-sm font-semibold text-white">Solutions</h2>
        <ul class="mt-4 space-y-2.5 text-sm">
          <li v-for="s in indiaSolutions" :key="s.slug"><NuxtLink :to="indiaSolutionPath(s)" class="hover:text-white">{{ s.name }}</NuxtLink></li>
        </ul>
      </div>
      <div>
        <h2 class="text-sm font-semibold text-white">Company</h2>
        <ul class="mt-4 space-y-2.5 text-sm">
          <li><NuxtLink to="/in/resources" class="hover:text-white">Guides</NuxtLink></li>
          <li><NuxtLink to="/in/templates" class="hover:text-white">Free Excel templates</NuxtLink></li>
          <li><NuxtLink to="/in/tools" class="hover:text-white">Free calculators</NuxtLink></li>
          <li v-for="t in indiaTools" :key="t.slug"><NuxtLink :to="indiaToolPath(t)" class="hover:text-white">{{ t.name }}</NuxtLink></li>
          <li><NuxtLink to="/in/contact" class="hover:text-white">Contact &amp; demo</NuxtLink></li>
          <li><a :href="`mailto:${indiaCompany.email}`" class="hover:text-white">{{ indiaCompany.email }}</a></li>
          <li><NuxtLink to="/about" class="hover:text-white">About Newham</NuxtLink></li>
          <li><NuxtLink to="/" class="hover:text-white">CCorex Singapore</NuxtLink></li>
        </ul>
      </div>
    </div>
    <div class="border-t border-white/10">
      <div class="container-site flex flex-col gap-2 py-6 text-xs text-ink-400 sm:flex-row sm:items-center sm:justify-between">
        <p>© {{ year }} {{ indiaCompany.name }}. CCorex is a product of Newham.</p>
        <p class="flex flex-wrap items-center gap-x-4 gap-y-1">
          <NuxtLink to="/privacy" class="hover:text-white">Privacy</NuxtLink>
          <button type="button" class="hover:text-white" @click="openSettings">Cookie settings</button>
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { indiaApps, indiaCompany } from '~/data/india'
import { indiaTools, indiaToolPath } from '~/data/indiaTools'
import { indiaSolutions, indiaSolutionPath } from '~/data/indiaSolutions'
const year = new Date().getFullYear()
const { openSettings } = useConsent()
</script>
