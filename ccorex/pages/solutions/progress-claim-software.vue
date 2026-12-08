<template>
  <SolutionLanding
    slug="progress-claim-software"
    app="deeptrack"
    app-name="DeepTrack"
    eyebrow="Progress claims · Singapore"
    seo-title="Progress Claim Software Singapore — DeepTrack"
    seo-description="Progress claim software for Singapore contractors: build each claim from a breakdown of works, with retention, 9% GST and a PDF claim certificate."
    h1="Progress claim software for Singapore contractors"
    lead="DeepTrack prepares each progress claim against the customer PO, with retention and 9% GST worked out, produces the claim certificate as a PDF, and keeps claims on the same project as budgets and costs."
    :hero-points="['Claims numbered per project', 'Retention & 9% GST calculated', 'PDF claim certificate', 'Claims beside budget and cost']"
    problem-title="Claims built in spreadsheets"
    :problems="problems"
    flow-title="From work done to payment received"
    :flow="flow"
    feature-title="What your commercial team gets"
    :features="features"
    checklist-title="What to look for in progress claim software"
    checklist-lead="The checks quantity surveyors and commercial managers ask about before they stop preparing claims in spreadsheets."
    :checklist="checklist"
    :guide-links="guides"
    :faqs="faqs"
    :early-access="['sop-act-claims', 'retention-release', 'variation-orders']"
    cta-title="See a progress claim in DeepTrack"
    cta-lead="Bring a recent claim to a 30-minute demo. We will set up the contract terms and produce the claim, certificate and retention position on your own numbers."
  />
</template>

