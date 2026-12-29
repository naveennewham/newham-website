<template>
  <div>
    <IndiaHomeHero @cta="track" />

    <!-- Customer -->
    <section class="border-b border-ink-100 bg-white">
      <div class="container-site flex flex-col items-center justify-center gap-3 py-6 text-center text-sm text-ink-600 sm:flex-row sm:gap-5">
        <span class="text-xs font-semibold uppercase tracking-wider text-ink-500">Trusted by</span>
        <span class="light-surface inline-flex rounded-lg bg-white px-3 py-1.5 ring-1 ring-ink-100"><img :src="deeppmsCustomer.logo" :alt="`${deeppmsCustomer.name} logo`" width="124" height="40" class="h-9 w-auto" loading="lazy" /></span>
        <span>{{ deeppmsCustomer.name }} runs its projects on DeepPMS.</span>
      </div>
    </section>

    <!-- Capability marquee -->
    <section class="bg-ink-50 py-6"><UiMarquee :items="capabilities" label="CCorex India capabilities" /></section>

    <!-- Problem -->
    <section class="section">
      <div class="container-site grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:items-center">
        <UiSectionHeader eyebrow="The problem today" title="Budgets in one sheet, bills in another, payroll in a third." lead="By the time anyone compares them, the money has been spent and the month’s payroll has been rebuilt by hand." />
        <UiReveal class="grid gap-4 sm:grid-cols-2">
          <UiFeatureCard v-for="p in problems" :key="p.title" :icon="p.icon" :title="p.title" :text="p.text" tone="bg-rose-50 text-rose-600" />
        </UiReveal>
      </div>
    </section>

    <!-- Flow -->
    <section class="section bg-ink-50">
      <div class="container-site">
        <UiSectionHeader center eyebrow="How it fits together" title="From client BOQ to certified RA bill, in one chain" lead="Every order and bill is checked against the budget before it goes out. Anything above it goes to the MD." />
        <UiReveal class="mt-10 rounded-3xl border border-ink-100 bg-white p-5 shadow-card sm:p-8"><UiFlowPipeline :steps="pmsFlow" :interval="2000" /></UiReveal>
      </div>
    </section>

    <!-- DeepPMS -->
    <section class="section">
      <div class="container-site grid items-center gap-12 lg:grid-cols-2">
        <UiReveal>
          <p class="eyebrow flex items-center gap-2"><UiAppIcon app="deeppms" size="xs" />DeepPMS · Construction project management</p>
          <h2 class="h-section mt-3">Nothing is ordered or paid above the budget without the MD</h2>
          <p class="mt-4 text-ink-700">Client BOQ, rate analysis, vendor and labour quotes, work, labour and purchase orders, RA bills and certification, plus site, stock and equipment, in one project.</p>
          <ul class="mt-6 grid gap-2.5 sm:grid-cols-2">
            <li v-for="p in pmsPoints" :key="p" class="flex items-start gap-2.5 text-sm text-ink-800"><i class="fa-solid fa-circle-check mt-0.5 text-brand-600" aria-hidden="true"></i>{{ p }}</li>
          </ul>
          <div class="mt-7 flex flex-wrap gap-3">
            <NuxtLink to="/in/products/deeppms" class="btn-primary">Explore DeepPMS</NuxtLink>
            <NuxtLink to="/in/tools/ra-bill-calculator" class="btn-secondary">Free RA bill calculator</NuxtLink>
          </div>
        </UiReveal>
        <UiReveal :delay="120"><UiChart type="bar" title="Zero cost vs certified, by service" subtitle="One project, ₹ lakh" :data="tradeData" :legend="['Zero cost', 'Certified to date']" sample /></UiReveal>
      </div>
    </section>

    <!-- Money -->
    <section class="section relative overflow-hidden bg-[#03191f] text-white">
      <div class="bg-grid pointer-events-none absolute inset-0 opacity-20" aria-hidden="true"></div>
      <div class="container-site relative">
        <UiSectionHeader dark eyebrow="Recover what you are owed" title="The money contractors usually lose, tracked on every bill" lead="Retention never claimed, escalation never billed, cement recovered at a penal rate, TDS credits that never match. DeepPMS keeps them on the screen." />
        <ul class="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <UiReveal v-for="(m, i) in money" :key="m.title" as="li" :delay="(i % 3) * 80" class="rounded-2xl border border-white/10 bg-white/[.04] p-6 transition-colors hover:border-cyan-400/40">
            <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10"><i :class="m.icon" class="text-cyan-300" aria-hidden="true"></i></span>
            <h3 class="mt-4 font-semibold text-white">{{ m.title }}</h3>
            <p class="mt-1.5 text-sm leading-relaxed text-ink-300">{{ m.text }}</p>
            <NuxtLink v-if="m.tool" :to="`/in/tools/${m.tool}`" class="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 hover:text-white">Free calculator <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i></NuxtLink>
          </UiReveal>
        </ul>
      </div>
    </section>

    <!-- DeepHR -->
    <section class="section">
      <div class="container-site grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        <UiReveal class="order-2 lg:order-1"><UiBrowserFrame src="/images/product/deephr-payroll-run.webp" alt="DeepHR payroll run with PF, ESI, PT and TDS per employee" url="deephr / payroll" :width="1440" :height="900" /></UiReveal>
        <UiReveal :delay="120" class="order-1 lg:order-2">
          <p class="eyebrow flex items-center gap-2"><UiAppIcon app="deephr" size="xs" />DeepHR · HR &amp; Indian payroll</p>
          <h2 class="h-section mt-3">Site attendance on the phone, payroll with every statutory deduction</h2>
          <p class="mt-4 text-ink-700">Face and GPS attendance from every site flows into payroll with PF, ESI, professional tax, LWF and TDS, and the filings come out of the same pay run.</p>
          <ul class="mt-6 grid gap-2.5 sm:grid-cols-2">
            <li v-for="p in hrPoints" :key="p" class="flex items-start gap-2.5 text-sm text-ink-800"><i class="fa-solid fa-circle-check mt-0.5 text-brand-600" aria-hidden="true"></i>{{ p }}</li>
          </ul>
          <div class="mt-7 flex flex-wrap gap-3">
            <NuxtLink to="/in/products/deephr" class="btn-primary">Explore DeepHR</NuxtLink>
            <NuxtLink to="/in/tools/pf-esi-calculator" class="btn-secondary">Free PF &amp; ESI calculator</NuxtLink>
          </div>
        </UiReveal>
      </div>
    </section>

    <!-- AI -->
    <section class="section relative overflow-hidden bg-[#03191f] text-white">
      <FxAurora palette="ai" />
      <div class="container-site relative grid items-center gap-12 lg:grid-cols-2">
        <div>
          <UiSectionHeader dark eyebrow="AI built in" title="Ask DeepAssist instead of searching sheets" lead="Plain-language questions on your projects, bills, attendance and payroll, in English, Tamil or Hindi. Read-only, and it only sees what your role can see." />
          <ul class="mt-8 space-y-3 text-sm text-ink-200">
            <li v-for="q in aiQuestions" :key="q" class="flex items-start gap-3"><i class="fa-regular fa-comment-dots mt-0.5 text-violet-300" aria-hidden="true"></i>“{{ q }}”</li>
          </ul>
          <NuxtLink to="/in/products/deepassist" class="btn-accent mt-8">Meet DeepAssist <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i></NuxtLink>
        </div>
        <UiReveal :delay="120" class="rounded-3xl border border-white/10 bg-[#0b111c]/80 p-6 shadow-frame">
          <p class="flex items-center gap-3 text-sm font-semibold text-white"><span class="flex h-8 w-8 items-center justify-center rounded-lg bg-ai-gradient"><i class="fa-solid fa-wand-magic-sparkles text-sm" aria-hidden="true"></i></span>DeepAssist <span class="ml-auto rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-ink-200">Sample data</span></p>
          <p class="ml-auto mt-5 w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-brand-600 px-4 py-2.5 text-sm text-white">How many people were absent at each site last week?</p>
          <div class="mt-4 rounded-2xl rounded-bl-sm bg-white/5 p-4 text-sm text-ink-100">
            <p>Absences last week (Mon–Sat), from approved attendance:</p>
            <ul class="mt-3 space-y-2">
              <li v-for="r in absences" :key="r.site" class="grid grid-cols-[120px_1fr_28px] items-center gap-3 text-xs">
                <span class="text-ink-300">{{ r.site }}</span>
                <span class="h-2 rounded-full bg-white/10"><span class="block h-2 rounded-full bg-cyan-400" :style="{ width: `${r.n * 8}%` }"></span></span>
                <span class="text-right font-semibold tabular-nums text-white">{{ r.n }}</span>
              </li>
            </ul>
          </div>
        </UiReveal>
      </div>
    </section>

    <!-- Common apps -->
    <section class="section bg-ink-50">
      <div class="container-site">
        <UiSectionHeader center eyebrow="On the same sign-in" title="Everything else your office needs" />
        <div class="mt-10 grid gap-4 md:grid-cols-3">
          <NuxtLink v-for="a in indiaApps.slice(2)" :key="a.slug" :to="a.to" class="card card-hover flex items-start gap-4">
            <UiAppIcon :app="a.slug" size="md" />
            <span><span class="block font-semibold text-ink-900">{{ a.name }}</span><span class="mt-1 block text-sm text-ink-600">{{ a.summary }}</span></span>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Why -->
    <section class="section">
      <div class="container-site">
        <UiSectionHeader center eyebrow="Why CCorex" title="Built for how Indian contractors work" />
        <ul class="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <UiReveal v-for="(r, i) in reasons" :key="r.title" as="li" class="card" :delay="(i % 3) * 80">
            <span class="icon-tile"><i :class="r.icon" aria-hidden="true"></i></span>
            <h3 class="mt-4 font-semibold text-ink-900">{{ r.title }}</h3>
            <p class="mt-1.5 text-sm leading-relaxed text-ink-600">{{ r.text }}</p>
          </UiReveal>
        </ul>
      </div>
    </section>

    <!-- Free tools -->
    <section class="section-tight bg-ink-50">
      <div class="container-site">
        <UiSectionHeader eyebrow="Free tools" title="Free calculators for contractors and payroll teams" />
        <ul class="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <li v-for="t in indiaTools" :key="t.slug">
            <NuxtLink :to="indiaToolPath(t)" class="card flex h-full flex-col gap-2 hover:border-brand-200">
              <span class="flex items-center gap-3"><i :class="t.icon" class="text-brand-600" aria-hidden="true"></i><span class="font-semibold text-ink-900">{{ t.name }}</span></span>
              <span class="text-sm leading-relaxed text-ink-600">{{ t.short }}</span>
            </NuxtLink>
          </li>
        </ul>
        <NuxtLink to="/in/templates" class="card mt-6 flex flex-col gap-3 border-brand-200 hover:border-brand-400 sm:flex-row sm:items-center sm:justify-between">
          <span class="flex items-center gap-3"><i class="fa-solid fa-file-excel text-2xl text-brand-600" aria-hidden="true"></i><span><span class="block font-semibold text-ink-900">Free Excel templates</span><span class="text-sm text-ink-600">Work order, rate analysis, BBS, DPR, RA bill, salary slip, gratuity and contract labour formats.</span></span></span>
          <span class="btn-primary shrink-0">Get the templates</span>
        </NuxtLink>
      </div>
    </section>

    <!-- Guides -->
    <section v-if="guides.length" class="section">
      <div class="container-site">
        <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <UiSectionHeader eyebrow="Guides" title="Practical guides for Indian contractors" />
          <NuxtLink to="/in/resources" class="btn-secondary shrink-0">All guides <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i></NuxtLink>
        </div>
        <ul class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <li v-for="g in guides" :key="g.slug">
            <NuxtLink :to="`/in/resources/${g.slug}`" class="card group flex h-full flex-col transition-colors hover:border-brand-200">
              <p class="text-xs font-semibold uppercase tracking-wider text-brand-700">{{ g.minutes }} min read</p>
              <h3 class="mt-2 text-lg font-bold leading-snug text-ink-900 group-hover:text-brand-700">{{ g.title }}</h3>
              <p class="mt-2 flex-1 text-sm leading-relaxed text-ink-600">{{ g.description }}</p>
            </NuxtLink>
          </li>
        </ul>
      </div>
    </section>

    <!-- FAQ -->
    <section class="section-tight">
      <div class="container-site grid gap-10 py-6 lg:grid-cols-[1fr_1.6fr]">
        <UiSectionHeader eyebrow="FAQ" title="Questions we are asked" />
        <UiFaqList :items="faqs" />
      </div>
    </section>

    <UiCtaBand title="See CCorex on your own project and payroll" lead="Book a 30-minute live demo with our Chennai team. Bring a client BOQ or last month’s salary sheet and we will run it in DeepPMS or DeepHR." primary-to="/in/contact" secondary-label="See DeepPMS" secondary-to="/in/products/deeppms" />
  </div>
