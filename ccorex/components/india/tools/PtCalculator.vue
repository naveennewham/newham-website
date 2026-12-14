<template>
  <div class="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
    <form class="card grid content-start gap-4" @submit.prevent>
      <h2 class="text-lg font-semibold">Employee and state</h2>
      <label class="block text-sm font-medium text-ink-900">State where the employee works
        <select v-model="state" class="calc-input mt-1.5">
          <optgroup label="States with professional tax"><option v-for="(st, code) in PT_STATES" :key="code" :value="code">{{ st.name }}</option></optgroup>
          <optgroup label="No professional tax"><option v-for="(name, code) in NO_PT_STATES" :key="code" :value="code">{{ name }}</option></optgroup>
        </select>
      </label>
      <label class="block text-sm font-medium text-ink-900">Monthly gross salary (₹)<input v-model="gross" inputmode="decimal" class="calc-input mt-1.5" /></label>
      <label v-if="state === 'MH'" class="flex items-start gap-2.5 text-sm text-ink-800"><input v-model="female" type="checkbox" class="mt-1" />Woman employee (Maharashtra exempts up to ₹25,000)</label>
      <p v-if="info?.note" class="calc-hint">{{ info.note }}</p>
    </form>

    <div class="card" aria-live="polite">
      <h2 class="text-lg font-semibold">Professional tax, April to March</h2>
      <div class="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-4">
        <div v-for="m in year.months" :key="m.month" class="rounded-xl border px-3 py-2" :class="m.amount ? 'border-brand-200 bg-brand-50' : 'border-ink-100'">
          <p class="text-xs text-ink-500">{{ monthName(m.month) }}</p>
          <p class="font-semibold tabular-nums text-ink-900">{{ m.amount ? inr(m.amount) : '–' }}</p>
        </div>
      </div>
      <dl class="mt-5 grid gap-3"><div class="calc-result"><dt>Total for the year</dt><dd class="text-brand-700">{{ inr(year.total) }}</dd></div></dl>
      <p class="calc-info mt-4"><i class="fa-solid fa-circle-info mt-1" aria-hidden="true"></i><span>{{ explain }}</span></p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { PT_STATES, NO_PT_STATES, professionalTaxYear } from '~/utils/indiaCalculators'
const state = ref('TN'); const gross = ref('25000'); const female = ref(false)
const num = (v: string) => { const n = Number(String(v).replace(/[,\s₹]/g, '')); return Number.isFinite(n) && n > 0 ? n : 0 }
const info = computed(() => PT_STATES[state.value])
const year = computed(() => professionalTaxYear(state.value, num(gross.value), female.value))
const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`
const monthName = (m: number) => new Date(Date.UTC(2026, m - 1, 1)).toLocaleString('en-IN', { month: 'short', timeZone: 'UTC' })
const explain = computed(() => {
  const st = info.value
  if (!st) return `${NO_PT_STATES[state.value]} does not levy professional tax on salaries.`
  if (st.type === 'half_yearly') return `${st.name} sets slabs on half-yearly income (monthly gross × 6 = ₹${(num(gross.value) * 6).toLocaleString('en-IN')}). The half-year’s tax is deducted in ${(st.months ?? []).map(monthName).join(' and ')}.`
  if (st.type === 'annual') return `${st.name} sets slabs on annual income (₹${(num(gross.value) * 12).toLocaleString('en-IN')}), deducted monthly with a different amount in March.`
  return `${st.name} sets slabs on monthly gross${st.febAmount || st.byGender ? ', with a higher amount in February so the year totals ₹2,500' : ''}.`
})
</script>
