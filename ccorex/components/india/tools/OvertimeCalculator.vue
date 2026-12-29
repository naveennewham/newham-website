<template>
  <div class="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
    <form class="card grid content-start gap-4" @submit.prevent>
      <h2 class="text-lg font-semibold">Wages and overtime hours</h2>
      <label class="block text-sm font-medium text-ink-900">Basic + DA, monthly (₹)<input v-model="wages" inputmode="decimal" class="calc-input mt-1.5" /><span class="calc-hint">The ordinary rate of wages: basic pay plus dearness allowance. HRA, bonus and overtime itself are left out.</span></label>
      <label class="block text-sm font-medium text-ink-900">Overtime hours this month<input v-model="hours" inputmode="decimal" class="calc-input mt-1.5" /></label>
      <div class="grid gap-4 sm:grid-cols-3">
        <label class="block text-sm font-medium text-ink-900">Days basis<select v-model="days" class="calc-input mt-1.5"><option value="26">26 days</option><option value="30">30 days</option></select></label>
        <label class="block text-sm font-medium text-ink-900">Hours a day<select v-model="hpd" class="calc-input mt-1.5"><option value="8">8</option><option value="9">9</option></select></label>
        <label class="block text-sm font-medium text-ink-900">OT rate<select v-model="mult" class="calc-input mt-1.5"><option value="2">2× (statutory)</option><option value="1.5">1.5×</option></select></label>
      </div>
    </form>

    <div class="card" aria-live="polite">
      <h2 class="text-lg font-semibold">Overtime pay</h2>
      <dl class="mt-5 grid gap-3">
        <div class="calc-result"><dt>Daily ordinary rate</dt><dd>{{ inr(r.daily) }}</dd></div>
        <div class="calc-result"><dt>Hourly ordinary rate</dt><dd>{{ inr(r.hourly) }}</dd></div>
        <div class="calc-result"><dt>Overtime rate per hour</dt><dd>{{ inr(r.otRate) }}</dd></div>
        <div class="calc-result"><dt>Overtime pay</dt><dd class="text-brand-700">{{ inr(r.otPay) }}</dd></div>
      </dl>
      <p class="mt-4 text-sm text-ink-600"><code>{{ inr(num(wages)) }} ÷ {{ days }} ÷ {{ hpd }} × {{ mult }} × {{ num(hours) }} h</code></p>
      <p v-if="mult === '1.5'" class="calc-info mt-4 text-sm"><i class="fa-solid fa-circle-info mt-1" aria-hidden="true"></i><span>The labour laws set overtime at twice the ordinary rate; 1.5× is shown only for comparison.</span></p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { overtimePay } from '~/utils/indiaCalculators'
const wages = ref('26000'); const hours = ref('12'); const days = ref('26'); const hpd = ref('8'); const mult = ref('2')
const num = (v: string) => { const n = Number(String(v).replace(/[,\s₹]/g, '')); return Number.isFinite(n) && n > 0 ? n : 0 }
const r = computed(() => overtimePay({ monthlyWages: num(wages.value), otHours: num(hours.value), daysBasis: num(days.value), hoursPerDay: num(hpd.value), multiplier: num(mult.value) }))
const inr = (n: number) => `₹${n.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`
</script>
