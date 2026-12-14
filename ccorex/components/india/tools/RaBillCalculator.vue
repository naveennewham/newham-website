<template>
  <div class="grid gap-6">
    <form class="card" @submit.prevent>
      <div class="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 class="text-lg font-semibold">BOQ items on this bill</h2>
          <p class="mt-1 text-sm text-ink-600">One row per item: the ordered quantity and rate from the work order, the quantity already billed, and the quantity measured for this bill.</p>
        </div>
        <a href="/downloads/ra-bill-format-india.xlsx" download class="btn-secondary shrink-0" @click="track('download')"><i class="fa-solid fa-file-excel text-emerald-600" aria-hidden="true"></i>RA bill format (Excel)</a>
      </div>
      <div class="relative mt-5 overflow-x-auto">
        <table class="w-full min-w-[920px] text-sm">
          <caption class="sr-only">RA bill items</caption>
          <thead class="text-left text-xs uppercase tracking-wider text-ink-500">
            <tr>
              <th scope="col" class="pb-2 pr-2 font-semibold">Item</th><th scope="col" class="w-20 pb-2 pr-2 font-semibold">Unit</th>
              <th scope="col" class="w-28 pb-2 pr-2 font-semibold">Order qty</th><th scope="col" class="w-28 pb-2 pr-2 font-semibold">Rate (₹)</th>
              <th scope="col" class="w-28 pb-2 pr-2 font-semibold">Previous qty</th><th scope="col" class="w-28 pb-2 pr-2 font-semibold">This bill qty</th>
              <th scope="col" class="w-32 pb-2 text-right font-semibold">This bill (₹)</th><th scope="col" class="w-8 pb-2"><span class="sr-only">Remove</span></th>
            </tr>
          </thead>
          <tbody class="divide-y divide-ink-100">
            <tr v-for="(row, i) in rows" :key="row.id" class="align-top">
              <td class="py-2 pr-2"><input v-model="row.description" :aria-label="`Item ${i + 1} description`" class="calc-input" placeholder="e.g. PCC 1:4:8" /></td>
              <td class="py-2 pr-2"><input v-model="row.unit" :aria-label="`Item ${i + 1} unit`" class="calc-input" placeholder="cum" /></td>
              <td class="py-2 pr-2"><input v-model="row.orderQty" :aria-label="`Item ${i + 1} order quantity`" inputmode="decimal" class="calc-input" /></td>
              <td class="py-2 pr-2"><input v-model="row.rate" :aria-label="`Item ${i + 1} rate`" inputmode="decimal" class="calc-input" /></td>
              <td class="py-2 pr-2"><input v-model="row.previousQty" :aria-label="`Item ${i + 1} previous quantity`" inputmode="decimal" class="calc-input" /></td>
              <td class="py-2 pr-2"><input v-model="row.thisQty" :aria-label="`Item ${i + 1} this bill quantity`" inputmode="decimal" class="calc-input" /></td>
              <td class="py-2 text-right">
                <span class="block pt-2.5 font-semibold tabular-nums text-ink-900">{{ inr(res.lines[i]!.thisValue) }}</span>
                <span v-if="res.lines[i]!.overOrder" class="block text-xs font-semibold text-rose-600">{{ res.lines[i]!.cumulativeQty }} billed, over the order by {{ -res.lines[i]!.balanceQty }}</span>
                <span v-else-if="num(row.orderQty)" class="block text-xs text-ink-500">balance {{ res.lines[i]!.balanceQty }} {{ row.unit }}</span>
              </td>
              <td class="py-2 pl-2 text-right"><button v-if="rows.length > 1" type="button" class="pt-2.5 text-ink-400 hover:text-ink-700" :aria-label="`Remove item ${i + 1}`" @click="rows.splice(i, 1)"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button></td>
            </tr>
          </tbody>
        </table>
      </div>
      <button v-if="rows.length < 40" type="button" class="btn-secondary mt-4" @click="addRow">Add an item</button>

      <h2 class="mt-8 text-lg font-semibold">Tax and deductions</h2>
      <div class="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <label class="block text-sm font-medium text-ink-900">GST rate (%)<input v-model="s.gstRate" inputmode="decimal" class="calc-input mt-1.5" /><span class="calc-hint">18% for most works contracts. Check the rate for your contract.</span></label>
        <label class="block text-sm font-medium text-ink-900">Income-tax TDS (%)
          <select v-model="s.tdsRate" class="calc-input mt-1.5"><option value="1">1%: individual or HUF contractor</option><option value="2">2%: firm or company</option><option value="0">None</option></select>
          <span class="calc-hint">On the value excluding GST.</span>
        </label>
        <label class="block text-sm font-medium text-ink-900">Retention (%)<input v-model="s.retentionRate" inputmode="decimal" class="calc-input mt-1.5" /><span class="calc-hint">As in your contract, often 5–10%.</span></label>
        <label class="block text-sm font-medium text-ink-900">Mobilisation advance recovery (%)<input v-model="s.advanceRecoveryRate" inputmode="decimal" class="calc-input mt-1.5" /><span class="calc-hint">Share of each bill recovered against an advance.</span></label>
        <label class="block text-sm font-medium text-ink-900">GST TDS (%)
          <select v-model="s.gstTdsRate" class="calc-input mt-1.5"><option value="0">Not applicable</option><option value="2">2%: government or PSU client</option></select>
          <span class="calc-hint">Section 51 of the CGST Act, on the taxable value.</span>
        </label>
        <label class="block text-sm font-medium text-ink-900">Other deductions (₹)<input v-model="s.otherDeductions" inputmode="decimal" class="calc-input mt-1.5" /><span class="calc-hint">Material issued, penalties, hire charges.</span></label>
      </div>
    </form>

    <div class="grid gap-6 lg:grid-cols-2" aria-live="polite">
      <div class="card">
        <h2 class="text-lg font-semibold">Bill value</h2>
        <dl class="mt-5 grid gap-3">
          <div class="calc-result"><dt>Value of work up to this bill</dt><dd>{{ inr(res.cumulativeValue) }}</dd></div>
          <div class="calc-result"><dt>Less: billed up to previous bill</dt><dd>{{ inr(res.previousValue) }}</dd></div>
          <div class="calc-result"><dt>Value of this bill</dt><dd>{{ inr(res.thisValue) }}</dd></div>
          <div class="calc-result"><dt>GST at {{ num(s.gstRate) }}%</dt><dd>{{ inr(res.gst) }}</dd></div>
          <div class="calc-result"><dt>Invoice total</dt><dd>{{ inr(res.invoiceTotal) }}</dd></div>
        </dl>
        <p v-if="res.orderValue" class="mt-4 text-sm text-ink-600">Work done is {{ pct(res.cumulativeValue / res.orderValue) }} of the order value of {{ inr(res.orderValue) }}.</p>
      </div>
      <div class="card">
        <h2 class="text-lg font-semibold">Deductions and net payable</h2>
        <dl class="mt-5 grid gap-3">
          <div class="calc-result"><dt>TDS at {{ s.tdsRate }}%</dt><dd>− {{ inr(res.tds) }}</dd></div>
          <div class="calc-result"><dt>Retention at {{ num(s.retentionRate) }}%</dt><dd>− {{ inr(res.retention) }}</dd></div>
          <div v-if="res.advanceRecovery" class="calc-result"><dt>Advance recovery</dt><dd>− {{ inr(res.advanceRecovery) }}</dd></div>
          <div v-if="res.gstTds" class="calc-result"><dt>GST TDS</dt><dd>− {{ inr(res.gstTds) }}</dd></div>
          <div v-if="res.otherDeductions" class="calc-result"><dt>Other deductions</dt><dd>− {{ inr(res.otherDeductions) }}</dd></div>
          <div class="calc-result"><dt>Net payable</dt><dd class="text-brand-700">{{ inr(res.netPayable) }}</dd></div>
        </dl>
        <p class="mt-4 text-sm text-ink-600">In words: {{ words(Math.round(res.netPayable)) }} only.</p>
        <p v-if="res.linesOverOrder" class="calc-info mt-4"><i class="fa-solid fa-triangle-exclamation mt-1" aria-hidden="true"></i><span>{{ res.linesOverOrder }} {{ res.linesOverOrder === 1 ? 'item is' : 'items are' }} billed beyond the ordered quantity. Check the measurement, or raise a variation before certifying.</span></p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { raBill } from '~/utils/indiaCalculators'

