<template>
  <section class="relative isolate overflow-hidden bg-[#03191f] text-white">
    <FxAurora palette="ai" />
    <div class="bg-grid pointer-events-none absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_70%)]" aria-hidden="true"></div>

    <div class="container-site relative pb-16 pt-12 lg:pb-24 lg:pt-16">
      <div class="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-14">
        <div class="hero-in">
          <span class="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 py-1 pl-1 pr-3 text-xs font-medium text-ink-100">
            <span class="flex h-5 items-center rounded-full bg-ai-gradient px-2 text-[10px] font-bold uppercase tracking-wider">India</span>
            <span class="relative flex h-2 w-2"><span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-60 motion-reduce:animate-none"></span><span class="relative inline-flex h-2 w-2 rounded-full bg-cyan-400"></span></span>
            Built in Chennai for Indian contractors
          </span>
          <h1 class="mt-6 font-display text-[2.4rem] font-extrabold leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-[4rem]">
            Every rupee on site, checked against
            <FxRotatingWord :words="['the budget.', 'the order.', 'the RA bill.', 'the payroll.']" word-class="text-ai-gradient" />
          </h1>
        </div>
        <div class="hero-in [animation-delay:.12s] lg:pb-2">
          <p class="lead-dark">DeepPMS controls budgets, orders and RA bills from the client BOQ. DeepHR runs site attendance and payroll with PF, ESI, PT and TDS. One sign-in, with DeepAssist AI alongside.</p>
          <div class="mt-7 flex flex-wrap items-center gap-3">
            <NuxtLink to="/in/contact" class="group relative overflow-hidden rounded-xl bg-cyan-500 px-6 py-3.5 text-sm font-semibold text-brand-950 shadow-[0_10px_40px_-10px_rgba(1,172,200,.8)] transition-transform hover:-translate-y-0.5" @click="$emit('cta', 'hero')">
              <span class="relative z-10 flex items-center gap-2">Book a live demo <i class="fa-solid fa-arrow-right text-xs transition-transform group-hover:translate-x-1" aria-hidden="true"></i></span>
              <span class="fx-shine absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/60 to-transparent" aria-hidden="true"></span>
            </NuxtLink>
            <NuxtLink to="/in/tools" class="flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"><i class="fa-solid fa-calculator text-cyan-300" aria-hidden="true"></i>Free calculators</NuxtLink>
          </div>
        </div>
      </div>

      <!-- Product stage -->
      <div class="relative mt-12 lg:mt-16">
        <div class="pointer-events-none absolute inset-x-[14%] -bottom-10 top-16 rounded-full bg-gradient-to-r from-cyan-500/40 via-brand-500/30 to-ai-500/40 blur-3xl" aria-hidden="true"></div>
        <div class="relative mx-auto max-w-[60rem] overflow-hidden rounded-[24px] p-px">
          <div class="beam pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[160%]" aria-hidden="true"></div>
          <div class="relative overflow-hidden rounded-[23px] bg-[#061a20]">
            <div class="flex items-center gap-3 border-b border-white/10 px-3 py-2.5 sm:px-4">
              <span class="hidden gap-1.5 sm:flex" aria-hidden="true"><span class="h-2.5 w-2.5 rounded-full bg-white/20"></span><span class="h-2.5 w-2.5 rounded-full bg-white/20"></span><span class="h-2.5 w-2.5 rounded-full bg-white/20"></span></span>
              <div class="no-scrollbar -my-1 flex min-w-0 flex-1 gap-1 overflow-x-auto py-1" role="tablist" aria-label="Choose an app to preview">
                <button v-for="(t, k) in tabs" :key="t.key" type="button" role="tab" class="relative flex shrink-0 items-center gap-2 overflow-hidden rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors" :class="k === active ? 'bg-white/10 text-white' : 'text-ink-300 hover:bg-white/5 hover:text-white'" :aria-selected="k === active" @click="select(k)">
                  <i :class="[t.icon, k === active ? t.tone : '']" aria-hidden="true"></i>{{ t.name }}
                  <span class="absolute inset-x-0 bottom-0 h-0.5 bg-white/5" aria-hidden="true"><span class="block h-full origin-left bg-gradient-to-r from-cyan-400 to-ai-400" :class="k === active && !paused ? 'bar-run' : ''" :style="{ transform: `scaleX(${k < active ? 1 : 0})` }"></span></span>
                </button>
              </div>
              <button type="button" class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-ink-200 transition-colors hover:bg-white/10 hover:text-white" :aria-label="paused ? 'Play preview' : 'Pause preview'" @click="paused = !paused"><i :class="paused ? 'fa-solid fa-play' : 'fa-solid fa-pause'" class="text-xs" aria-hidden="true"></i></button>
            </div>

            <div class="relative min-h-[26rem] sm:aspect-[16/9] sm:min-h-0">
              <Transition name="pane" mode="out-in">
                <!-- DeepPMS -->
                <div v-if="tabs[active]!.key === 'pms'" key="pms" class="absolute inset-0 grid gap-5 p-5 sm:grid-cols-[1.25fr_1fr] sm:p-8">
                  <div class="flex flex-col rounded-2xl border border-white/10 bg-white/[.03] p-5">
                    <p class="text-sm font-semibold text-white">Project cost · Residential block A</p>
                    <p class="text-xs text-ink-300">Client BOQ → zero cost → ordered → certified → claimed</p>
                    <ul class="mt-5 space-y-3.5">
                      <li v-for="(r, i) in costRows" :key="r.label">
                        <div class="flex items-baseline justify-between text-sm"><span class="text-ink-200">{{ r.label }}</span><span class="font-semibold tabular-nums text-white">₹{{ r.value }} Cr</span></div>
                        <div class="mt-1.5 h-2 rounded-full bg-white/10"><div class="grow h-2 rounded-full" :class="r.tone" :style="{ width: `${r.pct}%`, animationDelay: `${i * 0.12}s` }"></div></div>
                      </li>
                    </ul>
                    <div class="mt-auto grid grid-cols-3 gap-3 border-t border-white/10 pt-4 text-center">
                      <div v-for="k in kpis" :key="k.label"><p class="text-xl font-bold tabular-nums text-white">{{ k.value }}</p><p class="text-[11px] text-ink-300">{{ k.label }}</p></div>
                    </div>
                  </div>
                  <div class="hidden flex-col gap-3 sm:flex">
                    <div class="pop rounded-2xl border border-amber-400/30 bg-amber-400/10 p-4" style="animation-delay:.5s">
                      <p class="text-[11px] font-semibold uppercase tracking-wider text-amber-300"><i class="fa-solid fa-user-shield mr-1" aria-hidden="true"></i>Awaiting MD</p>
                      <p class="mt-1 text-sm font-semibold text-white">PCC 1:4:8 · Vendor B</p>
                      <p class="text-xs text-ink-300">₹4,800 per cum vs zero cost ₹4,600</p>
                    </div>
                    <div class="pop rounded-2xl border border-emerald-400/30 bg-emerald-400/10 p-4" style="animation-delay:.8s">
                      <p class="text-[11px] font-semibold uppercase tracking-wider text-emerald-300"><i class="fa-solid fa-file-invoice mr-1" aria-hidden="true"></i>RA bill 2 certified</p>
                      <p class="mt-1 text-sm font-semibold text-white">Net payable ₹1,67,320</p>
                      <p class="text-xs text-ink-300">40 cum checked against WO · TDS 1% · retention 5%</p>
                    </div>
                    <div class="pop rounded-2xl border border-rose-400/30 bg-rose-400/10 p-4" style="animation-delay:1.1s">
                      <p class="text-[11px] font-semibold uppercase tracking-wider text-rose-300"><i class="fa-solid fa-cubes-stacked mr-1" aria-hidden="true"></i>Cement reconciliation</p>
                      <p class="mt-1 text-sm font-semibold text-white">+4.97% over theoretical</p>
                      <p class="text-xs text-ink-300">38 bags above the 3% limit</p>
                    </div>
                    <div class="pop rounded-2xl border border-violet-400/30 bg-violet-400/10 p-4" style="animation-delay:1.4s">
                      <p class="text-[11px] font-semibold uppercase tracking-wider text-violet-300"><i class="fa-solid fa-vault mr-1" aria-hidden="true"></i>Retention due</p>
                      <p class="mt-1 text-sm font-semibold text-white">₹8.9 lakh releasable in 21 days</p>
                      <p class="text-xs text-ink-300">Defect liability period ends 30 Dec</p>
                    </div>
                  </div>
                </div>
                <!-- DeepHR -->
                <div v-else-if="tabs[active]!.key === 'hr'" key="hr" class="absolute inset-0">
                  <img src="/images/product/deephr-attendance-analytics.webp" alt="DeepHR attendance dashboard with present, absent and late counts by site" width="1440" height="900" class="h-full w-full object-cover object-top" loading="lazy" />
                </div>
                <!-- Payroll -->
                <div v-else-if="tabs[active]!.key === 'pay'" key="pay" class="absolute inset-0">
                  <img src="/images/product/deephr-payroll-run.webp" alt="DeepHR payroll run with statutory deductions per employee" width="1440" height="900" class="h-full w-full object-cover object-top" loading="lazy" />
                </div>
                <!-- DeepAssist -->
                <div v-else key="ai" class="absolute inset-0 flex flex-col justify-center p-5 sm:p-10">
                  <p class="pop ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-brand-600 px-4 py-2.5 text-sm text-white">Which projects have orders above zero cost this month?</p>
                  <div class="pop mt-4 max-w-[92%] rounded-2xl rounded-bl-sm bg-white/5 p-5 text-sm text-ink-100" style="animation-delay:.4s">
                    <p class="flex items-center gap-2 font-semibold text-white"><span class="flex h-6 w-6 items-center justify-center rounded-md bg-ai-gradient"><i class="fa-solid fa-wand-magic-sparkles text-[10px]" aria-hidden="true"></i></span>DeepAssist</p>
                    <p class="mt-3">Three orders went above zero cost in December, all approved by the MD:</p>
                    <ul class="mt-3 space-y-2 text-xs">
                      <li v-for="r in aiRows" :key="r.p" class="grid grid-cols-[1fr_auto] gap-3 border-b border-white/10 pb-2"><span class="text-ink-200">{{ r.p }}</span><span class="font-semibold tabular-nums text-white">{{ r.v }}</span></li>
                    </ul>
                    <div class="mt-4 flex flex-wrap gap-2 text-[11px]">
                      <span class="rounded-full bg-white/10 px-2.5 py-1 text-ink-200"><i class="fa-solid fa-file-excel mr-1 text-emerald-400" aria-hidden="true"></i>Export to Excel</span>
                      <span class="rounded-full bg-white/10 px-2.5 py-1 text-ink-200"><i class="fa-solid fa-language mr-1 text-cyan-300" aria-hidden="true"></i>Ask in Tamil or Hindi</span>
                    </div>
                  </div>
                </div>
              </Transition>
            </div>
          </div>
        </div>
        <div class="relative mx-auto mt-5 flex max-w-[60rem] flex-wrap items-center gap-x-5 gap-y-3 rounded-2xl border border-white/10 bg-white/[.04] px-4 py-3 sm:px-5">
          <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10"><i :class="[tabs[active]!.icon, tabs[active]!.tone]" aria-hidden="true"></i></span>
          <Transition name="pane" mode="out-in"><p :key="active" class="min-w-[12rem] flex-1 text-sm text-ink-200"><span class="font-semibold text-white">{{ tabs[active]!.name }}</span> — {{ tabs[active]!.line }}</p></Transition>
          <span class="hidden text-[11px] text-ink-400 md:inline">Sample data</span>
          <NuxtLink :to="tabs[active]!.to" class="flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-cyan-300 transition-colors hover:bg-white/5 hover:text-white">Explore <i class="fa-solid fa-arrow-right text-[10px]" aria-hidden="true"></i></NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
