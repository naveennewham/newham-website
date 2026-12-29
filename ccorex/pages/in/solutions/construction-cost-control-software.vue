<template>
  <IndiaSolutionPage
    slug="construction-cost-control-software" app="deeppms" app-name="DeepPMS" category="Construction cost control"
    eyebrow="Construction cost control · India"
    seo-title="Construction Cost Control Software India: Budget vs Actual — DeepPMS"
    seo-description="Construction cost control software for Indian contractors: a zero-cost budget from rate analysis, every work, labour and purchase order checked against it, MD approval above budget, and BOQ vs cost vs claims per project."
    h1="Construction cost control software for Indian contractors"
    lead="DeepPMS turns the client BOQ into a zero-cost budget from your rate analysis, checks every work, labour and purchase order against it, and shows BOQ, budget, ordered, certified and claimed side by side while the job is running. Nothing goes above the budget without the MD."
    :hero-points="['Zero-cost budget from rate analysis (URA)', 'Quotes compared against the budget', 'Orders cannot pass the BOQ quantity', 'MD approval above budget', 'Profitability and overrun per project']"
    problem-title="Cost control that lives in spreadsheets fails quietly"
    :problems="problems"
    flow-title="From client BOQ to margin you can see"
    :flow="flow"
    feature-title="What the MD and commercial team get"
    :features="features"
    checklist-title="What to look for in construction cost control software"
    checklist-lead="The checks MDs and commercial managers ask about before they trust a system with the budget."
    :checklist="checklist"
    :guide-links="guides"
    :tool-slugs="['ra-bill-calculator', 'material-reconciliation-calculator', 'price-escalation-calculator', 'msme-payment-calculator']"
    :faqs="faqs"
    cta-title="See your own BOQ as a zero-cost budget"
    cta-lead="Bring a client BOQ to a live demo. We will build the zero-cost budget, compare quotes against it and show where an order would need the MD."
  />
</template>

<script setup lang="ts">
definePageMeta({ layout: 'india' })
const problems = [
  { icon: 'fa-solid fa-table-cells', title: 'Budget made once at tender', text: 'The zero cost is worked out at tender and never compared with what is ordered.' },
  { icon: 'fa-solid fa-file-signature', title: 'Orders above the rate', text: 'A work order goes out above the budgeted rate and nobody senior sees it.' },
  { icon: 'fa-solid fa-circle-question', title: 'Margin known only at the end', text: 'BOQ, cost and claims are never seen side by side while the job is running.' }
]
const flow = [
  { title: 'Client BOQ', text: 'BOQ per project by service, with quantity and client rate.', icon: 'fa-solid fa-list-ol' },
  { title: 'Zero cost', text: 'URA templates turn the BOQ into a material and labour budget.', icon: 'fa-solid fa-calculator' },
  { title: 'Quotes', text: 'Vendor and labour rates compared against zero cost.', icon: 'fa-solid fa-scale-balanced' },
  { title: 'Orders', text: 'Work, labour and purchase orders within the budget.', icon: 'fa-solid fa-file-signature' },
  { title: 'Bills & claims', text: 'Certified bills and client claims against the BOQ.', icon: 'fa-solid fa-chart-pie' }
]
const features = [
  { icon: 'fa-solid fa-calculator', title: 'Unit rate analysis (URA)', text: 'URA templates per service define the material and labour for one unit. Apply them to the client BOQ to generate the zero-cost budget, with item-by-item overrides.' },
  { icon: 'fa-solid fa-circle-check', title: 'Budget approval', text: 'Budgets are approved or sent back before orders are placed against them.' },
  { icon: 'fa-solid fa-scale-balanced', title: 'Quote comparison', text: 'Several vendors’ rates compared against the BOQ. A quote above zero cost needs MD approval.' },
  { icon: 'fa-solid fa-lock', title: 'Orders within the BOQ', text: 'A work order is refused if it would take the total ordered for that service past the BOQ quantity; POs above the material’s zero cost are flagged.' },
  { icon: 'fa-solid fa-chart-pie', title: 'Dashboard and reports', text: 'Profitability per project, overrun, subcontractor exposure, active sites and monthly order trends, printable as PDF.' },
  { icon: 'fa-solid fa-code-branch', title: 'Client variations', text: 'Client variations and extra items added to the BOQ and budget.' }
]
const checklist = [
  { need: 'Budget from your own rate analysis', how: 'URA templates per service generate the zero-cost budget from the client BOQ; rates can be overridden item by item.' },
  { need: 'Checks before money is committed', how: 'Quotes above zero cost need the MD; work orders cannot pass the BOQ quantity; POs above the material’s zero cost are flagged.' },
  { need: 'Non-BOQ spend', how: 'Non-BOQ items are checked against a miscellaneous budget.' },
  { need: 'Bills against orders', how: 'Running bills are validated against the order’s quantity and rate; bills above zero cost can only be certified by the MD.' },
  { need: 'Budget vs actual per project', how: 'BOQ versus budget versus certified bills versus client claims, across work, labour and purchase orders.' },
  { need: 'Money contractors usually lose', how: 'Cement and steel reconciliation, price escalation, retention and DLP release, TDS and GST TDS credits, and MSME 45-day alerts.' },
  { need: 'Site data in the same project', how: 'Daily progress reports, material indents, goods receipt and site stock, labour muster and equipment cost.' },
  { need: 'Accounts', how: 'GST or IGST on purchase orders, Excel reports, and bills and payments exported to Tally.' }
]
const guides = [
  { to: '/in/resources/ra-bill-in-construction', title: 'RA bill in construction' },
  { to: '/in/resources/cement-reconciliation-statement', title: 'Cement reconciliation statement' },
  { to: '/in/resources/price-escalation-clause-construction', title: 'Price escalation in construction' },
  { to: '/in/resources/msme-45-day-payment-rule-contractors', title: 'MSME 45-day payment rule for contractors' }
]
const faqs = [
  { q: 'What is construction cost control software?', a: 'Software that sets a cost budget for each project and checks spending against it as orders are placed and bills are certified, so overruns are seen while the job is running rather than at the final account.' },
  { q: 'What is zero cost?', a: 'Zero cost is the budgeted cost of executing the BOQ, built from unit rate analysis (URA) templates that define the material and labour for one unit of each service. Quotes and bills are compared against it, and anything above it needs MD approval.' },
  { q: 'Can an order be issued above the budget?', a: 'Not without the MD. A vendor or labour quote above zero cost needs MD approval before it becomes an order, and a work order cannot take the total ordered past the BOQ quantity.' },
  { q: 'Who is it for?', a: 'Contractors and subcontractors in civil, MEP and finishing work who run several sites, raise RA bills to a developer or main contractor, and give work to labour contractors.' },
  { q: 'How is this different from a site app?', a: 'Site apps record what happens on site. DeepPMS controls the money: what may be ordered against the budget, what each bill may claim against its order, and what needs the MD. It also records daily progress, indents, goods receipt, labour muster and equipment.' },
  { q: 'Does it work with Tally?', a: 'Bills and payments export to Tally, and purchase order PDFs carry Tally-style voucher fields.' },
  { q: 'How is DeepPMS priced?', a: 'Pricing is shared on request, based on your users and projects. Book a demo or email admin@newhamtech.com.' }
]
</script>
