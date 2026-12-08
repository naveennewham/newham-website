<template>
  <SolutionLanding
    slug="construction-project-management-software"
    app="deeptrack"
    app-name="DeepTrack"
    eyebrow="Construction project management · Singapore"
    seo-title="Construction Project Management Software, Singapore"
    seo-description="Construction project management software for Singapore contractors: projects with commercial terms, budgets, PR to PO to invoice, site endorsement, timesheets and progress claims."
    h1="Construction project management software for Singapore contractors"
    lead="DeepTrack runs a won job from contract to final claim: the project's commercial terms, approved budgets, purchasing with approvals, goods endorsed on site, timesheets, progress claims and month-end cost. One system for the project team, the buyer and finance, in SGD with 9% GST."
    :hero-points="['Projects with contract, retention and GST', 'Budgets approved by GM and MD', 'PR → PO → delivery → invoice', 'Timesheets coded to workheads', 'Progress claims with PDF certificate']"
    problem-title="Projects run across spreadsheets, email and paper"
    :problems="problems"
    flow-title="One project, from contract to final claim"
    :flow="flow"
    feature-title="What site, project and finance teams get"
    :features="features"
    :guide-links="guides"
    :faqs="faqs"
    cta-title="See one of your projects in DeepTrack"
    cta-lead="Bring a live project to a 30-minute demo. We will set it up with its budget, then walk through a purchase request, a site delivery, an invoice and a progress claim on your numbers."
  />
</template>

<script setup lang="ts">
const problems = [
  { icon: 'fa-solid fa-table-cells', title: 'Every team has its own file', text: 'Budgets, purchase lists, claims and timesheets sit in separate spreadsheets, so nobody sees the whole project.' },
  { icon: 'fa-solid fa-envelope-open-text', title: 'Approvals by email', text: 'Purchases and payments are signed off in inboxes, with no thresholds and no record of who approved what.' },
  { icon: 'fa-solid fa-hourglass-half', title: 'Cost and margin arrive late', text: 'Labour, overhead and invoices reach the project at close-out, when it is too late to protect the margin.' }
]
const flow = [
  { title: 'Project set up', text: 'Client, contract value, retention, GST and team.', icon: 'fa-solid fa-folder-plus' },
  { title: 'Budget approved', text: 'From a template; GM, and MD above threshold.', icon: 'fa-solid fa-sack-dollar' },
  { title: 'Buy against it', text: 'Purchase request, PO, delivery endorsed on site.', icon: 'fa-solid fa-cart-shopping' },
  { title: 'Pay what was delivered', text: 'Invoice matched to PO, delivery and request.', icon: 'fa-solid fa-file-circle-check' },
  { title: 'Claim the work', text: 'Progress claims with retention, GST and a PDF certificate.', icon: 'fa-solid fa-file-invoice-dollar' },
  { title: 'Close the month', text: 'Labour and overhead allocated; the period is locked.', icon: 'fa-solid fa-calendar-check' }
]
const features = [
  { icon: 'fa-solid fa-file-contract', title: 'Projects with their commercial terms', text: 'Contract type and value, retention %, payment terms, defects liability period, GST and business unit. Client POs tracked as Active, Expired or Fully Claimed.' },
  { icon: 'fa-solid fa-chart-pie', title: 'Budgets with utilisation', text: 'Budgets built from template categories, with utilisation against committed and actual cost and a version history.' },
  { icon: 'fa-solid fa-truck-ramp-box', title: 'Procurement with site endorsement', text: 'The buyer issues versioned POs and the project team endorses goods received or returned. Endorsements cannot exceed the ordered quantity.' },
  { icon: 'fa-solid fa-user-clock', title: 'Timesheets coded to the job', text: 'Individual or bulk timesheets coded to project, BCA workhead, WBS activity and business unit, approved by the PM.' },
  { icon: 'fa-solid fa-users-gear', title: 'Roles that match your company', text: 'Site, PM, PD, buyer, finance and MD each see their own screens. Individual cost rates are visible only to Finance Controller, MD and Admin.' },
  { icon: 'fa-solid fa-wand-magic-sparkles', title: 'Ask ARIVU AI', text: 'Ask in plain language about projects, budgets, purchase requests, client claims, timesheets and delivery orders, and get text, a chart or an export. It reads; it never changes your data.' }
]
const guides = [
  { to: '/resources/choosing-construction-management-software', title: 'How to choose construction management software' },
  { to: '/resources/budget-vs-actual-construction', title: 'Budget against actual in construction' },
  { to: '/resources/purchase-order-approval-process-construction', title: 'Purchase order approval process' },
  { to: '/resources/progress-claims-singapore', title: 'Progress claims in Singapore' },
  { to: '/resources/construction-cost-report-template', title: 'Construction cost report template (Excel)' }
]
const faqs = [
  { q: 'Is DeepTrack a construction project management system?', a: 'Yes, for the commercial side of running a project: contract terms, budgets, purchasing, site deliveries, timesheets, progress claims and month-end cost. It is not a scheduling or drawing tool; take-off is in DeepPlan AI and tender pricing in DeepCost.' },
  { q: 'Can we use DeepTrack without the other CCorex apps?', a: 'Yes. DeepTrack is sold on its own in Starter, Growth and Enterprise tiers, priced per user. DeepCost or DeepHR can be added later on the same sign-in.' },
  { q: 'Is it set up for Singapore?', a: 'DeepTrack works in SGD with 9% GST, codes cost to BCA workheads, and produces progress claims with retention and a PDF certificate.' },
  { q: 'Does it replace our accounting system?', a: 'No. It sits beside it: Zoho Books links for vendors and purchase orders, and month-end produces a journal CSV for your ledger.' },
  { q: 'How do we get pricing?', a: 'Pricing is per user. Tell us how many projects and users you have and we will send a tailored quote, or book a demo and we will prepare one.' }
]
</script>
