<template>
  <header class="sticky top-0 z-50 border-b border-ink-100 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/75">
    <nav class="container-site flex h-16 items-center justify-between gap-6" aria-label="Main">
      <NuxtLink to="/" class="flex shrink-0 items-center" aria-label="DeepGrowth home"><BrandLogo /></NuxtLink>

      <ul class="hidden items-center gap-1 lg:flex">
        <li v-for="s in services" :key="s.slug">
          <NuxtLink :to="`/services/${s.slug}`" class="whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-ink-700 hover:text-ink-900" active-class="!text-brand-700">{{ s.name }}</NuxtLink>
        </li>
        <li v-for="l in links" :key="l.to" :class="l.wide ? 'hidden xl:block' : ''">
          <NuxtLink :to="l.to" class="whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-ink-700 hover:text-ink-900" active-class="!text-brand-700">{{ l.label }}</NuxtLink>
        </li>
      </ul>

      <div class="hidden items-center gap-2 lg:flex">
        <UiThemeToggle class="mr-1" />
        <a :href="config.public.newhamUrl" target="_blank" rel="noopener" class="hidden whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-ink-700 hover:text-ink-900 xl:inline-block">By Newham <i class="fa-solid fa-arrow-up-right-from-square text-[10px]" aria-hidden="true"></i><span class="sr-only"> (opens newhamtech.com in a new tab)</span></a>
        <NuxtLink to="/contact" class="btn-primary whitespace-nowrap py-2.5">Book a discovery call</NuxtLink>
      </div>

      <button type="button" class="rounded-lg p-2 text-ink-900 lg:hidden" :aria-expanded="open" aria-controls="mobile-menu" :aria-label="open ? 'Close menu' : 'Open menu'" @click="open = !open">
        <i :class="open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'" class="text-xl" aria-hidden="true"></i>
      </button>
    </nav>

    <div v-show="open" id="mobile-menu" class="border-t border-ink-100 bg-white lg:hidden">
      <div class="container-site max-h-[80vh] overflow-y-auto py-4">
        <p class="eyebrow mb-2">Services</p>
        <ul class="mb-4 grid gap-2">
          <li v-for="s in services" :key="s.slug">
            <NuxtLink :to="`/services/${s.slug}`" class="flex items-center gap-3 rounded-xl border border-ink-100 p-2.5 hover:bg-ink-50">
              <span class="icon-tile h-9 w-9"><i :class="s.icon" aria-hidden="true"></i></span>
              <span class="min-w-0">
                <span class="block text-sm font-semibold text-ink-900">{{ s.name }}</span>
                <span class="block text-[11px] text-ink-500">{{ s.stage }}</span>
              </span>
            </NuxtLink>
          </li>
        </ul>
        <ul class="flex flex-col border-t border-ink-100 pt-3">
          <li v-for="l in links" :key="l.to"><NuxtLink :to="l.to" class="block rounded-lg px-2 py-2.5 text-sm font-medium text-ink-800 hover:bg-ink-50">{{ l.label }}</NuxtLink></li>
          <li><a :href="config.public.newhamUrl" target="_blank" rel="noopener" class="block rounded-lg px-2 py-2.5 text-sm font-medium text-ink-800 hover:bg-ink-50">newhamtech.com <i class="fa-solid fa-arrow-up-right-from-square text-[10px]" aria-hidden="true"></i></a></li>
        </ul>
        <div class="mt-4 flex items-center justify-between border-t border-ink-100 pt-4"><span class="text-sm font-medium text-ink-700">Theme</span><UiThemeToggle /></div>
        <NuxtLink to="/contact" class="btn-primary mt-4 w-full">Book a discovery call</NuxtLink>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { services } from '~/data/services'

const config = useRuntimeConfig()
const open = ref(false)
const route = useRoute()
watch(() => route.fullPath, () => { open.value = false })
const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') open.value = false }
onMounted(() => document.addEventListener('keydown', onKey))
onBeforeUnmount(() => document.removeEventListener('keydown', onKey))

const links: { to: string; label: string; wide?: boolean }[] = [
  { to: '/how-it-works', label: 'How it works', wide: true },
  { to: '/guides', label: 'Guides' },
  // wide: desktop link shown from xl up, so the row fits at 1024–1279px (it is always in the mobile menu and footer).
  { to: '/about', label: 'About', wide: true }
]
</script>
