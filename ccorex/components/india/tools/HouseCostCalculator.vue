<template>
  <div class="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
    <form class="card grid content-start gap-4" @submit.prevent>
      <h2 class="text-lg font-semibold">Your house</h2>
      <div class="grid gap-4 sm:grid-cols-2">
        <label class="block text-sm font-medium text-ink-900">Built-up area per floor (sq ft)<input v-model="area" inputmode="decimal" class="calc-input mt-1.5" /></label>
        <label class="block text-sm font-medium text-ink-900">Floors<select v-model="floors" class="calc-input mt-1.5"><option v-for="f in 5" :key="f" :value="String(f)">{{ f === 1 ? 'Ground only' : `G + ${f - 1}` }}</option></select></label>
      </div>
      <label class="block text-sm font-medium text-ink-900">Construction rate (₹ per sq ft)<input v-model="rate" inputmode="decimal" placeholder="Rate from your builder or local market" class="calc-input mt-1.5" /><span class="calc-hint">Rates vary widely by city, specification and finishes. Use a quote from your builder or contractor.</span></label>
      <label class="block text-sm font-medium text-ink-900">Extras: design, approvals, contingency (%)<input v-model="extras" inputmode="decimal" class="calc-input mt-1.5" /></label>
      <details class="text-sm">
        <summary class="cursor-pointer font-semibold text-ink-900">Price the main materials (optional)</summary>
        <div class="mt-3 grid gap-3 sm:grid-cols-2">
          <label class="block text-ink-800">Cement (₹ per bag)<input v-model="rc" inputmode="decimal" class="calc-input mt-1" /></label>
          <label class="block text-ink-800">Steel (₹ per kg)<input v-model="rs" inputmode="decimal" class="calc-input mt-1" /></label>
          <label class="block text-ink-800">Sand (₹ per cft)<input v-model="rsa" inputmode="decimal" class="calc-input mt-1" /></label>
          <label class="block text-ink-800">Aggregate (₹ per cft)<input v-model="ra" inputmode="decimal" class="calc-input mt-1" /></label>
          <label class="block text-ink-800">Bricks (₹ each)<input v-model="rb" inputmode="decimal" class="calc-input mt-1" /></label>
        </div>
      </details>
    </form>

    <div class="card" aria-live="polite">
      <h2 class="text-lg font-semibold">Estimate for {{ r.area.toLocaleString('en-IN') }} sq ft</h2>
      <dl class="mt-5 grid gap-3">
        <template v-if="num(rate)">
          <div class="calc-result"><dt>Total construction cost</dt><dd class="text-brand-700">{{ inr(r.total) }}</dd></div>
          <div class="calc-result"><dt>Building cost / extras</dt><dd>{{ inr(r.base) }} / {{ inr(r.extras) }}</dd></div>
        </template>
        <p v-else class="calc-info text-sm"><i class="fa-solid fa-circle-info mt-1" aria-hidden="true"></i><span>Enter a rate per sq ft to see the total cost. The material quantities below need only the area.</span></p>
      </dl>
      <table class="mt-5 w-full text-left text-sm">
        <caption class="mb-2 text-left text-xs font-semibold uppercase tracking-wider text-ink-500">Main materials (thumb rule)</caption>
        <thead class="text-xs text-ink-500"><tr><th class="py-1">Material</th><th class="py-1 text-right">Quantity</th><th class="py-1 text-right">Cost</th></tr></thead>
        <tbody class="divide-y divide-ink-100">
          <tr v-for="l in r.lines" :key="l.key"><td class="py-1.5">{{ l.name }}</td><td class="py-1.5 text-right tabular-nums">{{ l.qty.toLocaleString('en-IN') }} {{ l.unit }}</td><td class="py-1.5 text-right tabular-nums">{{ l.rate ? inr(l.amount) : '–' }}</td></tr>
          <tr v-if="r.materials" class="font-semibold"><td class="py-1.5">Main materials</td><td></td><td class="py-1.5 text-right tabular-nums">{{ inr(r.materials) }}</td></tr>
        </tbody>
      </table>
      <p class="mt-4 text-sm text-ink-600">Per sq ft of built-up area: 0.4 bags cement, 4 kg steel, 1.816 cft sand, 1.35 cft aggregate, 8 bricks.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { houseCost } from '~/utils/indiaCalculators'
const area = ref('1000'); const floors = ref('2'); const rate = ref(''); const extras = ref('5')
const rc = ref(''); const rs = ref(''); const rsa = ref(''); const ra = ref(''); const rb = ref('')
const num = (v: string) => { const x = Number(String(v).replace(/[,\s₹]/g, '')); return Number.isFinite(x) && x > 0 ? x : 0 }
const r = computed(() => houseCost({ areaPerFloor: num(area.value), floors: num(floors.value), ratePerSqft: num(rate.value), extrasPct: num(extras.value), rates: { cement: num(rc.value), steel: num(rs.value), sand: num(rsa.value), aggregate: num(ra.value), brick: num(rb.value) } }))
const inr = (x: number) => `₹${Math.round(x).toLocaleString('en-IN')}`
</script>