<script setup lang="ts">
const problems = [
  { icon: 'fa-solid fa-table', title: 'A new spreadsheet every month', text: 'Previous claims, variations and retention are re-typed into each claim, and one wrong cell carries forward.' },
  { icon: 'fa-solid fa-piggy-bank', title: 'Retention worked out by hand', text: 'Retention to date and previous retention are recalculated in each spreadsheet.' },
  { icon: 'fa-solid fa-chart-line', title: 'Claims apart from cost', text: 'What has been claimed is not seen next to what the job has cost.' }
]
const flow = [
  { title: 'Contract set up', text: 'Contract value and customer PO with retention % and GST.', icon: 'fa-solid fa-file-contract' },
  { title: 'Claim prepared', text: 'Work done to date, from a breakdown of works.', icon: 'fa-solid fa-list-check' },
  { title: 'Retention & GST', text: 'Retention to date and 9% GST worked out.', icon: 'fa-solid fa-file-invoice-dollar' },
  { title: 'Certificate', text: 'PDF Progress Claim Certificate, ready to send.', icon: 'fa-solid fa-file-pdf' },
  { title: 'Status', text: 'Submitted, then completed or rejected.', icon: 'fa-solid fa-circle-check' }
]
const features = [
  { icon: 'fa-solid fa-arrow-down-1-9', title: 'Claims in sequence', text: 'Progress claims numbered per project, each built on the previous claim, so the cumulative position is always right.' },
  { icon: 'fa-solid fa-percent', title: 'Retention and GST worked out', text: 'Retention and 9% GST calculated on every claim from the contract terms.' },
  { icon: 'fa-solid fa-file-pdf', title: 'Claim certificate', text: 'Each claim produces a PDF Progress Claim Certificate showing work done, retention and the amount due.' },
  { icon: 'fa-solid fa-user-check', title: 'Approved before it goes out', text: 'Site engineers submit claims; a project manager or above approves or rejects each one with a reason, and the submitter is emailed either way.' },
  { icon: 'fa-solid fa-lock', title: 'Claim data encrypted', text: 'Claim amounts are stored encrypted in the database.' },
  { icon: 'fa-solid fa-chart-line', title: 'Claims beside the budget', text: 'Claims sit on the same project as budgets, purchasing and costs, so margin is visible while the job runs.' }
]
const checklist = [
  { need: 'Each claim builds on the last', how: 'Every claim records the cumulative amount to date. DeepTrack will not save a claim that is lower than the previous cumulative amount or higher than the contract sum.' },
  { need: 'Variations included', how: 'Variation orders to date are entered on each claim and carried onto the claim certificate.' },
  { need: 'Retention and GST', how: 'Retention and 9% GST are worked out on every claim; the certificate shows retention to date and previous retention.' },
  { need: 'Internal approval', how: 'Engineers submit, and a project manager or above approves or rejects with a reason before the claim is sent. Both outcomes are emailed to the person who submitted it.' },
  { need: 'Supporting documents', how: 'Measurement sheets, site photos and other back-up are attached to the claim, so the evidence stays with it.' },
  { need: 'Reporting by trade', how: 'Each claim can be tagged to a BCA workhead, so claimed value can be reported by trade across projects.' },
  { need: 'Room left to claim', how: 'Claims are raised against the customer PO, which shows as Active, Expired or Fully Claimed.' },
  { need: 'SOP Act dates', how: 'Recording the date a claim is served, the payment-response due date and the response.', early: true }
]
const guides = [
  { to: '/resources/progress-claims-singapore', title: 'Progress claims in Singapore' },
  { to: '/resources/sop-act-payment-claims-singapore', title: 'SOP Act payment claims and payment responses' },
  { to: '/resources/progress-claim-template-singapore', title: 'Progress claim template (Singapore)' },
  { to: '/resources/retention-sum-singapore', title: 'Retention sums in Singapore construction' },
  { to: '/resources/subcontractor-progress-claims-singapore', title: 'Assessing subcontractor progress claims' }
]
const faqs = [
  { q: 'What is progress claim software?', a: 'Software that prepares a contractor’s monthly progress claims from the contract and the work done to date, instead of a new spreadsheet each month. It carries forward previous claims, works out retention and GST, and produces the claim document to send to the main contractor or client.' },
  { q: 'Is DeepTrack for main contractors or subcontractors?', a: 'DeepTrack prepares the claims a contractor submits upward: a subcontractor or specialist trade claiming from the main contractor, or a main contractor claiming from the developer. It does not yet assess the claims your own subcontractors send you; our guide on assessing subcontractor progress claims explains how to check them.' },
  { q: 'How is a claim prepared in DeepTrack?', a: 'Each claim is built from a breakdown of works, with the cumulative percentage complete for each item. DeepTrack works out the value to date, deducts previous claims and retention, adds 9% GST and shows the amount due.' },
  { q: 'How are claims submitted and approved?', a: 'A site engineer or quantity surveyor submits the claim with its supporting documents. A project manager or above then approves it, attaching the final certificate, or rejects it with a reason. The person who submitted it is emailed either way.' },
  { q: 'Does it stop us claiming more than the contract sum?', a: 'Yes. DeepTrack will not save a claim whose cumulative amount is above the original contract sum or below the previous claim, so the running total cannot go wrong.' },
  { q: 'Can we see how much of the contract has been claimed?', a: 'Yes. Claims are raised against the customer PO, and each PO is tracked as Active, Expired or Fully Claimed, so you can see what is left to claim on each contract.' },
  { q: 'Does DeepTrack track SOP Act payment claims and responses?', a: 'Not yet. Recording the served date, the payment-response due date and the response is in early access. Today DeepTrack prepares the claim and certificate, and keeps the claim history per project.' },
  { q: 'How are retention and GST handled?', a: 'Retention is calculated from the percentage on the claim and 9% GST is applied. The certificate shows retention to date and the previous retention.' },
  { q: 'Can we send the claim in our own format?', a: 'Each claim produces a PDF Progress Claim Certificate. If the main contractor requires its own format, you can use DeepTrack’s figures to fill it.' },
  { q: 'Do claims connect to project costs?', a: 'Yes. Claims sit on the same project as budgets, purchase requests, invoices and timesheets, so you see claimed value against cost.' },
  { q: 'How is DeepTrack priced?', a: 'Pricing is shared on request. Book a demo or email admin@newhamtech.com.' }
]
</script>
