<template>
  <div class="theme-keep relative rounded-3xl border border-white/10 bg-white/5 p-6 shadow-frame backdrop-blur sm:p-8">
    <div class="flex items-end justify-between gap-6">
      <div>
        <p class="text-xs font-semibold uppercase tracking-[0.14em] text-cyan-400">How the package fits together</p>
        <p class="mt-2 font-display text-2xl font-bold text-white">Roots first, then growth</p>
      </div>
      <!-- The logo's bars and roots, drawn large. Roots grow first, bars follow. -->
      <svg viewBox="0 0 64 64" class="h-24 w-24 shrink-0" role="img" aria-label="Three bars rising above a line, each with a root below it">
        <g class="fill-white">
          <rect class="bar" style="animation-delay: .5s" x="7" y="24" width="13" height="12" rx="3" />
          <rect class="bar" style="animation-delay: .65s" x="25.5" y="15" width="13" height="21" rx="3" />
          <rect class="bar" style="animation-delay: .8s" x="44" y="4" width="13" height="32" rx="3" />
        </g>
        <g class="fill-cyan-500">
          <rect class="root" x="7" y="40" width="13" height="6" rx="3" />
          <rect class="root" style="animation-delay: .15s" x="25.5" y="40" width="13" height="11" rx="3" />
          <rect class="root" style="animation-delay: .3s" x="44" y="40" width="13" height="18" rx="3" />
        </g>
      </svg>
    </div>

    <ol class="mt-6 space-y-3">
      <li v-for="(s, i) in services" :key="s.slug">
        <NuxtLink :to="`/services/${s.slug}`" class="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors hover:border-cyan-400/60 hover:bg-white/10">
          <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl" :class="s.ai ? 'bg-ai-gradient text-white' : 'bg-white/10 text-cyan-400'"><i :class="s.icon" aria-hidden="true"></i></span>
          <span class="min-w-0 flex-1">
            <span class="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-ink-300">0{{ i + 1 }} · {{ s.stage }}<span v-if="s.ai" class="rounded-full bg-ai-50 px-1.5 text-[9px] font-semibold text-ai-700">AI</span></span>
            <span class="mt-0.5 block text-base font-semibold text-white">{{ s.name }}</span>
            <span class="mt-0.5 block text-sm text-ink-300">{{ s.points[0] }}</span>
          </span>
          <i class="fa-solid fa-arrow-right text-xs text-ink-400 transition-transform group-hover:translate-x-1 group-hover:text-cyan-400" aria-hidden="true"></i>
        </NuxtLink>
      </li>
    </ol>
  </div>
</template>

<script setup lang="ts">
import { services } from '~/data/services'
</script>

<style scoped>
/* Each shape has its finished look in markup; the animation only plays the entrance. */
.root { transform-box: fill-box; transform-origin: top; animation: grow-down .6s ease-out both; }
.bar { transform-box: fill-box; transform-origin: bottom; animation: grow-up .7s ease-out both; }
@keyframes grow-down { from { transform: scaleY(0); } }
@keyframes grow-up { from { transform: scaleY(0); } }
@media (prefers-reduced-motion: reduce) { .root, .bar { animation: none; } }
</style>
