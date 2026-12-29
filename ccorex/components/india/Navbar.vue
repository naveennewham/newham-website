<template>
  <header class="sticky top-0 z-50 border-b border-ink-100 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/75">
    <nav class="container-site flex h-16 items-center justify-between gap-4" aria-label="Main">
      <NuxtLink to="/in" class="flex shrink-0 items-center gap-2" aria-label="CCorex India home">
        <img src="/ccorex-logo-sm.png" alt="CCorex" class="logo-auto h-7 w-auto brightness-0" width="112" height="28" />
        <span class="rounded-md bg-amber-50 px-1.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-amber-800 ring-1 ring-amber-200">India</span>
      </NuxtLink>

      <ul class="hidden items-center gap-1 lg:flex">
        <!-- Products mega menu, same pattern as the Singapore site -->
        <li ref="menuRef" class="relative" @mouseenter="menu = true" @mouseleave="menu = false">
          <button
            type="button"
            class="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-ink-700 hover:text-ink-900"
            :aria-expanded="menu" aria-controls="in-products-menu"
            @click="menu = !menu"
          >
            Products <i class="fa-solid fa-chevron-down text-[10px] transition-transform" :class="menu ? 'rotate-180' : ''" aria-hidden="true"></i>
          </button>
          <div v-show="menu" id="in-products-menu" class="absolute -left-24 top-full w-[880px] pt-2">
            <div class="light-surface grid grid-cols-[300px_1fr] overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-lift">
              <!-- App list -->
              <div class="border-r border-ink-100 p-2.5" @mouseleave="rowHover = false">
                <p class="px-2.5 pb-1.5 pt-1 text-[11px] font-semibold uppercase tracking-wider text-ink-500">CCorex apps for India</p>
                <ul>
                  <li v-for="(a, i) in indiaApps" :key="a.slug">
                    <NuxtLink
                      :to="a.to"
                      class="flex items-center gap-3 rounded-xl px-2.5 py-2 transition-colors"
                      :class="hovered === i ? 'bg-ink-50' : ''"
                      @mouseenter="hovered = i; rowHover = true"
                      @focus="hovered = i; rowHover = true"
                      @click="menu = false"
                    >
                      <UiAppIcon :app="a.slug" size="sm" />
                      <span class="min-w-0 flex-1">
                        <span class="flex items-center gap-1.5 text-sm font-semibold text-ink-900">{{ a.name }}<span v-if="a.ai" class="rounded-full bg-ai-50 px-1.5 text-[9px] font-semibold text-ai-700">AI</span></span>
                        <span class="block truncate text-xs text-ink-500">{{ a.category }}</span>
                      </span>
                      <i class="fa-solid fa-chevron-right text-[10px] transition-opacity" :class="hovered === i ? 'text-ink-500 opacity-100' : 'opacity-0'" aria-hidden="true"></i>
                    </NuxtLink>
                  </li>
                </ul>
              </div>

              <!-- Snapshot of the hovered app -->
              <div class="flex flex-col p-4">
                <Transition name="snap" mode="out-in">
                  <div :key="current.slug" class="relative flex flex-1 flex-col overflow-hidden rounded-2xl p-6 text-white" :style="{ background: accent.bg }">
                    <i :class="current.icon" class="pointer-events-none absolute -bottom-8 -right-6 text-[11rem] text-white/10" aria-hidden="true"></i>
                    <span class="pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" aria-hidden="true"></span>

                    <div class="relative flex items-start justify-between gap-4">
                      <div class="flex items-center gap-3">
                        <span class="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 text-2xl shadow-lg ring-1 ring-white/30 backdrop-blur"><i :class="current.icon" aria-hidden="true"></i></span>
                        <div>
                          <p class="text-[11px] font-semibold uppercase tracking-wider text-white/75">{{ current.category }}</p>
                          <p class="font-display text-2xl font-extrabold leading-tight">{{ current.name }}</p>
                        </div>
                      </div>
                      <span class="rounded-full bg-white/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ring-1 ring-white/30">{{ badges[current.slug] ?? 'Singapore & India' }}</span>
                    </div>

                    <p class="relative mt-4 min-h-[2.75rem] max-w-md text-sm leading-snug text-white/90">{{ current.summary }}</p>

                    <ol class="relative mt-5 grid grid-cols-[1fr_auto_1fr_auto_1fr] items-stretch gap-1.5">
                      <template v-for="(pt, i) in current.points" :key="pt">
                        <li class="pt-card flex flex-col rounded-xl bg-white/15 p-3 ring-1 ring-white/20 backdrop-blur" :style="{ animationDelay: `${i * 0.08}s` }">
                          <span class="text-[10px] font-bold text-white/70">0{{ i + 1 }}</span>
                          <span class="mt-1 text-xs font-semibold leading-snug">{{ pt }}</span>
                        </li>
                        <li v-if="i < current.points.length - 1" class="flex items-center text-[10px] text-white/60" aria-hidden="true"><i class="fa-solid fa-chevron-right"></i></li>
                      </template>
                    </ol>

                    <div class="relative mt-auto flex items-center justify-between pt-5">
                      <span class="flex items-center gap-2 text-[11px] text-white/75">
                        Works with
                        <span class="flex -space-x-1.5"><UiAppIcon v-for="o in others" :key="o" :app="o" size="xs" class="ring-2 ring-white/40" /></span>
                      </span>
                      <NuxtLink :to="current.to" class="inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-sm font-bold shadow-lg transition-transform hover:-translate-y-0.5" :style="{ color: accent.ink }" @click="menu = false">Explore {{ current.name }} <i class="fa-solid fa-arrow-right text-[10px]" aria-hidden="true"></i></NuxtLink>
                    </div>
                  </div>
                </Transition>
                <div class="mt-3 flex items-center justify-between px-1 text-sm">
                  <span class="text-xs text-ink-500">One sign-in for every app</span>
                  <span class="flex items-center gap-4">
                    <NuxtLink to="/in" class="font-semibold text-brand-700 hover:text-brand-900" @click="menu = false">CCorex India home</NuxtLink>
                    <NuxtLink to="/in/contact" class="text-ink-600 hover:text-ink-900" @click="menu = false">Book a demo</NuxtLink>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </li>
        <li v-for="l in links" :key="l.to">
          <NuxtLink :to="l.to" class="rounded-lg px-3 py-2 text-sm font-medium text-ink-700 hover:text-ink-900" active-class="text-brand-700">{{ l.label }}</NuxtLink>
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
        <li><p class="eyebrow mb-1 px-2">Products</p></li>
        <li v-for="a in indiaApps" :key="a.slug">
          <NuxtLink :to="a.to" class="flex items-center gap-3 rounded-lg px-2 py-2 text-sm font-semibold text-ink-900" @click="open = false"><UiAppIcon :app="a.slug" size="xs" />{{ a.name }}<span class="text-xs font-normal text-ink-500">{{ a.category }}</span></NuxtLink>
        </li>
        <li v-for="l in links" :key="l.to"><NuxtLink :to="l.to" class="block rounded-lg px-2 py-2 text-sm font-semibold text-ink-900" @click="open = false">{{ l.label }}</NuxtLink></li>
        <li><NuxtLink to="/in/contact" class="btn-primary mt-2 w-full justify-center" @click="open = false">Book a demo</NuxtLink></li>
        <li><NuxtLink to="/" class="block px-2 py-2 text-xs font-semibold text-ink-500" @click="open = false">Singapore site</NuxtLink></li>
      </ul>
    </div>
  </header>