let nextId = 4
const rows = ref([
  { id: 1, description: 'PCC 1:4:8 in foundation', unit: 'cum', orderQty: '120', rate: '4450', previousQty: '60', thisQty: '40' },
  { id: 2, description: 'RCC M25 in columns', unit: 'cum', orderQty: '85', rate: '7200', previousQty: '30', thisQty: '25' },
  { id: 3, description: 'Brickwork 230 mm in CM 1:6', unit: 'cum', orderQty: '210', rate: '5600', previousQty: '0', thisQty: '45' }
])
const s = reactive({ gstRate: '18', tdsRate: '1', retentionRate: '5', advanceRecoveryRate: '0', gstTdsRate: '0', otherDeductions: '0' })
const addRow = () => { rows.value.push({ id: nextId++, description: '', unit: '', orderQty: '', rate: '', previousQty: '0', thisQty: '' }) }
const num = (v: string | number) => { const n = Number(String(v).replace(/[,\s₹]/g, '')); return Number.isFinite(n) && n > 0 ? n : 0 }
const res = computed(() => raBill(
  rows.value.map((r) => ({ description: r.description, unit: r.unit, orderQty: num(r.orderQty), rate: num(r.rate), previousQty: num(r.previousQty), thisQty: num(r.thisQty) })),
  { gstRate: num(s.gstRate), tdsRate: num(s.tdsRate), retentionRate: num(s.retentionRate), advanceRecoveryRate: num(s.advanceRecoveryRate), gstTdsRate: num(s.gstTdsRate), otherDeductions: num(s.otherDeductions) }
))
const inr = (n: number) => `₹${n.toLocaleString('en-IN', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`
const pct = (n: number) => `${(n * 100).toLocaleString('en-IN', { maximumFractionDigits: 1 })}%`

