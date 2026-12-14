<template>
  <div class="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
    <form class="card grid content-start gap-4" @submit.prevent>
      <h2 class="text-lg font-semibold">Service and last wages</h2>
      <div class="grid gap-4 sm:grid-cols-2">
        <label class="block text-sm font-medium text-ink-900">Date of joining<input v-model="joined" type="date" class="calc-input mt-1.5" /></label>
        <label class="block text-sm font-medium text-ink-900">Last working day<input v-model="left" type="date" class="calc-input mt-1.5" /></label>
      </div>
      <label class="block text-sm font-medium text-ink-900">Last drawn Basic + DA, monthly (₹)<input v-model="basic" inputmode="decimal" class="calc-input mt-1.5" /></label>
      <label class="block text-sm font-medium text-ink-900">Total monthly pay (₹, optional)<input v-model="total" inputmode="decimal" class="calc-input mt-1.5" /><span class="calc-hint">For the 50% wages rule: if allowances are more than half of total pay, the excess counts as wages.</span></label>
      <label class="flex items-start gap-2.5 text-sm text-ink-800"><input v-model="fixedTerm" type="checkbox" class="mt-1" />Fixed-term employee (eligible after one year)</label>
      <label class="flex items-start gap-2.5 text-sm text-ink-800"><input v-model="death" type="checkbox" class="mt-1" />Exit due to death or disablement (no minimum service)</label>
    </form>

    <div class="card" aria-live="polite">
      <h2 class="text-lg font-semibold">Gratuity payable</h2>
      <template v-if="r.valid">
        <dl class="mt-5 grid gap-3">
          <div class="calc-result"><dt>Service</dt><dd>{{ r.years }} y {{ r.months }} m {{ r.days }} d</dd></div>
          <div class="calc-result"><dt>Years counted</dt><dd>{{ r.countedYears }}</dd></div>
          <div class="calc-result"><dt>Wages for gratuity</dt><dd>{{ inr(r.wages) }}</dd></div>
          <div class="calc-result"><dt>Gratuity</dt><dd class="text-brand-700">{{ r.eligible ? inr(r.amount) : 'Not yet eligible' }}</dd></div>
        </dl>
        <p v-if="r.eligible" class="mt-4 text-sm text-ink-600"><code>{{ inr(r.wages) }} × 15 ÷ 26 × {{ r.countedYears }}</code> = {{ inr(r.raw) }}<span v-if="r.capped">, capped at ₹20,00,000</span>.</p>
        <div class="mt-4 space-y-3 text-sm">
          <p v-if="r.addedBy50Rule" class="calc-info"><i class="fa-solid fa-circle-info mt-1" aria-hidden="true"></i><span>Allowances are more than half of total pay, so {{ inr(r.addedBy50Rule) }} is added to wages.</span></p>
          <p v-if="!r.eligible && r.reason" class="calc-info"><i class="fa-solid fa-circle-info mt-1" aria-hidden="true"></i><span>{{ r.reason }}.</span></p>
          <p v-if="r.months === 6 && r.days === 0" class="calc-info"><i class="fa-solid fa-circle-info mt-1" aria-hidden="true"></i><span>Exactly six months over a year does not count; it must be more than six months.</span></p>
        </div>
      </template>
      <p v-else class="mt-5 text-sm text-ink-500">Enter a joining date and a last working day after it.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { gratuity } from '~/utils/indiaCalculators'
const joined = ref('2016-06-01'); const left = ref('2026-12-31'); const basic = ref('35000'); const total = ref('')
const fixedTerm = ref(false); const death = ref(false)
const num = (v: string) => { const n = Number(String(v).replace(/[,\s₹]/g, '')); return Number.isFinite(n) && n > 0 ? n : 0 }
const r = computed(() => gratuity({ basicDa: num(basic.value), totalRemuneration: num(total.value), joined: joined.value, left: left.value, fixedTerm: fixedTerm.value, deathOrDisablement: death.value }))
const inr = (n: number) => `₹${n.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`
</script>
