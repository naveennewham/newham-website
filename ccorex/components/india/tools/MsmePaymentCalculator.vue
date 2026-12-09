<template>
  <div class="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
    <form class="card grid content-start gap-4" @submit.prevent>
      <h2 class="text-lg font-semibold">Supplier bill</h2>
      <label class="block text-sm font-medium text-ink-900">Bill amount (₹)<input v-model="amount" inputmode="decimal" class="calc-input mt-1.5" /></label>
      <div class="grid gap-4 sm:grid-cols-2">
        <label class="block text-sm font-medium text-ink-900">Goods or service accepted on<input v-model="accepted" type="date" class="calc-input mt-1.5" /></label>
        <label class="block text-sm font-medium text-ink-900">Paid (or planned) on<input v-model="paid" type="date" class="calc-input mt-1.5" /></label>
      </div>
      <label class="block text-sm font-medium text-ink-900">Credit period in the written agreement (days)<input v-model="agreed" inputmode="numeric" class="calc-input mt-1.5" /><span class="calc-hint">Leave 0 if there is no written agreement (15 days applies). More than 45 days is capped at 45.</span></label>
      <label class="block text-sm font-medium text-ink-900">RBI bank rate (%)<input v-model="bank" inputmode="decimal" class="calc-input mt-1.5" /><span class="calc-hint">Bank rate is normally repo + 0.25%. Repo has been 6.00% since 4 December 2026; check the current rate on rbi.org.in.</span></label>
    </form>

    <div class="card" aria-live="polite">
      <h2 class="text-lg font-semibold">Due date, interest and tax</h2>
      <template v-if="r.valid">
        <dl class="mt-5 grid gap-3">
          <div class="calc-result"><dt>Credit allowed</dt><dd>{{ r.allowedDays }} days</dd></div>
          <div class="calc-result"><dt>Pay by</dt><dd>{{ fmt(r.due) }}</dd></div>
          <div class="calc-result"><dt>Days late</dt><dd :class="r.daysLate ? 'text-rose-600' : 'text-brand-700'">{{ r.daysLate || 'On time' }}</dd></div>
          <div class="calc-result"><dt>Interest owed to the supplier ({{ r.interestRatePct }}% a year, monthly rests)</dt><dd :class="r.interest ? 'text-rose-600' : ''">{{ inr(r.interest) }}</dd></div>
        </dl>
        <div class="mt-4 space-y-3 text-sm">
          <p v-if="r.deductionMoves" class="calc-info"><i class="fa-solid fa-triangle-exclamation mt-1" aria-hidden="true"></i><span>Paid late and after the year end: the expense is not deductible in {{ r.bookedFy }}, only in {{ r.paidFy }} when it is paid (section 37(2)(g) of the Income-tax Act, 2025; section 43B(h) before).</span></p>
          <p v-if="r.interest" class="calc-info"><i class="fa-solid fa-circle-info mt-1" aria-hidden="true"></i><span>Interest under the MSMED Act is not deductible for income tax.</span></p>
          <p v-if="!r.daysLate" class="calc-info"><i class="fa-solid fa-circle-check mt-1" aria-hidden="true"></i><span>Paid within the allowed period: no interest and no tax disallowance.</span></p>
        </div>
      </template>
      <p v-else class="mt-5 text-sm text-ink-500">Enter an acceptance date and a payment date after it.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { msmePayment } from '~/utils/indiaCalculators'
const amount = ref('500000'); const accepted = ref('2027-01-10'); const paid = ref('2027-05-25'); const agreed = ref('60'); const bank = ref('6.25')
const num = (v: string) => { const n = Number(String(v).replace(/[,\s₹]/g, '')); return Number.isFinite(n) && n > 0 ? n : 0 }
const r = computed(() => msmePayment({ amount: num(amount.value), accepted: accepted.value, paid: paid.value, agreedDays: num(agreed.value), bankRatePct: num(bank.value) }))
const inr = (n: number) => `₹${n.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`
const fmt = (s: string) => new Date(`${s}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
</script>
