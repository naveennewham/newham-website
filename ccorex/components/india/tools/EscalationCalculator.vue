<template>
  <div class="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
    <form class="card grid content-start gap-4" @submit.prevent>
      <h2 class="text-lg font-semibold">Work done in the quarter</h2>
      <label class="block text-sm font-medium text-ink-900">Value of work done (₹)<input v-model="work" inputmode="decimal" class="calc-input mt-1.5" /><span class="calc-hint">Gross value of work done in the period, from the RA bills.</span></label>
      <label class="block text-sm font-medium text-ink-900">Less: items not eligible (₹)<input v-model="excl" inputmode="decimal" class="calc-input mt-1.5" /><span class="calc-hint">Materials issued at fixed rates, items with their own escalation clause, extra items at current rates, and so on.</span></label>
      <label class="block text-sm font-medium text-ink-900">Variable share of the bill (%)<input v-model="variable" inputmode="decimal" class="calc-input mt-1.5" /><span class="calc-hint">85 where the contract keeps 15% for profit and overheads; 100 if it does not.</span></label>
      <h3 class="mt-2 text-sm font-semibold text-ink-900">Components from the contract schedule</h3>
      <div v-for="(c, i) in comps" :key="i" class="grid items-end gap-2 sm:grid-cols-[1.4fr_0.7fr_1fr_1fr]">
        <label class="text-xs font-medium text-ink-600">Component<input v-model="c.name" class="calc-input mt-1" /></label>
        <label class="text-xs font-medium text-ink-600">Share %<input v-model="c.pct" inputmode="decimal" class="calc-input mt-1" /></label>
        <label class="text-xs font-medium text-ink-600">Base index (Lo)<input v-model="c.base" inputmode="decimal" class="calc-input mt-1" /></label>
        <label class="text-xs font-medium text-ink-600">Current index (Li)<input v-model="c.current" inputmode="decimal" class="calc-input mt-1" /></label>
      </div>
      <button type="button" class="btn-secondary w-fit" @click="comps.push({ name: '', pct: '', base: '', current: '' })">Add a component</button>
    </form>

    <div class="card" aria-live="polite">
      <h2 class="text-lg font-semibold">Price variation for the quarter</h2>
      <dl class="mt-5 grid gap-3">
        <div class="calc-result"><dt>Amount escalation applies to (W)</dt><dd>{{ inr(r.w) }}</dd></div>
        <div v-for="c in r.components" :key="c.name" class="calc-result"><dt>{{ c.name || 'Component' }} · {{ c.pct }}% · index {{ c.changePct > 0 ? '+' : '' }}{{ c.changePct }}%</dt><dd :class="c.amount < 0 ? 'text-rose-600' : ''">{{ inr(c.amount) }}</dd></div>
        <div class="calc-result"><dt>{{ r.total >= 0 ? 'Escalation payable' : 'Recovery (prices fell)' }}</dt><dd :class="r.total < 0 ? 'text-rose-600' : 'text-brand-700'">{{ inr(r.total) }}</dd></div>
      </dl>
      <p class="mt-4 text-sm text-ink-600"><code>V = W × X% × (Li − Lo) ÷ Lo</code>, for each component, added together.</p>
      <p v-if="r.pctSum > 100" class="calc-info mt-3 text-sm"><i class="fa-solid fa-triangle-exclamation mt-1" aria-hidden="true"></i><span>The component shares add up to {{ r.pctSum }}%, more than 100%.</span></p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { priceEscalation } from '~/utils/indiaCalculators'
const work = ref('10000000'); const excl = ref('2000000'); const variable = ref('85')
const comps = ref([
  { name: 'Materials (WPI)', pct: '50', base: '150', current: '162' },
  { name: 'Labour (CPI)', pct: '30', base: '400', current: '420' },
  { name: 'Fuel (POL)', pct: '5', base: '140', current: '133' }
])
const num = (v: string) => { const n = Number(String(v).replace(/[,\s₹]/g, '')); return Number.isFinite(n) ? n : 0 }
const r = computed(() => priceEscalation({ workDone: num(work.value), exclusions: num(excl.value), variablePct: num(variable.value),
  components: comps.value.map((c) => ({ name: c.name, pct: num(c.pct), base: num(c.base), current: num(c.current) })) }))
const inr = (n: number) => `${n < 0 ? '−' : ''}₹${Math.abs(n).toLocaleString('en-IN', { maximumFractionDigits: 2 })}`
</script>
