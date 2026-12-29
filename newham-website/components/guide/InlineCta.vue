<template>
  <aside class="my-10 max-w-[72ch] overflow-hidden rounded-2xl border border-brand-200 bg-gradient-to-br from-brand-50 to-white p-6 shadow-card" aria-label="Talk to an engineer">
    <p class="eyebrow flex items-center gap-2"><i class="fa-solid fa-helmet-safety text-brand-600" aria-hidden="true"></i>Newham engineering</p>
    <p class="mt-2 text-lg font-bold text-ink-900">{{ copy.title }}</p>
    <p class="mt-1 text-sm text-ink-600">{{ copy.text }}</p>
    <div class="mt-4 flex flex-wrap items-center gap-3">
      <button v-if="copy.service" type="button" class="btn-primary" @click="book">Get a quote</button>
      <NuxtLink :to="'/appointment'" :class="copy.service ? 'btn-secondary' : 'btn-primary'" @click="track('call')">Book a 30-minute call</NuxtLink>
      <NuxtLink v-if="related" :to="related.to" class="text-sm font-semibold text-brand-700 hover:text-brand-900" @click="track('service')">{{ related.label }} <i class="fa-solid fa-arrow-right ml-1 text-xs" aria-hidden="true"></i></NuxtLink>
    </div>
  </aside>
</template>

<script setup lang="ts">
// Call to action placed inside a guide, so mobile readers meet it before the end of the article.
// Readers of a guide are researching the work a service page sells, so the copy names that work
// and the main button opens Quick book for it (a short form) rather than asking for a call.
const props = defineProps<{ guide: string; related?: { to: string; label: string } }>()
const { $track } = useNuxtApp()
const quickBook = useQuickBook()
const track = (target: string) => $track.event('cta_click', { location: 'guide_inline', guide: props.guide, target })

type Copy = { title: string; text: string; service?: string }
const FIRE = 'Send us the drawings and the systems in scope. We will come back with the scope, the codes it is designed to and a quote.'
const BY_SERVICE: Record<string, Copy> = {
  '/fssd-submission-services': { title: 'Need the fire protection plans for your SCDF submission?', text: 'We prepare the drawings, calculations and replies to SCDF comments for your QP to submit. Send us the drawings and your submission date for a quote.', service: 'SCDF / FSSD submission drawings' },
  '/fire-protection-design': { title: 'Need this designed for a live project?', text: `Sprinkler, fire alarm, riser and hose reel design to Singapore codes. ${FIRE}`, service: 'Fire protection design' },
  '/sprinkler-hydraulic-calculation-services': { title: 'Need the hydraulic calculations done?', text: 'Remote-area calculations and a submission-ready report for your layout. Tell us the building, hazard class and water supply data for a quote.', service: 'Sprinkler hydraulic calculations' },
  '/boq-estimation-services': { title: 'Tender closing soon?', text: 'Take-offs, priced BOQs and tender support from M&E estimators. Send the tender drawings and closing date for a quote.', service: 'BOQ & estimation' },
  '/shop-drawing-services': { title: 'Need shop drawings or as-builts?', text: 'Coordinated MEP shop drawings, BIM and as-built packages in your templates. Send the drawings and programme for a quote.', service: 'Shop drawings & BIM' },
  '/talent-outsourcing': { title: 'Need an engineer or estimator every month?', text: 'A dedicated Newham engineer working on your projects, in your templates. Tell us the role and the workload.', service: 'Engineering talent outsourcing' },
}
const DEFAULT: Copy = { title: 'Working on this for a live project?', text: 'Tell us about the project in a 30-minute call. We’ll come back with how we would help, the scope and a quote.' }
const copy = computed<Copy>(() => (props.related && BY_SERVICE[props.related.to]) || DEFAULT)

function book() {
  track('quick_book')
  quickBook.show(copy.value.service)
}
</script>
