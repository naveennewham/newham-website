<template>
  <div class="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
    <form class="card grid content-start gap-4" @submit.prevent>
      <h2 class="text-lg font-semibold">Wages and leave</h2>
      <label class="block text-sm font-medium text-ink-900">Basic + DA, monthly (₹)<input v-model="basic" inputmode="decimal" class="calc-input mt-1.5" /></label>
      <div class="grid gap-4 sm:grid-cols-2">
        <label class="block text-sm font-medium text-ink-900">Leave days to encash<input v-model="days" inputmode="decimal" class="calc-input mt-1.5" /></label>
        <label class="block text-sm font-medium text-ink-900">Days basis<select v-model="basis" class="calc-input mt-1.5"><option value="30">30 days</option><option value="26">26 days</option></select><span class="calc-hint">Use what your leave policy says.</span></label>
      </div>
      <label class="flex items-start gap-2.5 text-sm text-ink-800"><input v-model="onExit" type="checkbox" class="mt-1" />Paid on retirement or resignation (work out the tax-free part)</label>
      <template v-if="onExit">
        <label class="block text-sm font-medium text-ink-900">Average monthly salary, last 10 months (₹)<input v-model="avg" inputmode="decimal" class="calc-input mt-1.5" /><span class="calc-hint">Basic + DA (and commission at a fixed % of turnover, if any). Leave blank to use the Basic + DA above.</span></label>
        <div class="grid gap-4 sm:grid-cols-2">
          <label class="block text-sm font-medium text-ink-900">Completed years of service<input v-model="years" inputmode="decimal" class="calc-input mt-1.5" /></label>
          <label class="block text-sm font-medium text-ink-900">Leave already taken or encashed in service (days)<input v-model="used" inputmode="decimal" class="calc-input mt-1.5" /></label>
        </div>
      </template>
    </form>

    <div class="card" aria-live="polite">
      <h2 class="text-lg font-semibold">Leave encashment</h2>
      <dl class="mt-5 grid gap-3">
        <div class="calc-result"><dt>Encashment</dt><dd class="text-brand-700">{{ inr(r.amount) }}</dd></div>
        <template v-if="r.limits">
          <div class="calc-result"><dt>Tax-free</dt><dd>{{ inr(r.exempt) }}</dd></div>
          <div class="calc-result"><dt>Taxable</dt><dd>{{ inr(r.taxable) }}</dd></div>
        </template>
      </dl>
      <p class="mt-4 text-sm text-ink-600"><code>{{ inr(num(basic)) }} ÷ {{ basis }} × {{ num(days) }} days</code></p>
      <div v-if="r.limits" class="mt-4 text-sm text-ink-700">
        <p class="font-semibold text-ink-900">Tax-free amount is the least of</p>
        <ul class="mt-2 space-y-1">
          <li>Amount received: {{ inr(r.limits.received) }}</li>
          <li>Statutory limit: {{ inr(r.limits.statutory) }}</li>
          <li>10 months’ average salary: {{ inr(r.limits.tenMonths) }}</li>
          <li>Leave at 30 days a year of service × average salary ÷ 30: {{ inr(r.limits.cashEquivalent) }}</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { leaveEncashment } from '~/utils/indiaCalculators'
const basic = ref('40000'); const days = ref('30'); const basis = ref('30'); const onExit = ref(false)
const avg = ref(''); const years = ref('8'); const used = ref('60')
const num = (v: string) => { const n = Number(String(v).replace(/[,\s₹]/g, '')); return Number.isFinite(n) && n > 0 ? n : 0 }
const r = computed(() => leaveEncashment({ basicDa: num(basic.value), leaveDays: num(days.value), daysBasis: num(basis.value), avgSalary10m: num(avg.value), completedYears: num(years.value), leaveUsedInService: num(used.value), onExit: onExit.value }))
const inr = (n: number) => `₹${n.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`
</script>