</template>

<script setup lang="ts">
import { indiaApps } from '~/data/india'
const { $track } = useNuxtApp() as unknown as { $track?: { event?: (n: string, p: Record<string, string>) => void } }

const open = ref(false)
const menu = ref(false)
const route = useRoute()
watch(() => route.fullPath, () => { open.value = false; menu.value = false })

// The hovered app shows as a tile; while open, step through the apps every 2.2 s unless the pointer is on a row.
const hovered = ref(0)
const rowHover = ref(false)
let cycle: ReturnType<typeof setInterval> | undefined
watch(menu, (m) => {
  clearInterval(cycle)
  if (!m) { rowHover.value = false; return }
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  cycle = setInterval(() => { if (!rowHover.value) hovered.value = (hovered.value + 1) % indiaApps.length }, 2200)
})
const current = computed(() => indiaApps[hovered.value]!)
const badges: Record<string, string> = { deeppms: 'Built for India', deephr: 'Indian payroll' }
// Tile colours follow the app icons.
const accents: Record<string, { bg: string; ink: string }> = {
  'deeppms': { bg: 'linear-gradient(135deg, #f39b55, #b8561f)', ink: '#9a4614' },
  'deephr': { bg: 'linear-gradient(135deg, #4fa95f, #2e7a3e)', ink: '#2e7a3e' },
  'deepassist': { bg: 'linear-gradient(135deg, #8b6cff, #4b2fc0)', ink: '#4b2fc0' },
  'pdf-editor': { bg: 'linear-gradient(135deg, #ec6a5e, #a8322b)', ink: '#a8322b' },
  'deep-drive': { bg: 'linear-gradient(135deg, #b257cf, #6e2a8c)', ink: '#6e2a8c' }
}
const accent = computed(() => accents[current.value.slug] ?? accents.deeppms!)
const others = computed(() => indiaApps.map((a) => a.slug).filter((s) => s !== current.value.slug).slice(0, 4))

// Close on Escape or outside click.
const menuRef = ref<HTMLElement | null>(null)
const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { menu.value = false; open.value = false } }
const onDocClick = (e: MouseEvent) => { if (menu.value && menuRef.value && !menuRef.value.contains(e.target as Node)) menu.value = false }
onMounted(() => { document.addEventListener('keydown', onKey); document.addEventListener('click', onDocClick) })
onBeforeUnmount(() => { clearInterval(cycle); document.removeEventListener('keydown', onKey); document.removeEventListener('click', onDocClick) })

const links = [
  { to: '/in/products/deeppms', label: 'DeepPMS' },
  { to: '/in/products/deephr', label: 'DeepHR' },
  { to: '/in/tools', label: 'Free tools' },
  { to: '/in/templates', label: 'Templates' },
  { to: '/in/resources', label: 'Guides' },
  { to: '/in/contact', label: 'Contact' }
]
</script>

<style scoped>
.snap-enter-active, .snap-leave-active { transition: opacity .18s ease, transform .18s ease; }
.snap-enter-from { opacity: 0; transform: translateY(4px); }
.snap-leave-to { opacity: 0; }
.pt-card { animation: pt .35s ease both; }
@keyframes pt { from { opacity: 0; transform: translateY(6px); } }
@media (prefers-reduced-motion: reduce) { .pt-card { animation: none; } }
</style>
