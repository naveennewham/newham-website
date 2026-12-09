<template>
  <IndiaProductPage
    app="deepassist" app-name="DeepAssist" path="/in/products/deepassist" category="AI assistant"
    eyebrow="DeepAssist · AI assistant · India"
    seo-title="AI Assistant for HR and Construction Documents — DeepAssist"
    seo-description="DeepAssist answers questions from your own DeepHR data and documents in plain language, reads drawings and tender documents, and exports charts, PDF and Excel. Read-only and scoped to your company."
    h1="Ask your HR data and project documents in plain language"
    lead="DeepAssist is the AI assistant inside CCorex. Ask about headcount, attendance, leave or payroll in DeepHR, search your documents in Deep Drive, or upload a drawing or tender document and ask about it. It only reads, and only your company’s data."
    :hero-points="['Answers from your DeepHR data', 'Searches documents in Deep Drive', 'Reads drawings and tender documents', 'Charts and PDF / Excel exports', 'Read-only, scoped to your company']"
    problems-title="The answer is in your data, but nobody has time to dig it out"
    problems-lead="A simple question from the MD turns into an afternoon of exports, filters and searching shared folders."
    :problems="problems"
    flow-title="How a question is answered"
    flow-lead="DeepAssist works inside the apps your company already uses, with the same access each user already has."
    :flow="flow" :groups="groups" :coming="coming" :faqs="faqs"
    cta-title="Ask DeepAssist about your own data"
    cta-lead="In a live demo we load sample HR data and documents and you ask the questions."
  >
    <template #hero>
      <figure class="rounded-3xl border border-white/10 bg-[#0b111c]/80 p-6 shadow-frame" aria-label="Example DeepAssist conversation">
        <figcaption class="flex items-center justify-between gap-3">
          <span class="flex items-center gap-3 text-sm font-semibold text-white">
            <span class="flex h-8 w-8 items-center justify-center rounded-lg bg-ai-gradient"><i class="fa-solid fa-wand-magic-sparkles text-sm" aria-hidden="true"></i></span>DeepAssist
          </span>
          <span class="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-ink-200">Sample data</span>
        </figcaption>
        <p class="ml-auto mt-5 w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-brand-600 px-4 py-2.5 text-sm text-white">How many people were absent at each site last week?</p>
        <div class="mt-4 max-w-[95%] rounded-2xl rounded-bl-sm bg-white/5 p-4 text-sm text-ink-100">
          <p>Absences last week (Mon–Sat), from approved attendance:</p>
          <ul class="mt-3 space-y-2">
            <li v-for="r in chat" :key="r.site" class="grid grid-cols-[110px_1fr_28px] items-center gap-3 text-xs">
              <span class="text-ink-300">{{ r.site }}</span>
              <span class="h-2 rounded-full bg-white/10"><span class="block h-2 rounded-full bg-cyan-400" :style="{ width: `${r.n * 8}%` }"></span></span>
              <span class="text-right font-semibold tabular-nums text-white">{{ r.n }}</span>
            </li>
          </ul>
          <div class="mt-4 flex flex-wrap gap-2 text-[11px]">
            <span class="rounded-full bg-white/10 px-2.5 py-1 text-ink-200"><i class="fa-solid fa-file-excel mr-1 text-emerald-400" aria-hidden="true"></i>Export to Excel</span>
            <span class="rounded-full bg-white/10 px-2.5 py-1 text-ink-200"><i class="fa-solid fa-file-pdf mr-1 text-rose-400" aria-hidden="true"></i>Export to PDF</span>
          </div>
        </div>
      </figure>
    </template>
  </IndiaProductPage>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'india' })
const chat = [{ site: 'Site office A', n: 6 }, { site: 'Workshop', n: 3 }, { site: 'Head office', n: 1 }]
const problems = [
  { icon: 'fa-solid fa-file-export', title: 'Export, filter, repeat', text: 'Every report means downloading data and building the same spreadsheet again.' },
  { icon: 'fa-solid fa-folder-tree', title: 'Lost in folders', text: 'The right drawing or letter is somewhere in a shared drive, under someone’s naming habit.' },
  { icon: 'fa-solid fa-file-pdf', title: 'Long tender documents', text: 'Finding one clause or quantity in a 300-page tender takes hours.' },
  { icon: 'fa-solid fa-user-clock', title: 'Waiting on one person', text: 'Only HR or the planner knows where the figure lives, so questions queue up.' }
]
const flow = [
  { title: 'Ask', text: 'Type a question, and attach a drawing or tender PDF if it helps.', icon: 'fa-regular fa-comment' },
  { title: 'Your access', text: 'DeepAssist uses only your company’s apps and what your role may see.', icon: 'fa-solid fa-user-shield' },
  { title: 'Reads', text: 'Looks up DeepHR records, Deep Drive files or the pages it needs.', icon: 'fa-solid fa-magnifying-glass' },
  { title: 'Answers', text: 'Text, a table or a chart.', icon: 'fa-solid fa-chart-column', ai: true },
  { title: 'Share', text: 'Export the answer to Excel or PDF.', icon: 'fa-solid fa-file-export' }
]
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
groups.push({ eyebrow: 'For each team', title: 'Questions people ask every week', items: [
  { icon: 'fa-solid fa-people-group', title: 'HR', text: '“Who is on leave next week?” “Leave balances for the site team.”' },
  { icon: 'fa-solid fa-user-tie', title: 'Management', text: '“Headcount by department, as a chart.” “Attendance trend for the last four weeks.”' },
  { icon: 'fa-solid fa-ruler-combined', title: 'Estimating and tenders', text: '“What does the tender say about payment terms?” “Summarise the scope in this document.”' }
] })
const coming = ['Questions on DeepPMS projects, budgets, orders and bills', 'Tamil and Hindi questions']
const faqs = [
  { q: 'What can DeepAssist answer?', a: 'Questions about your own DeepHR data (people, attendance, leave and payroll), documents stored in Deep Drive, and drawings or tender documents you upload. Answers can include charts and PDF or Excel exports.' },
  { q: 'Can DeepAssist change our data?', a: 'No. DeepAssist is read-only: it can look up and summarise your records but cannot create, edit or approve anything.' },
  { q: 'Who can see what?', a: 'DeepAssist only uses the apps your company has and your organisation’s own data, and follows each user’s access.' },
  { q: 'Does it work with DeepPMS?', a: 'Not yet. Questions on DeepPMS projects, budgets, orders and bills are on the roadmap.' },
  { q: 'How is DeepAssist priced?', a: 'Pricing is shared on request. Book a demo or email admin@newhamtech.com.' }
]
</script>