defineEmits<{ cta: [where: string] }>()
const tabs = [
  { key: 'pms', name: 'DeepPMS', icon: 'fa-solid fa-helmet-safety', tone: 'text-amber-300', to: '/in/products/deeppms', line: 'Budget, orders and RA bills from the client BOQ, with MD approval above zero cost.' },
  { key: 'hr', name: 'Attendance', icon: 'fa-solid fa-location-dot', tone: 'text-emerald-300', to: '/in/products/deephr', line: 'Face and GPS attendance from every site, approved before payroll.' },
  { key: 'pay', name: 'Payroll', icon: 'fa-solid fa-indian-rupee-sign', tone: 'text-cyan-300', to: '/in/products/deephr', line: 'PF, ESI, PT, LWF and TDS on every pay run, with ECR and 24Q.' },
  { key: 'ai', name: 'DeepAssist', icon: 'fa-solid fa-wand-magic-sparkles', tone: 'text-violet-300', to: '/in/products/deepassist', line: 'Ask your projects and payroll in plain language.' }
]
const costRows = [
  { label: 'Client BOQ', value: '4.82', pct: 100, tone: 'bg-cyan-400' },
  { label: 'Zero cost (rate analysis)', value: '3.61', pct: 75, tone: 'bg-brand-500' },
  { label: 'Ordered (WO + LO + PO)', value: '2.95', pct: 61, tone: 'bg-brand-400' },
  { label: 'Certified to date', value: '1.74', pct: 36, tone: 'bg-emerald-400' },
  { label: 'Claimed from client', value: '2.10', pct: 44, tone: 'bg-amber-400' }
]
const kpis = [{ value: '25%', label: 'Budgeted margin' }, { value: '14', label: 'Orders issued' }, { value: '2', label: 'Awaiting MD' }]
const aiRows = [{ p: 'Residential block A · PCC 1:4:8', v: '+₹24,000' }, { p: 'Hospital annexe · plastering labour', v: '+₹38,500' }, { p: 'Warehouse · structural steel', v: '+₹1,12,000' }]

