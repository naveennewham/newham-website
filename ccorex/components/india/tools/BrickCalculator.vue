<template>
  <div class="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
    <form class="card grid content-start gap-4" @submit.prevent>
      <h2 class="text-lg font-semibold">Wall</h2>
      <div class="grid gap-4 sm:grid-cols-3">
        <label class="block text-sm font-medium text-ink-900">Length (m)<input v-model="len" inputmode="decimal" class="calc-input mt-1.5" /></label>
        <label class="block text-sm font-medium text-ink-900">Height (m)<input v-model="ht" inputmode="decimal" class="calc-input mt-1.5" /></label>
        <label class="block text-sm font-medium text-ink-900">Thickness
          <select v-model="thk" class="calc-input mt-1.5"><option value="0.23">9 inch (230 mm)</option><option value="0.115">4.5 inch (115 mm)</option></select>
        </label>
      </div>
      <label class="block text-sm font-medium text-ink-900">Openings to deduct (m³)<input v-model="open" inputmode="decimal" class="calc-input mt-1.5" /><span class="calc-hint">Doors and windows: width × height × wall thickness.</span></label>
      <label class="block text-sm font-medium text-ink-900">Brick size
        <select v-model="size" class="calc-input mt-1.5"><option v-for="(b, k) in BRICK_SIZES" :key="k" :value="k">{{ b.label }}</option></select>
      </label>
      <div class="grid gap-4 sm:grid-cols-2">
        <label class="block text-sm font-medium text-ink-900">Mortar
          <select v-model="ratio" class="calc-input mt-1.5"><option value="4">1 : 4</option><option value="5">1 : 5</option><option value="6">1 : 6</option></select>
        </label>
        <label class="block text-sm font-medium text-ink-900">Brick wastage (%)<input v-model="waste" inputmode="decimal" class="calc-input mt-1.5" /></label>
      </div>
    </form>

    <div class="card" aria-live="polite">
      <h2 class="text-lg font-semibold">Materials for {{ fmt(r.volume) }} m³ of brickwork</h2>
      <dl class="mt-5 grid gap-3">
        <div class="calc-result"><dt>Bricks</dt><dd class="text-brand-700">{{ r.bricks.toLocaleString('en-IN') }} nos</dd></div>
        <div class="calc-result"><dt>Dry mortar</dt><dd>{{ fmt(r.dryMortar) }} m³</dd></div>
        <div class="calc-result"><dt>Cement</dt><dd>{{ fmt(r.cementBags) }} bags</dd></div>
        <div class="calc-result"><dt>Sand</dt><dd>{{ fmt(r.sandM3) }} m³ ({{ fmt(r.sandCft) }} cft)</dd></div>
      </dl>
      <p class="mt-4 text-sm text-ink-600">{{ r.bricksPerM3 }} bricks per m³ with 10 mm joints. Wet mortar {{ fmt(r.wetMortar) }} m³ × 1.33 for dry volume.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { brickwork, BRICK_SIZES } from '~/utils/indiaCalculators'
const len = ref('10'); const ht = ref('3'); const thk = ref('0.23'); const open = ref('0')
const size = ref('modular'); const ratio = ref('6'); const waste = ref('5')
const num = (v: string) => { const n = Number(String(v).replace(/[,\s]/g, '')); return Number.isFinite(n) && n > 0 ? n : 0 }
const r = computed(() => brickwork({ length: num(len.value), height: num(ht.value), thickness: num(thk.value), openings: num(open.value), size: size.value, mortarRatio: num(ratio.value), wastagePct: num(waste.value) }))
const fmt = (n: number) => n.toLocaleString('en-IN', { maximumFractionDigits: 2 })
</script>
