<template>
  <div class="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
    <form class="card grid content-start gap-4" @submit.prevent>
      <h2 class="text-lg font-semibold">Employee’s monthly wages</h2>
      <label class="block text-sm font-medium text-ink-900">Basic + DA (₹)<input v-model="basic" inputmode="decimal" class="calc-input mt-1.5" /><span class="calc-hint">PF wages: basic pay plus dearness allowance (and retaining allowance) for the month.</span></label>
      <label class="block text-sm font-medium text-ink-900">Gross wages (₹)<input v-model="gross" inputmode="decimal" class="calc-input mt-1.5" /><span class="calc-hint">For ESI: the wages ESI is worked out on for the month.</span></label>
      <label class="block text-sm font-medium text-ink-900">EPF wage ceiling
        <select v-model="ceiling" class="calc-input mt-1.5"><option :value="25000">₹25,000: wage months from October 2026</option><option :value="15000">₹15,000: wage months up to August 2026</option></select>
        <span class="calc-hint">The ceiling rose to ₹25,000 from 17 September 2026. Check how your PF consultant splits September 2026.</span>
      </label>
      <label class="flex items-start gap-2.5 text-sm text-ink-800"><input v-model="actual" type="checkbox" class="mt-1" />Contribute PF on full Basic + DA above the ceiling</label>
      <label class="flex items-start gap-2.5 text-sm text-ink-800"><input v-model="over58" type="checkbox" class="mt-1" />Employee is 58 or older (no EPS)</label>
      <label class="flex items-start gap-2.5 text-sm text-ink-800"><input v-model="disability" type="checkbox" class="mt-1" />Person with disability (ESI ceiling ₹25,000)</label>
    </form>

    <div class="card" aria-live="polite">
      <h2 class="text-lg font-semibold">Contributions for the month</h2>
      <div class="mt-5 grid gap-6 sm:grid-cols-2">
        <dl class="grid content-start gap-3">
          <p class="text-xs font-semibold uppercase tracking-wider text-ink-500">Deducted from the employee</p>
          <div class="calc-result"><dt>PF (12%)</dt><dd>{{ inr(r.employeePf) }}</dd></div>
          <div class="calc-result"><dt>ESI (0.75%)</dt><dd>{{ r.esiCovered ? inr(r.esiEmployee) : 'Not covered' }}</dd></div>
          <div class="calc-result"><dt>Total deduction</dt><dd>{{ inr(r.employeeTotal) }}</dd></div>
        </dl>
        <dl class="grid content-start gap-3">
          <p class="text-xs font-semibold uppercase tracking-wider text-ink-500">Paid by the employer</p>
          <div class="calc-result"><dt>EPF (3.67% + any excess)</dt><dd>{{ inr(r.employerEpf) }}</dd></div>
          <div class="calc-result"><dt>EPS (8.33%)</dt><dd>{{ inr(r.eps) }}</dd></div>
          <div class="calc-result"><dt>EDLI (0.5%)</dt><dd>{{ inr(r.edli) }}</dd></div>
          <div class="calc-result"><dt>EPF admin charges (0.5%)</dt><dd>{{ inr(r.adminCharges) }}</dd></div>
          <div class="calc-result"><dt>ESI (3.25%)</dt><dd>{{ r.esiCovered ? inr(r.esiEmployer) : 'Not covered' }}</dd></div>
          <div class="calc-result"><dt>Total employer cost</dt><dd>{{ inr(r.employerTotal) }}</dd></div>
        </dl>
      </div>
      <div class="mt-5 space-y-3 text-sm">
        <p class="calc-info"><i class="fa-solid fa-circle-info mt-1" aria-hidden="true"></i><span>PF worked out on {{ inr(r.pfBasis) }}{{ actual ? ' (full wages)' : '' }}; EPS, EDLI and admin charges on {{ inr(r.epsBasis) }}.</span></p>
        <p v-if="r.esiEmployeeExempt" class="calc-info"><i class="fa-solid fa-circle-info mt-1" aria-hidden="true"></i><span>Average daily wage is ₹176 or less, so the employee pays no ESI; the employer still pays 3.25%.</span></p>
        <p v-if="!r.esiCovered && num(gross) > 0" class="calc-info"><i class="fa-solid fa-circle-info mt-1" aria-hidden="true"></i><span>Gross wages are above the ESI ceiling of {{ disability ? '₹25,000' : '₹21,000' }}, so ESI does not apply.</span></p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { pfEsi } from '~/utils/indiaCalculators'
const basic = ref('18000'); const gross = ref('20000'); const ceiling = ref<15000 | 25000>(25000)
const actual = ref(false); const over58 = ref(false); const disability = ref(false)
const num = (v: string) => { const n = Number(String(v).replace(/[,\s₹]/g, '')); return Number.isFinite(n) && n > 0 ? n : 0 }
const r = computed(() => pfEsi({ basicDa: num(basic.value), gross: num(gross.value), ceiling: Number(ceiling.value) as 15000 | 25000, onActualWages: actual.value, age58OrOver: over58.value, disability: disability.value }))
const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`
</script>