// Rupees in words, Indian system (lakh, crore).
const ones = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen']
const tens = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety']
const two = (n: number) => (n < 20 ? ones[n]! : `${tens[Math.floor(n / 10)]}${n % 10 ? '-' + ones[n % 10] : ''}`)
const three = (n: number) => [n >= 100 ? `${ones[Math.floor(n / 100)]} hundred` : '', n % 100 ? two(n % 100) : ''].filter(Boolean).join(' ')
function words(n: number): string {
  if (n <= 0) return 'Rupees zero'
  const crore = Math.floor(n / 1e7); const lakh = Math.floor((n % 1e7) / 1e5); const thousand = Math.floor((n % 1e5) / 1e3); const rest = n % 1e3
  const parts = [crore ? `${crore >= 100 ? words(crore).replace('Rupees ', '') : two(crore)} crore` : '', lakh ? `${two(lakh)} lakh` : '', thousand ? `${two(thousand)} thousand` : '', rest ? three(rest) : '']
  const s = parts.filter(Boolean).join(' ')
  return `Rupees ${s}`
}

const { $track } = useNuxtApp() as unknown as { $track?: { event?: (n: string, p: Record<string, string>) => void } }
const track = (what: string) => $track?.event?.('file_download', { file: 'ra-bill-format-india.xlsx', location: what })
</script>
