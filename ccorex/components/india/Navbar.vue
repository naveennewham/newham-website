<template>
  <header class="sticky top-0 z-50 border-b border-ink-100 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/75">
    <nav class="container-site flex h-16 items-center justify-between gap-4" aria-label="Main">
      <NuxtLink to="/in" class="flex shrink-0 items-center gap-2" aria-label="CCorex India home">
        <img src="/ccorex-logo-sm.png" alt="CCorex" class="logo-auto h-7 w-auto brightness-0" width="112" height="28" />
        <span class="rounded-md bg-amber-50 px-1.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-amber-800 ring-1 ring-amber-200">India</span>
      </NuxtLink>

      <ul class="hidden items-center gap-1 lg:flex">
        <li v-for="a in indiaApps" :key="a.slug">
          <NuxtLink :to="a.to" class="rounded-lg px-3 py-2 text-sm font-medium text-ink-700 hover:text-ink-900">{{ a.name }}</NuxtLink>
        </li>
      </ul>

      <div class="flex items-center gap-2">
        <NuxtLink to="/" class="hidden rounded-lg px-2.5 py-2 text-xs font-semibold text-ink-500 hover:text-ink-900 sm:block" title="CCorex for Singapore">Singapore site</NuxtLink>
        <UiThemeToggle />
        <NuxtLink to="/in/contact" class="btn-primary hidden sm:inline-flex" @click="$track?.event?.('cta_click', { location: 'in_nav' })">Book a demo</NuxtLink>
        <button type="button" class="rounded-lg p-2 text-ink-700 lg:hidden" :aria-expanded="open" aria-controls="in-mobile-menu" aria-label="Menu" @click="open = !open">
          <i class="fa-solid" :class="open ? 'fa-xmark' : 'fa-bars'" aria-hidden="true"></i>
        </button>
      </div>
    </nav>
    <div v-show="open" id="in-mobile-menu" class="border-t border-ink-100 bg-white lg:hidden">
      <ul class="container-site grid gap-1 py-3">
        <li v-for="a in indiaApps" :key="a.slug">
          <NuxtLink :to="a.to" class="flex items-center gap-3 rounded-lg px-2 py-2 text-sm font-semibold text-ink-900" @click="open = false"><UiAppIcon :app="a.slug" size="xs" />{{ a.name }}<span class="text-xs font-normal text-ink-500">{{ a.category }}</span></NuxtLink>
        </li>
        <li><NuxtLink to="/in/contact" class="btn-primary mt-2 w-full justify-center" @click="open = false">Book a demo</NuxtLink></li>
        <li><NuxtLink to="/" class="block px-2 py-2 text-xs font-semibold text-ink-500" @click="open = false">Singapore site</NuxtLink></li>
      </ul>
    </div>
  </header>
</template>

<script setup lang="ts">
import { indiaApps } from '~/data/india'
const open = ref(false)
const { $track } = useNuxtApp() as unknown as { $track?: { event?: (n: string, p: Record<string, string>) => void } }
</script>
