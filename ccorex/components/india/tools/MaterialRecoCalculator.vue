<template>
  <div class="grid gap-6">
    <div class="card">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <h2 class="text-lg font-semibold">Work done and coefficients</h2>
        <div class="flex gap-2 text-sm">
          <button v-for="m in (['cement', 'steel'] as const)" :key="m" type="button" class="rounded-lg px-3 py-1.5 font-semibold ring-1" :class="material === m ? 'bg-brand-600 text-white ring-brand-600' : 'text-ink-700 ring-ink-200'" @click="setMaterial(m)">{{ m === 'cement' ? 'Cement (bags)' : 'Steel (MT)' }}</button>
        </div>
      </div>
      <p class="mt-1 text-sm text-ink-600">One row per item: the quantity measured to date and the {{ unitLabel }} per unit from your contract or schedule of rates.</p>
      <div class="mt-4 grid gap-3">
        <div v-for="(l, i) in lines" :key="i" class="grid items-end gap-2 sm:grid-cols-[2fr_0.7fr_1fr_1fr_auto]">
          <label class="text-xs font-medium text-ink-600">Item<input v-model="l.description" class="calc-input mt-1" /></label>
          <label class="text-xs font-medium text-ink-600">Unit<input v-model="l.unit" class="calc-input mt-1" /></label>
          <label class="text-xs font-medium text-ink-600">Quantity done<input v-model="l.workQty" inputmode="decimal" class="calc-input mt-1" /></label>
          <label class="text-xs font-medium text-ink-600">{{ unitLabel }} per unit<input v-model="l.coefficient" inputmode="decimal" class="calc-input mt-1" /></label>
          <button type="button" class="mb-2 text-ink-400 hover:text-rose-600" aria-label="Remove item" @click="lines.splice(i, 1)"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>
        </div>
      </div>
      <div class="mt-4 flex flex-wrap gap-2">
        <button type="button" class="btn-secondary" @click="lines.push({ description: '', unit: material === 'cement' ? 'cum' : 'MT', workQty: '', coefficient: '' })">Add an item</button>
        <template v-if="material === 'cement'">
          <button v-for="p in presets" :key="p.label" type="button" class="rounded-lg px-3 py-2 text-sm text-ink-700 ring-1 ring-ink-200 hover:ring-brand-300" @click="lines.push({ description: p.label, unit: 'cum', workQty: '', coefficient: String(p.bags) })">+ {{ p.label }} ({{ p.bags }})</button>
        </template>
      </div>
    </div>

    <div class="grid gap-6 lg:grid-cols-2">
      <form class="card grid content-start gap-4" @submit.prevent>
        <h2 class="text-lg font-semibold">Issued and contract terms</h2>
        <div class="grid gap-4 sm:grid-cols-3">
          <label class="block text-sm font-medium text-ink-900">Issued ({{ unitLabel }})<input v-model="issued" inputmode="decimal" class="calc-input mt-1.5" /></label>
          <label class="block text-sm font-medium text-ink-900">Returned<input v-model="returned" inputmode="decimal" class="calc-input mt-1.5" /></label>
          <label class="block text-sm font-medium text-ink-900">Stock at site<input v-model="atSite" inputmode="decimal" class="calc-input mt-1.5" /></label>
        </div>
        <div class="grid gap-4 sm:grid-cols-3">
          <label class="block text-sm font-medium text-ink-900">Permissible variation (±%)<input v-model="variation" inputmode="decimal" class="calc-input mt-1.5" /></label>
          <label class="block text-sm font-medium text-ink-900">Issue rate (₹ per {{ material === 'cement' ? 'bag' : 'MT' }})<input v-model="issueRate" inputmode="decimal" class="calc-input mt-1.5" /></label>
          <label class="block text-sm font-medium text-ink-900">Penal multiple (× issue rate)<input v-model="penal" inputmode="decimal" class="calc-input mt-1.5" /></label>
        </div>
        <p class="calc-hint">Use the variation and penal rate in your contract; they differ between departments and contracts.</p>
      </form>

      <div class="card" aria-live="polite">
        <h2 class="text-lg font-semibold">Reconciliation</h2>
        <dl class="mt-5 grid gap-3">
          <div class="calc-result"><dt>Theoretical consumption</dt><dd>{{ q(r.theoretical) }}</dd></div>
          <div class="calc-result"><dt>Actual consumption</dt><dd>{{ q(r.consumed) }} <span class="text-sm font-normal" :class="r.variancePct > 0 ? 'text-rose-600' : 'text-ink-500'">({{ r.variancePct > 0 ? '+' : '' }}{{ r.variancePct }}%)</span></dd></div>
          <div class="calc-result"><dt>Allowed range</dt><dd>{{ q(r.lower) }} to {{ q(r.upper) }}</dd></div>
          <div class="calc-result"><dt>Likely recovery</dt><dd :class="r.recovery ? 'text-rose-600' : 'text-brand-700'">{{ inr(r.recovery) }}</dd></div>
        </dl>
        <p v-if="r.status === 'excess'" class="calc-info mt-4 text-sm"><i class="fa-solid fa-triangle-exclamation mt-1" aria-hidden="true"></i><span>{{ q(r.excess) }} above the allowed limit, recovered at {{ penal }}× the issue rate: {{ q(r.excess) }} × {{ inr(num(issueRate)) }} × {{ penal }} = {{ inr(r.recovery) }}.</span></p>
        <p v-else-if="r.status === 'short'" class="calc-info mt-4 text-sm"><i class="fa-solid fa-triangle-exclamation mt-1" aria-hidden="true"></i><span>{{ q(r.shortfall) }} below the allowed limit. Less material than the work needs is usually questioned as a quality issue; check the measurements and returns.</span></p>
        <p v-else class="calc-info mt-4 text-sm"><i class="fa-solid fa-circle-check mt-1" aria-hidden="true"></i><span>Within the permissible variation: no recovery for consumption.</span></p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { materialReconciliation, cementBagsPerCum } from '~/utils/indiaCalculators'