</template>

<script setup lang="ts">
import { indiaApps, indiaCompany, hreflangLinks, deeppmsCustomer } from '~/data/india'
import { indiaTools, indiaToolPath } from '~/data/indiaTools'
definePageMeta({ layout: 'india' })
const problems = [
  { icon: 'fa-solid fa-table', title: 'Cost known only at the end', text: 'The BOQ, the budget and the vendor bills live in different sheets, so overruns show up after the money is spent.' },
  { icon: 'fa-solid fa-file-invoice', title: 'Bills paid without a check', text: 'Running bills are certified without comparing quantity and rate against the order.' },
  { icon: 'fa-solid fa-user-clock', title: 'Payroll rebuilt every month', text: 'Site attendance is typed in by hand, then PF, ESI, PT and TDS are worked out in a spreadsheet.' },
  { icon: 'fa-solid fa-sack-dollar', title: 'Money left with the client', text: 'Retention, escalation and TDS credits are tracked in nobody’s sheet, so they are never claimed.' }
]
const pmsPoints = ['Zero-cost budget from rate analysis', 'Vendor and labour quote comparison', 'Work, labour and purchase orders', 'RA bills checked against the order', 'TDS and retention on the certificate', 'DPR, indent, GRN and site stock', 'Equipment register', 'Excel and Tally export']
const capabilities = [
  { icon: 'fa-solid fa-table-list', text: 'Client BOQ' }, { icon: 'fa-solid fa-calculator', text: 'Rate analysis' }, { icon: 'fa-solid fa-scale-balanced', text: 'Quote comparison' },
  { icon: 'fa-solid fa-file-signature', text: 'WO / LO / PO' }, { icon: 'fa-solid fa-user-shield', text: 'MD approval' }, { icon: 'fa-solid fa-file-invoice', text: 'RA bills' },
  { icon: 'fa-solid fa-percent', text: 'TDS & retention' }, { icon: 'fa-solid fa-cubes-stacked', text: 'Cement reconciliation' }, { icon: 'fa-solid fa-arrow-trend-up', text: 'Price escalation' },
  { icon: 'fa-solid fa-clipboard-list', text: 'DPR' }, { icon: 'fa-solid fa-boxes-stacked', text: 'Site stock' }, { icon: 'fa-solid fa-truck-monster', text: 'Equipment' },
  { icon: 'fa-solid fa-location-dot', text: 'Face & GPS attendance' }, { icon: 'fa-solid fa-piggy-bank', text: 'PF & ESI' }, { icon: 'fa-solid fa-map-location-dot', text: 'PT in 14 states' },
  { icon: 'fa-solid fa-receipt', text: 'TDS, 24Q & Form 16' }, { icon: 'fa-solid fa-book', text: 'Tally export' }, { icon: 'fa-solid fa-wand-magic-sparkles', text: 'DeepAssist AI' }
]
const pmsFlow = [
  { title: 'Client BOQ', text: 'Items, quantities and client rates', icon: 'fa-solid fa-table-list' },
  { title: 'Zero cost', text: 'Budget from rate analysis', icon: 'fa-solid fa-calculator' },
  { title: 'Quotes', text: 'Compared against zero cost', icon: 'fa-solid fa-scale-balanced' },
  { title: 'MD approval', text: 'Anything above budget', icon: 'fa-solid fa-user-shield' },
  { title: 'Orders', text: 'WO, LO and PO with PDF', icon: 'fa-solid fa-file-signature' },
  { title: 'RA bills', text: 'Checked and certified', icon: 'fa-solid fa-file-invoice' }
]
const tradeData = [
  { label: 'Civil', value: 182, value2: 104 }, { label: 'Plumbing', value: 46, value2: 22 },
  { label: 'Electrical', value: 58, value2: 27 }, { label: 'Finishes', value: 75, value2: 21 }
]
const money = [
  { icon: 'fa-solid fa-cubes-stacked', title: 'Cement and steel reconciliation', text: 'Client-issued material checked against theoretical consumption on every RA bill, before the final bill recovers it at a penal rate.', tool: 'material-reconciliation-calculator' },
  { icon: 'fa-solid fa-arrow-trend-up', title: 'Price escalation', text: 'Price variation worked out every quarter from the bills certified in it, so it is claimed, not forgotten.', tool: 'price-escalation-calculator' },
  { icon: 'fa-solid fa-vault', title: 'Retention and DLP release', text: 'Retention held by each client, with the defect liability end date and a reminder to claim it.', tool: '' },
  { icon: 'fa-solid fa-scale-unbalanced', title: 'TDS and GST TDS credits', text: 'Deductions on every bill matched against Form 26AS and the GST portal.', tool: '' },
  { icon: 'fa-solid fa-user-check', title: 'Labour contractor compliance', text: 'Labour bills held until that month’s PF and ESI challans are uploaded.', tool: '' },
  { icon: 'fa-solid fa-hourglass-half', title: 'MSME 45-day alerts', text: 'Small suppliers’ bills flagged before 45 days, avoiding interest and the tax disallowance.', tool: 'msme-payment-calculator' }
]
const aiQuestions = ['Which orders went above zero cost this month?', 'How much retention is due for release this quarter?', 'Show PF and ESI for the Perungudi site in November.']
const absences = [{ site: 'Site office A', n: 6 }, { site: 'Workshop', n: 3 }, { site: 'Head office', n: 1 }]
const reasons = [
  { icon: 'fa-solid fa-indian-rupee-sign', title: 'Indian from the ground up', text: 'Rupees in lakh and crore, GST and IGST, TDS, retention, PF, ESI and PT in 14 states.' },
  { icon: 'fa-solid fa-user-shield', title: 'The MD stays in control', text: 'Anything above the budget waits for the MD, on the phone, with WhatsApp alerts.' },
  { icon: 'fa-solid fa-helmet-safety', title: 'Built with a contractor', text: `Shaped on live projects at ${deeppmsCustomer.short}.` },
  { icon: 'fa-solid fa-mobile-screen', title: 'Works on site', text: 'Phones and tablets for DPR, indents, attendance and approvals.' },
  { icon: 'fa-solid fa-book', title: 'Fits your accounts', text: 'Excel and Tally export for bills, payments and payroll.' },
  { icon: 'fa-solid fa-location-dot', title: 'Chennai team', text: 'Set-up, data import and training by our team in Perungudi, Chennai.' }
]
const { data: guideData } = await useAsyncData('in-home-guides', async () => (await import('~/utils/indiaGuides')).indiaGuides.slice(0, 6).map(({ slug, title, description, minutes }) => ({ slug, title, description, minutes })))
const guides = computed(() => guideData.value ?? [])
const hrPoints = ['Face & GPS attendance', 'PF, ESI, PT (14 states) and LWF', 'TDS, old and new regime', 'ECR, 24Q, FVU and Form 16', 'Labour Codes ready', 'Payroll journal for Tally']
const faqs = [
  { q: 'What is CCorex?', a: 'CCorex is a suite of apps for construction companies on one login. In India it offers DeepPMS for project cost control, DeepHR for attendance and Indian payroll, DeepAssist, an AI assistant, plus PDF Editor and Deep Drive for documents.' },
  { q: 'Who delivers CCorex in India?', a: `${indiaCompany.name}, ${indiaCompany.city}, part of Newham, which also delivers CCorex in Singapore.` },
  { q: 'Do we have to buy every app?', a: 'No. Start with DeepPMS or DeepHR and add other apps later on the same login.' },
  { q: 'How is CCorex priced in India?', a: 'Pricing is shared on request, based on your users, employees and projects. Book a demo or email admin@newhamtech.com.' },
  { q: 'Do you help us set up?', a: 'Yes. Onboarding includes setting up your company, roles and masters, and importing data such as your BOQ, vendors, materials and employees.' }
]
const { $track } = useNuxtApp() as unknown as { $track?: { event?: (n: string, p: Record<string, string>) => void } }
const track = (where: string) => $track?.event?.('cta_click', { location: `in_home_${where}` })
const site = useRuntimeConfig().public.siteUrl as string
useSeoMeta({
  title: 'Construction Project Management & Payroll Software India',
  description: 'CCorex India: DeepPMS for BOQ-driven project cost control and DeepHR for attendance and payroll with PF, ESI, PT and TDS, for Indian construction companies.',
  ogLocale: 'en_IN'
})
useHead({
  htmlAttrs: { lang: 'en-IN' },
  link: [{ rel: 'canonical', href: `${site}/in` }, ...hreflangLinks(site, '/in')],
  script: [{ type: 'application/ld+json', innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Organization', name: indiaCompany.name, url: `${site}/in`, email: indiaCompany.email, address: { '@type': 'PostalAddress', streetAddress: '3rd Floor, Plot no. 21, Perungudi, OMR', postalCode: '600096', addressLocality: 'Chennai', addressRegion: 'Tamil Nadu', addressCountry: 'IN' } }) }]
})
</script>
