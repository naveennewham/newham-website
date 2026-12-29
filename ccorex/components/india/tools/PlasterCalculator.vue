<template>
  <div class="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
    <form class="card grid content-start gap-4" @submit.prevent>
      <h2 class="text-lg font-semibold">Area and mix</h2>
      <label class="block text-sm font-medium text-ink-900">Plaster area (m²)<input v-model="area" inputmode="decimal" class="calc-input mt-1.5" /><span class="calc-hint">1 m² = 10.764 sq ft.</span></label>
      <div class="grid gap-4 sm:grid-cols-2">
        <label class="block text-sm font-medium text-ink-900">Thickness
          <select v-model="thk" class="calc-input mt-1.5"><option value="6">6 mm (ceiling)</option><option value="12">12 mm (internal wall)</option><option value="15">15 mm (rough side)</option><option value="20">20 mm (external wall)</option></select>
        </label>
        <label class="block text-sm font-medium text-ink-900">Mortar
          <select v-model="ratio" class="calc-input mt-1.5"><option value="3">1 : 3</option><option value="4">1 : 4</option><option value="5">1 : 5</option><option value="6">1 : 6</option></select>
        </label>
      </div>
      <label class="block text-sm font-medium text-ink-900">Allowance for uneven surface and wastage (%)<input v-model="allow" inputmode="decimal" class="calc-input mt-1.5" /></label>
    </form>

    <div class="card" aria-live="polite">
      <h2 class="text-lg font-semibold">Materials for {{ fmt(num(area)) }} m² at {{ thk }} mm</h2>
      <dl class="mt-5 grid gap-3">
        <div class="calc-result"><dt>Cement</dt><dd class="text-brand-700">{{ fmt(r.cementBags) }} bags ({{ fmt(r.cementKg) }} kg)</dd></div>
        <div class="calc-result"><dt>Sand</dt><dd>{{ fmt(r.sandM3) }} m³ ({{ fmt(r.sandCft) }} cft)</dd></div>
        <div class="calc-result"><dt>Wet / dry mortar</dt><dd>{{ fmt(r.wet) }} / {{ fmt(r.dry) }} m³</dd></div>
      </dl>
      <p class="mt-4 text-sm text-ink-600"><code>area × thickness × (1 + allowance) × 1.27</code> = dry volume, split 1 : {{ ratio }}.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { plasterQty } from '~/utils/indiaCalculators'
const area = ref('100'); const thk = ref('12'); const ratio = ref('6'); const allow = ref('20')
const num = (v: string) => { const n = Number(String(v).replace(/[,\s]/g, '')); return Number.isFinite(n) && n > 0 ? n : 0 }
const r = computed(() => plasterQty({ area: num(area.value), thicknessMm: num(thk.value), ratio: num(ratio.value), allowancePct: num(allow.value) }))
const fmt = (n: number) => n.toLocaleString('en-IN', { maximumFractionDigits: 2 })
</script>
