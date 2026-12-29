<template>
  <div class="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
    <form class="card grid content-start gap-4" @submit.prevent>
      <h2 class="text-lg font-semibold">Bars</h2>
      <div v-for="(row, i) in rows" :key="i" class="grid grid-cols-[1fr_1fr_1fr_auto] items-end gap-3">
        <label class="block text-sm font-medium text-ink-900">Dia (mm)<select v-model.number="row.dia" class="calc-input mt-1.5"><option v-for="d in BAR_DIAS" :key="d" :value="d">{{ d }}</option></select></label>
        <label class="block text-sm font-medium text-ink-900">No. of bars<input v-model.number="row.bars" inputmode="decimal" class="calc-input mt-1.5" /></label>
        <label class="block text-sm font-medium text-ink-900">Length each (m)<input v-model.number="row.length" inputmode="decimal" class="calc-input mt-1.5" /></label>
        <button type="button" class="btn-secondary px-3" :aria-label="`Remove row ${i + 1}`" :disabled="rows.length === 1" @click="rows.splice(i, 1)"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>
      </div>
      <button type="button" class="btn-secondary justify-self-start" @click="rows.push({ dia: 10, bars: 1, length: 12 })"><i class="fa-solid fa-plus text-xs" aria-hidden="true"></i> Add a row</button>
    </form>

    <div class="card" aria-live="polite">
      <h2 class="text-lg font-semibold">Steel weight</h2>
      <dl class="mt-5 grid gap-3">
        <div v-for="(l, i) in r.lines" :key="i" class="calc-result"><dt>{{ l.dia }} mm · {{ fmt(l.totalLength) }} m at {{ fmt(l.kgPerM) }} kg/m</dt><dd>{{ fmt(l.kg) }} kg</dd></div>
        <div class="calc-result"><dt>Total</dt><dd class="text-brand-700">{{ fmt(r.kg) }} kg ({{ r.tonnes.toLocaleString('en-IN', { maximumFractionDigits: 3 }) }} t)</dd></div>
      </dl>
      <p class="mt-4 text-sm text-ink-600"><code>kg per metre = D² ÷ 162</code>, D in mm.</p>
      <table class="mt-5 w-full text-left text-sm">
        <caption class="mb-2 text-left text-xs font-semibold uppercase tracking-wider text-ink-500">Weight table</caption>
        <thead class="text-xs text-ink-500"><tr><th class="py-1">Dia</th><th class="py-1">kg per m</th><th class="py-1">kg per 12 m bar</th></tr></thead>
        <tbody class="divide-y divide-ink-100">
          <tr v-for="d in BAR_DIAS" :key="d"><td class="py-1">{{ d }} mm</td><td class="py-1 tabular-nums">{{ steelKgPerM(d).toFixed(3) }}</td><td class="py-1 tabular-nums">{{ (steelKgPerM(d) * 12).toFixed(2) }}</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { BAR_DIAS, steelKgPerM, steelWeight } from '~/utils/indiaCalculators'
const rows = ref([{ dia: 12, bars: 10, length: 12 }, { dia: 8, bars: 40, length: 1.1 }])
const r = computed(() => steelWeight(rows.value.map((x) => ({ dia: Number(x.dia) || 0, bars: Number(x.bars) || 0, length: Number(x.length) || 0 }))))
const fmt = (n: number) => n.toLocaleString('en-IN', { maximumFractionDigits: 2 })
</script>
