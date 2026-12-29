<template>
  <span class="inline-flex items-center gap-2" :class="onDark ? 'theme-keep' : ''">
    <svg viewBox="0 0 64 64" :width="size" :height="size" aria-hidden="true" class="shrink-0">
      <g :class="onDark ? 'fill-white' : 'fill-brand-700 dark:fill-white'">
        <rect x="7" y="24" width="13" height="12" rx="3" /><rect x="25.5" y="15" width="13" height="21" rx="3" /><rect x="44" y="4" width="13" height="32" rx="3" />
      </g>
      <g class="fill-cyan-500">
        <rect x="7" y="40" width="13" height="6" rx="3" /><rect x="25.5" y="40" width="13" height="11" rx="3" /><rect x="44" y="40" width="13" height="18" rx="3" />
      </g>
    </svg>
    <span v-if="!markOnly" class="font-display font-bold leading-none tracking-tight" :class="[text, onDark ? 'text-white' : 'text-brand-700 dark:text-white']"><span class="font-medium" :class="onDark ? 'text-cyan-400' : 'text-brand-500 dark:text-cyan-400'">Deep</span>Growth</span>
  </span>
</template>

<script setup lang="ts">
// The DeepGrowth logo: three bars above a line with their roots below it, plus the wordmark.
// onDark fixes the colours for surfaces that are dark in both themes (hero, footer).
withDefaults(defineProps<{ size?: number; text?: string; onDark?: boolean; markOnly?: boolean }>(), { size: 28, text: 'text-xl' })
</script>
