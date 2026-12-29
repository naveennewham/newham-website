<template>
  <div class="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
    <form class="card grid content-start gap-4" @submit.prevent>
      <h2 class="text-lg font-semibold">Your CTC</h2>
      <label class="block text-sm font-medium text-ink-900">Annual CTC (₹)<input v-model="ctc" inputmode="decimal" class="calc-input mt-1.5" /><span class="calc-hint">Cost to company for the year, from your offer letter.</span></label>
      <div class="grid gap-4 sm:grid-cols-2">
        <label class="block text-sm font-medium text-ink-900">Basic + DA (% of CTC)<input v-model="basic" inputmode="decimal" class="calc-input mt-1.5" /></label>
        <label class="block text-sm font-medium text-ink-900">State of work<select v-model="state" class="calc-input mt-1.5"><option v-for="s in states" :key="s.code" :value="s.code">{{ s.name }}</option></select></label>
      </div>
      <label class="block text-sm font-medium text-ink-900">PF
        <select v-model="pf" class="calc-input mt-1.5"><option value="ceiling">12% on Basic up to ₹25,000 a month</option><option value="full">12% on full Basic</option><option value="none">No PF</option></select>
      </label>
      <label class="flex items-start gap-2.5 text-sm text-ink-800"><input v-model="pfInCtc" type="checkbox" class="mt-1" />Employer PF is part of my CTC</label>
      <label class="flex items-start gap-2.5 text-sm text-ink-800"><input v-model="gratInCtc" type="checkbox" class="mt-1" />Gratuity is part of my CTC</label>
      <label v-if="state === 'MH'" class="flex items-start gap-2.5 text-sm text-ink-800"><input v-model="female" type="checkbox" class="mt-1" />Woman employee (Maharashtra PT)</label>
    </form>

    <div class="card" aria-live="polite">
      <h2 class="text-lg font-semibold">In-hand salary</h2>
      <dl class="mt-5 grid gap-3">
        <div class="calc-result"><dt>In-hand per month</dt><dd class="text-brand-700">{{ inr(r.inHandM) }}</dd></div>
        <div class="calc-result"><dt>Gross salary per month</dt><dd>{{ inr(r.grossM) }}</dd></div>
      </dl>
      <table class="mt-5 w-full text-left text-sm">
        <thead class="text-xs text-ink-500"><tr><th class="py-1">Per year</th><th class="py-1 text-right">₹</th></tr></thead>
        <tbody class="divide-y divide-ink-100">
          <tr><td class="py-1.5">CTC</td><td class="py-1.5 text-right tabular-nums">{{ n(num(ctc)) }}</td></tr>
          <tr v-if="r.employerPf"><td class="py-1.5">− Employer PF</td><td class="py-1.5 text-right tabular-nums">{{ n(r.employerPf) }}</td></tr>
          <tr v-if="r.gratuity"><td class="py-1.5">− Gratuity provision</td><td class="py-1.5 text-right tabular-nums">{{ n(r.gratuity) }}</td></tr>
          <tr v-if="r.esiEmployerA"><td class="py-1.5">− Employer ESI</td><td class="py-1.5 text-right tabular-nums">{{ n(r.esiEmployerA) }}</td></tr>
          <tr class="font-semibold"><td class="py-1.5">Gross salary</td><td class="py-1.5 text-right tabular-nums">{{ n(r.grossA) }}</td></tr>
          <tr><td class="py-1.5">− Employee PF</td><td class="py-1.5 text-right tabular-nums">{{ n(r.employeePfA) }}</td></tr>
          <tr v-if="r.esiEmployeeA"><td class="py-1.5">− Employee ESI</td><td class="py-1.5 text-right tabular-nums">{{ n(r.esiEmployeeA) }}</td></tr>
          <tr><td class="py-1.5">− Professional tax</td><td class="py-1.5 text-right tabular-nums">{{ n(r.pt) }}</td></tr>
          <tr><td class="py-1.5">− Income tax (new regime, incl. cess)</td><td class="py-1.5 text-right tabular-nums">{{ n(r.tax.total) }}</td></tr>
          <tr class="font-semibold text-brand-700"><td class="py-1.5">In-hand</td><td class="py-1.5 text-right tabular-nums">{{ n(r.inHandA) }}</td></tr>
        </tbody>
      </table>
      <p class="mt-4 text-sm text-ink-600">Taxable income {{ inr(r.tax.taxable) }} after the ₹75,000 standard deduction<template v-if="r.tax.rebate">; rebate under section 87A {{ inr(r.tax.rebate) }}</template><template v-if="r.tax.surcharge">; surcharge {{ inr(r.tax.surcharge) }}</template>.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ctcToInHand, PT_STATES, NO_PT_STATES } from '~/utils/indiaCalculators'
const ctc = ref('1200000'); const basic = ref('50'); const state = ref('KA'); const pf = ref<'ceiling' | 'full' | 'none'>('ceiling')
const pfInCtc = ref(true); const gratInCtc = ref(true); const female = ref(false)
const states = [...Object.entries(PT_STATES).map(([code, s]) => ({ code, name: s.name })), ...Object.entries(NO_PT_STATES).map(([code, name]) => ({ code, name: `${name} (no PT)` }))].sort((a, b) => a.name.localeCompare(b.name))
const num = (v: string) => { const x = Number(String(v).replace(/[,\s₹]/g, '')); return Number.isFinite(x) && x > 0 ? x : 0 }
const r = computed(() => ctcToInHand({ ctc: num(ctc.value), basicPct: num(basic.value), pf: pf.value, employerPfInCtc: pfInCtc.value, gratuityInCtc: gratInCtc.value, state: state.value, female: female.value }))
const n = (x: number) => Math.round(x).toLocaleString('en-IN')
const inr = (x: number) => `₹${Math.round(x).toLocaleString('en-IN')}`
</script>