type Row = { description: string; unit: string; workQty: string; coefficient: string }
const presets = [
  { label: 'PCC 1:4:8', bags: cementBagsPerCum(13) }, { label: 'PCC 1:3:6', bags: cementBagsPerCum(10) },
  { label: 'PCC 1:2:4', bags: cementBagsPerCum(7) }, { label: 'RCC 1:1.5:3 (M20)', bags: cementBagsPerCum(5.5) }
]
const material = ref<'cement' | 'steel'>('cement')
const unitLabel = computed(() => (material.value === 'cement' ? 'bags' : 'MT'))
const lines = ref<Row[]>([
  { description: 'PCC 1:4:8 in foundation', unit: 'cum', workQty: '100', coefficient: String(presets[0]!.bags) },
  { description: 'RCC M20 in columns and slabs', unit: 'cum', workQty: '200', coefficient: String(presets[3]!.bags) }
])
const issued = ref('2100'); const returned = ref('20'); const atSite = ref('30')
const variation = ref('3'); const issueRate = ref('420'); const penal = ref('2')
function setMaterial(m: 'cement' | 'steel') {
  material.value = m
  if (m === 'steel') {
    lines.value = [{ description: 'Reinforcement as per bar bending schedule', unit: 'MT', workQty: '42.5', coefficient: '1' }]
    issued.value = '45'; returned.value = '0.8'; atSite.value = '1.2'; issueRate.value = '62000'
  } else {
    lines.value = [{ description: 'PCC 1:4:8 in foundation', unit: 'cum', workQty: '100', coefficient: String(presets[0]!.bags) }]
    issued.value = '350'; returned.value = '0'; atSite.value = '0'; issueRate.value = '420'
  }
}
const num = (v: string) => { const n = Number(String(v).replace(/[,\s₹]/g, '')); return Number.isFinite(n) && n > 0 ? n : 0 }
const r = computed(() => materialReconciliation({
  lines: lines.value.map((l) => ({ description: l.description, unit: l.unit, workQty: num(l.workQty), coefficient: num(l.coefficient) })),
  issued: num(issued.value), returned: num(returned.value), atSite: num(atSite.value), variationPct: num(variation.value), issueRate: num(issueRate.value), penalMultiple: num(penal.value)
}))
const q = (n: number) => `${n.toLocaleString('en-IN', { maximumFractionDigits: 2 })} ${unitLabel.value}`
const inr = (n: number) => `₹${n.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`
</script>
