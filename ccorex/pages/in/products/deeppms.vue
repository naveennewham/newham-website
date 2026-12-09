<template>
  <IndiaProductPage
    app="deeppms" app-name="DeepPMS" path="/in/products/deeppms" category="Construction project management"
    eyebrow="DeepPMS · Construction project management software · India"
    seo-title="Construction Project Management & RA Bill Software India — DeepPMS"
    seo-description="Construction project management software for Indian contractors: zero-cost budgets from rate analysis, work, labour and purchase orders checked against the budget, RA bills certified with TDS and retention, and MD approval above budget."
    h1="Every rupee ordered is checked against the budget"
    lead="DeepPMS is construction project management software for Indian contractors. From rate analysis to RA bill: the client BOQ becomes a zero-cost budget, every work, labour and purchase order is checked against it, and RA bills are certified against the order. Nothing goes above the budget without the MD."
    :hero-points="['Zero-cost budget from rate analysis', 'Work, labour and purchase orders', 'RA bills checked against the order', 'MD approval above budget', 'GST / IGST, ₹ in lakh & crore']"
    :proof="`${deeppmsCustomer.name} has run its projects on DeepPMS since ${deeppmsCustomer.since}: client BOQs, zero-cost budgets, work, labour and purchase orders, and running-bill certification.`"
    :proof-logo="{ src: deeppmsCustomer.logo, alt: `${deeppmsCustomer.name} logo` }"
    :page-nav="pageNav"
    problems-title="Cost control that lives in spreadsheets fails quietly"
    problems-lead="The BOQ is in one file, the rate analysis in another, and RA bills and work orders in folders on each site. By the time anyone compares them, the money has been spent."
    problems-result="The result: overruns found at the final account, bills paid twice or above the agreed rate, and margins nobody can explain."
    :problems="problems"
    flow-title="From client BOQ to certified bill"
    flow-lead="One chain, project by project. Each step is checked against the step before it, so nothing is ordered or paid outside the budget without the MD seeing it."
    :flow="flow" :groups="groups" :roles="roles" :faqs="faqs"
    roles-title="The right screens for each person"
    roles-lead="Four roles come ready to use. Admins can change what each role may see and do."
    cta-title="See DeepPMS on one of your projects"
    cta-lead="Bring a client BOQ to a live demo. We will build the zero-cost budget, compare quotes and certify a running bill on your own numbers."
  >
    <template #hero>
      <figure class="rounded-3xl border border-white/10 bg-[#0b111c]/80 p-6 shadow-frame" aria-label="Sample project cost summary in DeepPMS">
        <figcaption class="flex items-center justify-between gap-3">
          <span>
            <span class="block text-sm font-semibold text-white">Project cost · Residential block A</span>
            <span class="block text-xs text-ink-300">BOQ vs zero cost vs ordered vs certified vs claimed</span>
          </span>
          <span class="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-ink-200">Sample data</span>
        </figcaption>
        <ul class="mt-6 space-y-4">
          <li v-for="r in costRows" :key="r.label">
            <div class="flex items-baseline justify-between text-sm">
              <span class="text-ink-200">{{ r.label }}</span>
              <span class="font-semibold tabular-nums text-white">₹{{ r.value }} Cr</span>
            </div>
            <div class="mt-1.5 h-2 rounded-full bg-white/10"><div class="h-2 rounded-full" :class="r.tone" :style="{ width: `${r.pct}%` }"></div></div>
          </li>
        </ul>
        <div class="mt-6 grid grid-cols-3 gap-3 border-t border-white/10 pt-5 text-center">
          <div v-for="k in costKpis" :key="k.label"><p class="text-lg font-bold tabular-nums text-white">{{ k.value }}</p><p class="text-[11px] text-ink-300">{{ k.label }}</p></div>
        </div>
      </figure>
    </template>

    <template #after-flow>
      <!-- One BOQ line, end to end -->
      <section id="example" class="section scroll-mt-20">
        <div class="container-site">
          <UiSectionHeader eyebrow="Worked example" title="One BOQ line, followed from rate to payment" lead="How DeepPMS treats a single item. The numbers are an illustration; the checks are the ones the software runs." />
          <div class="mt-12 grid gap-4 lg:grid-cols-4">
            <div v-for="(st, i) in example" :key="st.title" class="card relative flex flex-col">
              <span class="flex items-center justify-between">
                <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-700"><i :class="st.icon" aria-hidden="true"></i></span>
                <span class="text-[11px] font-semibold tabular-nums text-ink-500">{{ String(i + 1).padStart(2, '0') }}</span>
              </span>
              <h3 class="mt-4 text-base font-semibold">{{ st.title }}</h3>
              <dl class="mt-3 flex-1 divide-y divide-ink-100 text-sm">
                <div v-for="r in st.rows" :key="r[0]" class="flex justify-between gap-3 py-1.5">
                  <dt class="text-ink-500">{{ r[0] }}</dt><dd class="text-right font-semibold tabular-nums text-ink-900">{{ r[1] }}</dd>
                </div>
              </dl>
              <p class="mt-4 rounded-lg px-3 py-2 text-xs font-medium" :class="st.flag ? 'bg-amber-50 text-amber-800' : 'bg-emerald-50 text-emerald-700'">
                <i :class="st.flag ? 'fa-solid fa-triangle-exclamation' : 'fa-solid fa-circle-check'" class="mr-1" aria-hidden="true"></i>{{ st.note }}
              </p>
            </div>
          </div>
          <p class="mt-4 text-xs text-ink-500">Illustration with sample figures. TDS and retention percentages are entered on each certificate.</p>
        </div>
      </section>

      <!-- Controls -->
      <section id="controls" class="section scroll-mt-20 bg-ink-50">
        <div class="container-site grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:items-center">
          <div>
            <UiSectionHeader eyebrow="Built-in controls" title="The checks DeepPMS runs for you" lead="These rules are enforced by the software, not left to a reviewer’s memory." />
            <ul class="mt-8 space-y-4">
              <li v-for="c in controls" :key="c.title" class="flex gap-3">
                <i class="fa-solid fa-shield-halved mt-1 text-brand-600" aria-hidden="true"></i>
                <div><p class="font-semibold text-ink-900">{{ c.title }}</p><p class="text-sm leading-relaxed text-ink-600">{{ c.text }}</p></div>
              </li>
            </ul>
          </div>
          <UiChart type="bar" title="Zero cost vs certified, by service" subtitle="One project, ₹ lakh" :data="tradeData" :legend="['Zero cost', 'Certified to date']" />
        </div>
        <div class="container-site mt-10">
          <p class="text-sm font-semibold text-ink-900">Free calculators for contractors</p>
          <ul class="mt-3 grid gap-3 sm:grid-cols-2">
            <li v-for="t in pmsTools" :key="t.slug">
              <NuxtLink :to="indiaToolPath(t)" class="card flex h-full items-start gap-4 hover:border-brand-200">
                <span class="icon-tile shrink-0"><i :class="t.icon" aria-hidden="true"></i></span>
                <span><span class="block font-semibold text-ink-900">{{ t.name }}</span><span class="block text-sm text-ink-600">{{ t.short }}</span></span>
              </NuxtLink>
            </li>
          </ul>
        </div>
      </section>
    </template>

    <template #after-groups>
      <section v-if="deeppmsCustomer.quote" class="section">
        <div class="container-site">
          <figure class="mx-auto max-w-3xl rounded-3xl border border-ink-100 bg-white p-8 shadow-card sm:p-10">
            <span class="light-surface inline-flex rounded-lg bg-white px-3 py-1.5 ring-1 ring-ink-100"><img :src="deeppmsCustomer.logo" :alt="`${deeppmsCustomer.name} logo`" width="124" height="40" class="h-8 w-auto" loading="lazy" /></span>
            <blockquote class="mt-6 font-display text-xl leading-relaxed text-ink-900 sm:text-2xl">“{{ deeppmsCustomer.quote.text }}”</blockquote>
            <figcaption class="mt-6 text-sm text-ink-600"><span class="font-semibold text-ink-900">{{ deeppmsCustomer.quote.person }}</span>, {{ deeppmsCustomer.quote.role }}, {{ deeppmsCustomer.name }}</figcaption>
          </figure>
        </div>
      </section>
    </template>
  </IndiaProductPage>
