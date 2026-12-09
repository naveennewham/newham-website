<template>
  <IndiaProductPage
    app="deeppms" app-name="DeepPMS" path="/in/products/deeppms" category="Construction project management"
    eyebrow="DeepPMS · Construction project management · India"
    seo-title="Construction Project Management Software India — DeepPMS"
    seo-description="BOQ-driven project cost control for Indian contractors: zero-cost (URA) budgets, work, labour and purchase orders, running bills, certification and client claims."
    h1="Construction project management software for Indian contractors"
    lead="DeepPMS runs every rupee from the client BOQ: a zero-cost budget from unit rate analysis, vendor and labour quotes compared against it, orders issued with MD approval above zero cost, and running bills certified against each order."
    :hero-points="['Client BOQ and zero-cost (URA) budget', 'Work, labour and purchase orders', 'Running bills checked against the order', 'MD approval above zero cost', 'GST / IGST and INR in lakh & crore']"
    flow-title="From client BOQ to certified bill"
    :flow="flow" :groups="groups" :coming="coming" :faqs="faqs"
    cta-title="See DeepPMS on one of your projects"
    cta-lead="Bring a client BOQ to a live demo. We will build the zero-cost budget, compare quotes and certify a running bill on your own numbers."
  />
</template>

<script setup lang="ts">
definePageMeta({ layout: 'india' })
const flow = [
  { title: 'Client BOQ', text: 'BOQ per project by service, with quantity, client rate and NT flags.', icon: 'fa-solid fa-list-ol' },
  { title: 'Zero cost', text: 'URA templates turn the BOQ into a material and labour budget.', icon: 'fa-solid fa-calculator' },
  { title: 'Quotes', text: 'Vendor and labour rates compared against zero cost.', icon: 'fa-solid fa-scale-balanced' },
  { title: 'WO / LO / PO', text: 'Approved quotes become numbered orders with a PDF.', icon: 'fa-solid fa-file-signature' },
  { title: 'Running bills', text: 'Bills checked against order quantity and rate, then certified.', icon: 'fa-solid fa-file-invoice' },
  { title: 'Client claims', text: 'Claims recorded item by item against the BOQ.', icon: 'fa-solid fa-indian-rupee-sign' }
]
const groups = [
  { eyebrow: 'Budget', title: 'A zero-cost budget from the client BOQ', items: [
    { icon: 'fa-solid fa-folder-tree', title: 'Projects and client BOQ', text: 'Project register with client, location, dates and status. Client BOQ per project by service, with quantity, client rate, category and non-taxable (NT) flags.' },
    { icon: 'fa-solid fa-calculator', title: 'Unit rate analysis (URA)', text: 'URA templates per service define material and labour per unit. Apply them to the BOQ to generate the project’s zero-cost budget.' },
    { icon: 'fa-solid fa-sliders', title: 'Overrides and extra items', text: 'Per-item rate overrides, custom budget items, material variants and a miscellaneous non-BOQ budget.' }
  ] },
  { eyebrow: 'Commit', title: 'Quotes and orders that cannot run past the budget', items: [
    { icon: 'fa-solid fa-scale-balanced', title: 'Vendor quote comparison', text: 'Compare several vendors’ rates against the BOQ, including non-BOQ services. A quote above zero cost needs MD approval.' },
    { icon: 'fa-solid fa-file-signature', title: 'Work orders', text: 'An approved quote becomes a work order with terms, auto-numbered WO-NNNN-MM-YY, with a PDF. Orders can be terminated.' },
    { icon: 'fa-solid fa-helmet-safety', title: 'Labour quotes and labour orders', text: 'The same comparison, approval, order and PDF flow for labour-only subcontracts.' },
    { icon: 'fa-solid fa-cart-shopping', title: 'Material purchase and POs', text: 'Material requirement consolidated from the budget, with variants, a GST or IGST flag and Tally-style voucher fields on the PO.' },
    { icon: 'fa-solid fa-inbox', title: 'One approvals inbox', text: 'Quotes and bills waiting for your role in one queue, with comments and email notifications.' }
  ] },
  { eyebrow: 'Bill', title: 'Running bills certified against the order', items: [
    { icon: 'fa-solid fa-file-invoice', title: 'Running bills', text: 'Vendor, labour and purchase bills entered against their order with previous, current and cumulative quantities and attachments.' },
    { icon: 'fa-solid fa-shield-halved', title: 'Checked before certification', text: 'Quantity and rate are validated against the order. Bills above zero cost can only be certified by the MD.' },
    { icon: 'fa-solid fa-arrows-rotate', title: 'Corrections flow through', text: 'When an admin edits an earlier bill, later bills recalculate their cumulative figures.' },
    { icon: 'fa-solid fa-code-compare', title: 'Bill comparison', text: 'BOQ versus budget versus certified bills versus client claims for each project, across work, labour and purchase orders.' },
    { icon: 'fa-solid fa-chart-pie', title: 'Dashboard and reports', text: 'Profitability per project, overrun, subcontractor exposure, active sites and monthly order trends, printable as PDF.' },
    { icon: 'fa-solid fa-user-shield', title: 'Roles and permissions', text: 'Admin, MD, Manager and Surveyor roles by default, with fine-grained permissions and user management.' }
  ] }
]
const coming = [
  'Budget approval and rejection', 'Locking work and labour orders after approval', 'Excel export of reports', 'Audit log of every change',
  'Daily progress report (DPR) from site', 'Goods receipt and site stock', 'Material indent from site', 'Payment recording with TDS and retention',
  'Tally export of bills and payments', 'GST and TDS reports', 'Labour muster and attendance', 'Project milestones next to cost',
  'Equipment register and maintenance cost', 'WhatsApp approval alerts', 'Client variations and extra items'
]
const faqs = [
  { q: 'What is DeepPMS?', a: 'DeepPMS is construction project management software for Indian contractors. Every rupee flows from the client BOQ: a zero-cost budget from unit rate analysis, quotes compared against it, work, labour and purchase orders, running bills checked against each order, certification and client claims.' },
  { q: 'What is zero cost?', a: 'Zero cost is the budgeted cost of executing the BOQ, built from unit rate analysis (URA) templates that define the material and labour for one unit of each service. Quotes and bills are compared against it, and anything above it needs MD approval.' },
  { q: 'Can an order be issued above the budget?', a: 'Not without the MD. A vendor or labour quote above zero cost needs MD approval before it becomes an order, and a bill above zero cost can only be certified by the MD.' },
  { q: 'How are running bills checked?', a: 'Each vendor, labour or purchase bill is entered against its order with previous, current and cumulative quantities. DeepPMS checks the quantity and rate against the order before the bill is certified.' },
  { q: 'Does DeepPMS handle GST?', a: 'Yes. Purchase orders carry the GST rate per item and a GST or IGST flag, and the PDF shows CGST and SGST, or IGST. Amounts are in rupees, with totals in words in lakh and crore.' },
  { q: 'Does it work with Tally?', a: 'Purchase order PDFs carry Tally-style voucher fields (voucher number, reference and date, dispatched through, terms of delivery). A direct Tally export is on the roadmap.' },
  { q: 'Is there a mobile app?', a: 'DeepPMS runs in the browser on phone, tablet or desktop and can be installed to the home screen. Site-first features such as a daily progress report and material indents are on the roadmap.' },
  { q: 'How is DeepPMS priced?', a: 'Pricing is shared on request, based on your users and projects. Book a demo or email admin@newhamtech.com.' }
]
</script>
