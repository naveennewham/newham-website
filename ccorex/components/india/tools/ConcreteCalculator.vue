<template>
  <div class="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
    <form class="card grid content-start gap-4" @submit.prevent>
      <h2 class="text-lg font-semibold">Concrete volume and mix</h2>
      <div class="flex gap-2 text-sm">
        <button type="button" class="chip" :class="mode === 'dims' ? 'border-brand-400 text-brand-800' : ''" @click="mode = 'dims'">Length × width × depth</button>
        <button type="button" class="chip" :class="mode === 'vol' ? 'border-brand-400 text-brand-800' : ''" @click="mode = 'vol'">I know the volume</button>
      </div>
      <div v-if="mode === 'dims'" class="grid gap-4 sm:grid-cols-3">
        <label class="block text-sm font-medium text-ink-900">Length (m)<input v-model="len" inputmode="decimal" class="calc-input mt-1.5" /></label>
        <label class="block text-sm font-medium text-ink-900">Width (m)<input v-model="wid" inputmode="decimal" class="calc-input mt-1.5" /></label>
        <label class="block text-sm font-medium text-ink-900">Depth (m)<input v-model="dep" inputmode="decimal" class="calc-input mt-1.5" /></label>
      </div>
      <label v-else class="block text-sm font-medium text-ink-900">Concrete volume (m³)<input v-model="vol" inputmode="decimal" class="calc-input mt-1.5" /><span class="calc-hint">1 m³ = 35.31 cft.</span></label>
      <label class="block text-sm font-medium text-ink-900">Grade (nominal mix)
        <select v-model="mix" class="calc-input mt-1.5"><option v-for="(r, k) in NOMINAL_MIXES" :key="k" :value="k">{{ k }} ({{ r.join(' : ') }})</option></select>
      </label>
      <div class="grid gap-4 sm:grid-cols-2">
        <label class="block text-sm font-medium text-ink-900">Wastage (%)<input v-model="waste" inputmode="decimal" class="calc-input mt-1.5" /></label>
        <label class="block text-sm font-medium text-ink-900">Water-cement ratio<input v-model="wc" inputmode="decimal" class="calc-input mt-1.5" /></label>
      </div>
    </form>

    <div class="card" aria-live="polite">
      <h2 class="text-lg font-semibold">Materials for {{ fmt(r.wet) }} m³ of {{ mix }}</h2>
      <dl class="mt-5 grid gap-3">
        <div class="calc-result"><dt>Cement</dt><dd class="text-brand-700">{{ fmt(r.cementBags) }} bags ({{ fmt(r.cementKg) }} kg)</dd></div>
        <div class="calc-result"><dt>Sand</dt><dd>{{ fmt(r.sandM3) }} m³ ({{ fmt(r.sandCft) }} cft)</dd></div>
        <div class="calc-result"><dt>Aggregate (20 mm)</dt><dd>{{ fmt(r.aggregateM3) }} m³ ({{ fmt(r.aggregateCft) }} cft)</dd></div>
        <div class="calc-result"><dt>Water</dt><dd>{{ fmt(r.waterL) }} litres</dd></div>
      </dl>
      <p class="mt-4 text-sm text-ink-600">Mix {{ r.ratio }}. Dry volume <code>{{ fmt(r.wet) }} × 1.54 = {{ fmt(r.dry) }} m³</code>, split by the mix ratio; cement at 1,440 kg/m³ in 50 kg bags.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { concreteQty, NOMINAL_MIXES } from '~/utils/indiaCalculators'
const mode = ref<'dims' | 'vol'>('dims')
const len = ref('10'); const wid = ref('8'); const dep = ref('0.125'); const vol = ref('10')
const mix = ref('M20'); const waste = ref('2'); const wc = ref('0.5')
const num = (v: string) => { const n = Number(String(v).replace(/[,\s]/g, '')); return Number.isFinite(n) && n > 0 ? n : 0 }
const volume = computed(() => (mode.value === 'dims' ? num(len.value) * num(wid.value) * num(dep.value) : num(vol.value)))
const r = computed(() => concreteQty({ volume: volume.value, mix: mix.value, wastagePct: num(waste.value), wcRatio: num(wc.value) }))
const fmt = (n: number) => n.toLocaleString('en-IN', { maximumFractionDigits: 2 })
</script>