</template>

<script setup lang="ts">
import { deeppmsCustomer } from '~/data/india'
import { indiaTools, indiaToolPath } from '~/data/indiaTools'
const pmsTools = indiaTools.filter((t) => t.app === 'deeppms')
definePageMeta({ layout: 'india' })
const pageNav = [
  { id: 'how-it-works', label: 'How it works' }, { id: 'example', label: 'Worked example' }, { id: 'controls', label: 'Controls' },
  { id: 'budget', label: 'Budget' }, { id: 'orders', label: 'Quotes & orders' }, { id: 'bills', label: 'Bills & reports' }, { id: 'money', label: 'Money owed' }, { id: 'site', label: 'Site & equipment' }
]
const problems = [
  { icon: 'fa-solid fa-table-cells', title: 'Budget in a spreadsheet', text: 'The zero cost is worked out once at tender and never compared with what is ordered.' },
  { icon: 'fa-solid fa-file-signature', title: 'Orders above the rate', text: 'A work order goes out above the budgeted rate and nobody senior sees it.' },
  { icon: 'fa-solid fa-copy', title: 'Bills that overrun the order', text: 'Cumulative quantities are not checked, so a bill can pass the ordered quantity.' },
  { icon: 'fa-solid fa-circle-question', title: 'Margin known only at the end', text: 'BOQ, cost and claims are never seen side by side while the job is running.' }
]
const costRows = [
  { label: 'Client BOQ', value: '4.82', pct: 100, tone: 'bg-cyan-400' },
  { label: 'Zero cost (URA)', value: '3.61', pct: 75, tone: 'bg-brand-500' },
  { label: 'Ordered (WO + LO + PO)', value: '2.95', pct: 61, tone: 'bg-brand-400' },
  { label: 'Certified to date', value: '1.74', pct: 36, tone: 'bg-emerald-400' },
  { label: 'Claimed from client', value: '2.10', pct: 44, tone: 'bg-amber-400' }
]
const costKpis = [{ value: '25%', label: 'Budgeted margin' }, { value: '14', label: 'Orders issued' }, { value: '2', label: 'Awaiting MD' }]
const example = [
  { icon: 'fa-solid fa-list-ol', title: 'Client BOQ', rows: [['Item', 'PCC 1:4:8'], ['Quantity', '120 cum'], ['Client rate', '₹6,200'], ['BOQ value', '₹7,44,000']], note: 'Taken from the client’s BOQ' },
  { icon: 'fa-solid fa-calculator', title: 'Zero cost (URA)', rows: [['Material', '₹3,450 / cum'], ['Labour', '₹1,150 / cum'], ['Zero cost', '₹4,600 / cum'], ['Budget', '₹5,52,000']], note: 'Built from the URA template' },
  { icon: 'fa-solid fa-scale-balanced', title: 'Quotes → work order', rows: [['Vendor A', '₹4,450 / cum'], ['Vendor B', '₹4,800 / cum'], ['Order', 'WO to Vendor A'], ['Order value', '₹5,34,000']], flag: true, note: 'Vendor B is above zero cost: only the MD could approve it' },
  { icon: 'fa-solid fa-file-invoice', title: 'Running bill 2', rows: [['Previous', '60 cum'], ['This bill', '40 cum'], ['Cumulative', '100 of 120 cum'], ['Gross', '₹1,78,000'], ['TDS 1% · Retention 5%', '− ₹10,680'], ['Net payable', '₹1,67,320']], note: 'Within the ordered quantity and rate' }
]
const controls = [
  { title: 'Quotes above zero cost need the MD', text: 'If a selected vendor or labour rate is above the zero-cost rate, only the MD or an admin can approve the quote.' },
  { title: 'Orders cannot pass the BOQ quantity', text: 'A work order is refused if its quantity would take the total ordered for that service past the BOQ quantity.' },
  { title: 'Purchase orders checked against the budget', text: 'A PO rate or quantity above the material’s zero cost is flagged for approval; non-BOQ items are checked against the miscellaneous budget.' },
  { title: 'Bills checked against the order', text: 'Running bills carry previous, current and cumulative quantities and are validated against the order’s quantity and rate before certification.' },
  { title: 'Submitted documents lock', text: 'Quotes and purchase orders are locked for editing once submitted for approval.' }
]
const tradeData = [
  { label: 'Civil', value: 142, value2: 96 },
  { label: 'Masonry', value: 58, value2: 31 },
  { label: 'Plaster', value: 41, value2: 12 },
  { label: 'Flooring', value: 52, value2: 9 },
  { label: 'MEP', value: 68, value2: 26 }
]
const roles = [
  { icon: 'fa-solid fa-user-gear', title: 'Admin', text: 'Sets up masters, URA templates, users and permissions; can edit earlier bills, with later bills recalculated.' },
  { icon: 'fa-solid fa-user-tie', title: 'MD', text: 'Approves quotes and bills above zero cost, with profitability, overrun and exposure on the dashboard.' },
  { icon: 'fa-solid fa-people-group', title: 'Manager', text: 'Usually runs the project day to day: quotes, orders and running bills, with an approvals inbox.' },
  { icon: 'fa-solid fa-ruler-combined', title: 'Surveyor', text: 'Usually prepares the BOQ, the zero-cost budget, quote comparisons and bill quantities.' },
  { icon: 'fa-solid fa-sliders', title: 'Custom permissions', text: 'Fine-grained permissions per role, so each person sees only the screens they need.' },
  { icon: 'fa-solid fa-key', title: 'One CCorex sign-in', text: 'Users sign in once at the CCorex portal and open DeepPMS, DeepHR and the other apps.' }
]
const flow = [
  { title: 'Client BOQ', text: 'BOQ per project by service, with quantity, client rate and NT flags.', icon: 'fa-solid fa-list-ol' },
  { title: 'Zero cost', text: 'URA templates turn the BOQ into a material and labour budget.', icon: 'fa-solid fa-calculator' },
  { title: 'Quotes', text: 'Vendor and labour rates compared against zero cost.', icon: 'fa-solid fa-scale-balanced' },
  { title: 'WO / LO / PO', text: 'Approved quotes become numbered orders with a PDF.', icon: 'fa-solid fa-file-signature' },
  { title: 'Running bills', text: 'Bills checked against order quantity and rate, then certified.', icon: 'fa-solid fa-file-invoice' },
  { title: 'Client claims', text: 'Claims recorded item by item against the BOQ.', icon: 'fa-solid fa-indian-rupee-sign' }
]
const groups = [
  { id: 'budget', eyebrow: 'Budget', title: 'A zero-cost budget from the client BOQ', items: [
    { icon: 'fa-solid fa-folder-tree', title: 'Projects and client BOQ', text: 'Project register with client, location, dates and status. Client BOQ per project by service, with quantity, client rate, category and non-taxable (NT) flags.' },
    { icon: 'fa-solid fa-calculator', title: 'Unit rate analysis (URA)', text: 'URA templates per service define material and labour per unit. Apply them to the BOQ to generate the project’s zero-cost budget.' },
    { icon: 'fa-solid fa-sliders', title: 'Overrides and extra items', text: 'Per-item rate overrides, custom budget items, material variants and a miscellaneous non-BOQ budget.' },
    { icon: 'fa-solid fa-circle-check', title: 'Budget approval', text: 'Budgets are approved or sent back before orders are placed against them.' },
    { icon: 'fa-solid fa-code-branch', title: 'Client variations', text: 'Client variations and extra items added to the BOQ and budget.' },
    { icon: 'fa-solid fa-flag-checkered', title: 'Milestones next to cost', text: 'Project milestones tracked alongside budget and spend.' }
  ] },
  { id: 'orders', eyebrow: 'Commit', title: 'Quotes and orders that cannot run past the budget', items: [
    { icon: 'fa-solid fa-scale-balanced', title: 'Vendor quote comparison', text: 'Compare several vendors’ rates against the BOQ, including non-BOQ services. A quote above zero cost needs MD approval.' },
    { icon: 'fa-solid fa-file-signature', title: 'Work orders', text: 'An approved quote becomes a work order with terms, auto-numbered WO-NNNN-MM-YY, with a PDF. Orders can be terminated.' },
    { icon: 'fa-solid fa-helmet-safety', title: 'Labour quotes and labour orders', text: 'The same comparison, approval, order and PDF flow for labour-only subcontracts.' },
    { icon: 'fa-solid fa-cart-shopping', title: 'Material purchase and POs', text: 'Material requirement consolidated from the budget, with variants, a GST or IGST flag and Tally-style voucher fields on the PO.' },
    { icon: 'fa-solid fa-inbox', title: 'One approvals inbox', text: 'Quotes and bills waiting for your role in one queue, with comments, email and WhatsApp alerts.' },
    { icon: 'fa-solid fa-lock', title: 'Orders lock after approval', text: 'Approved work and labour orders are locked, so terms and rates cannot change after the MD signs off.' }
  ] },
  { id: 'bills', eyebrow: 'Bill', title: 'Running bills certified against the order', items: [
    { icon: 'fa-solid fa-file-invoice', title: 'Running bills', text: 'Vendor, labour and purchase bills entered against their order with previous, current and cumulative quantities and attachments.' },
    { icon: 'fa-solid fa-shield-halved', title: 'Checked before certification', text: 'Quantity and rate are validated against the order. Bills above zero cost can only be certified by the MD.' },
    { icon: 'fa-solid fa-percent', title: 'TDS and retention on the certificate', text: 'Each certificate deducts TDS and retention at the percentages you enter and shows the net payable.' },
    { icon: 'fa-solid fa-arrows-rotate', title: 'Corrections flow through', text: 'When an admin edits an earlier bill, later bills recalculate their cumulative figures.' },
    { icon: 'fa-solid fa-code-compare', title: 'Bill comparison', text: 'BOQ versus budget versus certified bills versus client claims for each project, across work, labour and purchase orders.' },
    { icon: 'fa-solid fa-chart-pie', title: 'Dashboard and reports', text: 'Profitability per project, overrun, subcontractor exposure, active sites and monthly order trends, printable as PDF.' },
    { icon: 'fa-solid fa-money-check-dollar', title: 'Payments against certified bills', text: 'Payments recorded against each certified bill, so every vendor’s outstanding is clear.' },
    { icon: 'fa-solid fa-file-excel', title: 'Excel and Tally export', text: 'Reports export to Excel, and bills and payments export to Tally.' },
    { icon: 'fa-solid fa-receipt', title: 'GST and TDS reports', text: 'GST and TDS figures from orders and certified bills, ready for your accountant.' },
    { icon: 'fa-solid fa-clock-rotate-left', title: 'Audit log', text: 'Every change recorded with who made it and when.' },
    { icon: 'fa-solid fa-user-shield', title: 'Roles and permissions', text: 'Admin, MD, Manager and Surveyor roles by default, with fine-grained permissions and user management.' }
  ] },
  { id: 'money', eyebrow: 'Recover', title: 'Money contractors usually lose, tracked on every bill', items: [
    { icon: 'fa-solid fa-cubes-stacked', title: 'Cement and steel reconciliation', text: 'Client-issued cement and steel reconciled against theoretical consumption from the certified quantities on every RA bill, with the permissible variation and penal recovery shown before the final bill.' },
    { icon: 'fa-solid fa-arrow-trend-up', title: 'Price escalation claims', text: 'Price variation under 10CC-type clauses worked out each quarter from the bills certified in it, the contract’s component shares and the base indices.' },
    { icon: 'fa-solid fa-vault', title: 'Retention and DLP release', text: 'Retention held by each client, with the defect liability period end date and a reminder to claim the release.' },
    { icon: 'fa-solid fa-scale-unbalanced', title: 'TDS and GST TDS credits', text: 'TDS and GST TDS deducted by clients on each bill, matched against Form 26AS and the GST portal, so missing credits are chased.' },
    { icon: 'fa-solid fa-user-check', title: 'Labour contractor compliance', text: 'A labour bill is held until the contractor uploads that month’s PF and ESI challans and wage register, protecting you as principal employer.' },
    { icon: 'fa-solid fa-hourglass-half', title: 'MSME 45-day alerts', text: 'Bills from micro and small suppliers flagged before they cross 45 days, so you avoid interest and the tax disallowance.' }
  ] },
  { id: 'site', eyebrow: 'Site', title: 'Site, stock and equipment in the same project', items: [
    { icon: 'fa-solid fa-clipboard-list', title: 'Daily progress report (DPR)', text: 'Site teams record each day’s progress against the project.' },
    { icon: 'fa-solid fa-dolly', title: 'Material indent', text: 'Site raises material indents, which flow to purchase.' },
    { icon: 'fa-solid fa-boxes-stacked', title: 'Goods receipt and site stock', text: 'Material received against the PO and site stock kept up to date.' },
    { icon: 'fa-solid fa-people-group', title: 'Labour muster and attendance', text: 'Daily labour muster and attendance for each site.' },
    { icon: 'fa-solid fa-truck-monster', title: 'Equipment management', text: 'Equipment register with maintenance cost recorded against each machine.' },
    { icon: 'fa-regular fa-comment-dots', title: 'Ask DeepAssist', text: 'Ask DeepAssist questions about your DeepPMS projects, budgets, orders and bills.' }
  ] }
]
const faqs = [
  { q: 'What is DeepPMS?', a: 'DeepPMS is construction project management software for Indian contractors. Every rupee flows from the client BOQ: a zero-cost budget from unit rate analysis, quotes compared against it, work, labour and purchase orders, running bills checked against each order, certification and client claims.' },
  { q: 'Who is DeepPMS for?', a: 'Contractors and subcontractors in civil, MEP and finishing work who run several sites, raise RA bills to a developer or main contractor, give work to labour contractors, and want the MD to see any order or bill above the budget before it goes out.' },
  { q: 'Does DeepPMS handle RA bills?', a: 'Yes. Every running account (RA) bill from a vendor, labour contractor or supplier is entered against its order with previous, current and cumulative quantities and attachments such as measurement sheets. DeepPMS checks quantity and rate against the order, and the certificate deducts TDS and retention and shows the net payable.' },
  { q: 'Can we use our own rate analysis?', a: 'Yes. Unit rate analysis (URA) templates are set up per service with the material and labour for one unit. Applying them to the client BOQ gives the project’s zero-cost budget, and rates can be overridden item by item.' },
  { q: 'Does it work with labour contractors?', a: 'Yes. Labour-only work has its own flow: labour quotes compared against the budget, labour orders with a PDF, and labour bills certified against the order.' },
  { q: 'How is DeepPMS different from a site app?', a: 'Site apps record what happens on site. DeepPMS controls the money: what may be ordered against the budget, what each bill may claim against its order, and what needs the MD. It also covers the site: daily progress reports, material indents, goods receipt and stock, labour muster and equipment.' },
  { q: 'Is DeepPMS used by contractors today?', a: `Yes. ${deeppmsCustomer.name} has run its projects on DeepPMS since ${deeppmsCustomer.since}. Ask in your demo how they use it.` },
  { q: 'What is zero cost?', a: 'Zero cost is the budgeted cost of executing the BOQ, built from unit rate analysis (URA) templates that define the material and labour for one unit of each service. Quotes and bills are compared against it, and anything above it needs MD approval.' },
  { q: 'Can an order be issued above the budget?', a: 'Not without the MD. A vendor or labour quote above zero cost needs MD approval before it becomes an order, and a bill above zero cost can only be certified by the MD.' },
  { q: 'How are running bills checked?', a: 'Each vendor, labour or purchase bill is entered against its order with previous, current and cumulative quantities. DeepPMS checks the quantity and rate against the order before the bill is certified.' },
  { q: 'Does DeepPMS handle GST?', a: 'Yes. Purchase orders carry the GST rate per item and a GST or IGST flag, and the PDF shows CGST and SGST, or IGST. Amounts are in rupees, with totals in words in lakh and crore.' },
  { q: 'Does it work with Tally?', a: 'Purchase order PDFs carry Tally-style voucher fields (voucher number, reference and date, dispatched through, terms of delivery). Bills and payments export directly to Tally.' },
  { q: 'Is there a mobile app?', a: 'DeepPMS runs in the browser on phone, tablet or desktop and can be installed to the home screen. Site teams use it for daily progress reports, material indents, goods receipt and labour muster.' },
  { q: 'Does DeepPMS reconcile client-issued cement and steel?', a: 'Yes. Issues, returns and site stock are recorded per project, and theoretical consumption is worked out from the certified RA bill quantities, so excess or short consumption shows on every bill, not only at the final bill.' },
  { q: 'Can DeepPMS work out price escalation?', a: 'Yes. Set the component shares and base indices from the contract once; each quarter’s price variation is worked out from the bills certified in that quarter.' },
  { q: 'Does DeepPMS track retention and TDS deducted by clients?', a: 'Yes. Retention is tracked per client with the defect liability period end date, and TDS and GST TDS deducted on each bill are matched against Form 26AS and the GST portal.' },
  { q: 'How does DeepPMS protect us as principal employer?', a: 'A labour contractor’s bill can be held until they upload that month’s PF and ESI challans and wage register. With DeepHR, your own site workers’ PF and ESI are run in the same system.' },
  { q: 'Does DeepPMS handle the MSME 45-day rule?', a: 'Yes. Bills from micro and small suppliers are flagged before they cross 45 days, so you avoid interest at three times the bank rate and the income-tax disallowance.' },
  { q: 'Does DeepPMS manage equipment?', a: 'Yes. The equipment register records each machine with its maintenance cost, alongside the project’s other costs.' },
  { q: 'Can DeepPMS run alongside DeepHR?', a: 'Yes. Both use one CCorex sign-in, so the same company can run project cost control in DeepPMS and attendance and payroll with PF, ESI and PT in DeepHR.' },
  { q: 'How is DeepPMS priced?', a: 'Pricing is shared on request, based on your users and projects. Book a demo or email admin@newhamtech.com.' }
]
</script>