const active = ref(0)
const paused = ref(false)
const DURATION = 6000
let timer: ReturnType<typeof setTimeout> | undefined
function schedule() {
  clearTimeout(timer)
  if (paused.value) return
  timer = setTimeout(() => { active.value = (active.value + 1) % tabs.length; schedule() }, DURATION)
}
function select(k: number) { active.value = k; schedule() }
watch(paused, schedule)
onMounted(() => { if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) paused.value = true; schedule() })
onBeforeUnmount(() => clearTimeout(timer))
</script>

<style scoped>
.beam {
  background: conic-gradient(from 0deg, transparent 0 55%, rgba(51, 207, 231, .9) 70%, rgba(155, 138, 251, .9) 80%, transparent 92%);
  transform: translate(-50%, -50%);
  animation: beam 9s linear infinite;
}
@keyframes beam { to { transform: translate(-50%, -50%) rotate(360deg); } }
.hero-in { animation: hero-in .8s cubic-bezier(.2, .8, .2, 1) both; }
@keyframes hero-in { from { opacity: 0; transform: translate3d(0, 18px, 0); } }
.fx-shine { animation: fx-shine 3.5s ease-in-out infinite; }
@keyframes fx-shine { 0%, 60% { transform: translateX(-100%); } 100% { transform: translateX(100%); } }
.bar-run { animation: bar 6s linear forwards; }
@keyframes bar { from { transform: scaleX(0); } to { transform: scaleX(1); } }
.grow { animation: grow 1s cubic-bezier(.2, .8, .2, 1) both; transform-origin: left; }
@keyframes grow { from { transform: scaleX(0); } }
.pop { animation: pop .6s cubic-bezier(.2, .8, .2, 1) both; }
@keyframes pop { from { opacity: 0; transform: translateY(10px); } }
.pane-enter-active, .pane-leave-active { transition: opacity .35s ease; }
.pane-enter-from, .pane-leave-to { opacity: 0; }
@media (prefers-reduced-motion: reduce) { .beam, .hero-in, .fx-shine, .bar-run, .grow, .pop { animation: none; } }
</style>
