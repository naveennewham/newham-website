<template>
  <IndiaProductPage
    app="deepassist" app-name="DeepAssist" path="/in/products/deepassist" category="AI assistant"
    eyebrow="DeepAssist · AI assistant · India"
    seo-title="AI Assistant for HR and Construction Documents — DeepAssist"
    seo-description="DeepAssist answers questions from your own DeepHR data and documents in plain language, reads drawings and tender documents, and exports charts, PDF and Excel. Read-only and scoped to your company."
    h1="Ask your HR data and project documents in plain language"
    lead="DeepAssist is the AI assistant inside CCorex. Ask about headcount, attendance, leave or payroll in DeepHR, search your documents in Deep Drive, or upload a drawing or tender document and ask about it. It only reads, and only your company’s data."
    :hero-points="['Answers from your DeepHR data', 'Searches documents in Deep Drive', 'Reads drawings and tender documents', 'Charts and PDF / Excel exports', 'Read-only, scoped to your company']"
    :groups="groups" :coming="coming" :faqs="faqs"
    cta-title="Ask DeepAssist about your own data"
    cta-lead="In a live demo we load sample HR data and documents and you ask the questions."
  />
</template>

<script setup lang="ts">
definePageMeta({ layout: 'india' })
const groups = [
  { eyebrow: 'What it does', title: 'Questions answered from your own records', items: [
    { icon: 'fa-solid fa-users', title: 'HR and payroll questions', text: 'Headcount, attendance, leave and payroll figures from DeepHR, for the people your role is allowed to see.' },
    { icon: 'fa-solid fa-folder-open', title: 'Document search', text: 'Find and read files stored in Deep Drive without opening folder after folder.' },
    { icon: 'fa-solid fa-compass-drafting', title: 'Drawings and tender documents', text: 'Upload a drawing set or tender document and ask about it; DeepAssist reads the pages it needs.' },
    { icon: 'fa-solid fa-chart-column', title: 'Charts and exports', text: 'Answers can come back as a chart, or as a PDF or Excel file to share.' },
    { icon: 'fa-solid fa-book-open', title: 'Company skills', text: 'Give DeepAssist your own instructions and reference documents, such as a company policy, so answers follow your way of working.' },
    { icon: 'fa-solid fa-lock', title: 'Read-only and private', text: 'DeepAssist cannot change records. It only sees the apps your company uses and your organisation’s data, and conversations are encrypted at rest.' }
  ] }
]
const coming = ['Questions on DeepPMS projects, budgets, orders and bills', 'Tamil and Hindi questions']
const faqs = [
  { q: 'What can DeepAssist answer?', a: 'Questions about your own DeepHR data (people, attendance, leave and payroll), documents stored in Deep Drive, and drawings or tender documents you upload. Answers can include charts and PDF or Excel exports.' },
  { q: 'Can DeepAssist change our data?', a: 'No. DeepAssist is read-only: it can look up and summarise your records but cannot create, edit or approve anything.' },
  { q: 'Who can see what?', a: 'DeepAssist only uses the apps your company has and your organisation’s own data, and follows each user’s access.' },
  { q: 'Does it work with DeepPMS?', a: 'Not yet. Questions on DeepPMS projects, budgets, orders and bills are on the roadmap.' },
  { q: 'How is DeepAssist priced?', a: 'Pricing is shared on request. Book a demo or email admin@newhamtech.com.' }
]
</script>
