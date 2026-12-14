<template>
  <ServiceLanding
    path="/fssd-submission-services"
    seo-title="FSSD submission drawings & SCDF fire safety plans, Singapore"
    seo-description="FSSD submission support in Singapore: SCDF fire protection plans, sprinkler and hydraulic calculations, and replies to SCDF comments, with QP/PE endorsement coordinated."
    eyebrow="FSSD submission · SCDF · Singapore"
    title="FSSD submission drawings and SCDF fire safety plans"
    lead="We prepare the fire protection plans, calculations and reports for your SCDF (FSSD) submission, and the amended drawings when SCDF comes back with comments. The submission itself is made by your Qualified Person; where you need one, we coordinate a Singapore-registered PE."
    cta="Send us the drawings to scope"
    quick-book="SCDF / FSSD submission drawings"
    :chips="['SCDF Fire Code', 'SS CP 52', 'SS 645', 'CORENET X']"
    lottie="/lottie/blueprint.json"
    lottie-label="Illustration of an engineer drawing a blueprint"
    problem-eyebrow="Why FSSD submissions stall"
    problem-title="Plans wait, comments come back, the TFP date slips"
    :problems="problems"
    scope-eyebrow="What we prepare"
    scope-title="The fire protection part of the submission, ready for your QP"
    scope-lead="Drawings and reports are prepared to the SCDF Fire Code and its referenced standards, in the format your QP submits."
    :scope="scope"
    :note="note"
    steps-title="From your drawings to a submission-ready package"
    :steps="steps"
    :related="related"
    faq-title="FSSD submission questions"
    :faqs="faqs"
    cta-title="Have an SCDF submission coming up?"
    cta-lead="Send the architectural drawings and your submission date. We will confirm the systems in scope, the deliverables and when we can hand them over."
    service-name="FSSD submission drawings and SCDF fire safety plans"
    service-type="Fire protection engineering design"
  />
</template>

<script setup lang="ts">
const problems = [
  { icon: 'fa-solid fa-hourglass-half', title: 'Plans are on the critical path', text: 'Works that need plan approval cannot start until SCDF approves, so late fire protection drawings hold up the whole programme.' },
  { icon: 'fa-solid fa-comments', title: 'Comments mean resubmission', text: 'Each SCDF comment needs amended plans and a reply. Without a designer free to turn them round, a few comments can cost weeks.' },
  { icon: 'fa-solid fa-route', title: 'Two submission routes', text: 'Larger new projects now go through CORENET X while others stay on CORENET e-Submission, and the drawing requirements differ.' }
]

const scope = [
  { icon: 'fa-solid fa-shower', title: 'Sprinkler plans and riser diagrams', text: 'Layouts, head spacing, zoning and riser schematics to SS CP 52 for the hazard classes in the building.' },
  { icon: 'fa-solid fa-square-root-variable', title: 'Hydraulic calculations', text: 'Remote-area calculations, demand against supply and pump duty, in a report the reviewer can follow.' },
  { icon: 'fa-solid fa-bell', title: 'Fire alarm layouts', text: 'Detector and call point layouts, zoning and cause-and-effect to SS 645.' },
  { icon: 'fa-solid fa-arrows-up-down', title: 'Risers, hose reels and hydrants', text: 'Wet and dry riser, hose reel and hydrant layouts with landing valve and breeching inlet positions.' },
  { icon: 'fa-solid fa-layer-group', title: 'Plans in submission format', text: 'Floor layouts, the overall system schematic with sizes and capacities, sections and the colour scheme SCDF asks for, in AutoCAD or Revit.' },
  { icon: 'fa-solid fa-pen-ruler', title: 'Replies to SCDF comments', text: 'Amended drawings and calculation updates for each round of comments, and amendment plans for changes on site.' }
]

const note = { icon: 'fa-solid fa-stamp', title: 'Who submits', text: 'SCDF plans are submitted by the project’s Qualified Person. Newham prepares the fire protection drawings and calculations; where you do not have an M&E QP, we coordinate review and endorsement by a Singapore-registered Professional Engineer, quoted separately.' }

const steps = [
  { title: 'Share the drawings', text: 'Architectural plans, the building use, any SCDF consultation or waiver already made, and your submission date.' },
  { title: 'Scope and quote', text: 'Systems, deliverables, submission route and timeline confirmed in writing.' },
  { title: 'Design and draw', text: 'Plans, calculations and reports prepared for your QP to submit.' },
  { title: 'Comments and amendments', text: 'We prepare amended plans for SCDF comments, for the rounds agreed in the scope.' }
]

const related = [
  { to: '/guides/scdf-fire-safety-plan-submission', eyebrow: 'Guide', title: 'FSSD submission guide', text: 'Who submits SCDF fire safety plans, what the M&E side prepares, and the route to TFP and FSC.', cta: 'Read the guide' },
  { to: '/fire-protection-design', eyebrow: 'Full design', title: 'Fire protection design services', text: 'Sprinkler, fire alarm, pump, riser and gas suppression design for M&E contractors and consultants.', cta: 'Fire protection design' },
  { to: '/sprinkler-hydraulic-calculation-services', eyebrow: 'Just the calculations?', title: 'Sprinkler hydraulic calculations', text: 'Calculations and a submission-ready report for your own sprinkler layout.', cta: 'Hydraulic calculations' },
  { to: '/guides/wet-and-dry-riser-requirements-singapore', eyebrow: 'Guide', title: 'Wet and dry riser requirements', text: 'When the SCDF Fire Code requires a dry or wet rising main, and the landing valve and breeching inlet rules.', cta: 'Read the guide' }
]

const faqs = [
  { q: 'What is an FSSD submission?', a: 'FSSD is SCDF’s Fire Safety and Shelter Department. An FSSD submission is the fire safety plan submission to SCDF that the project’s Qualified Person makes before works that need plan approval start.' },
  { q: 'Can Newham submit the plans to SCDF for us?', a: 'The submission is made by the project’s Qualified Person. We prepare the fire protection plans, calculations and reports, and where you need an M&E QP we coordinate a Singapore-registered Professional Engineer, quoted separately.' },
  { q: 'Do you handle SCDF comments and resubmissions?', a: 'Yes. We prepare amended drawings and calculations for each round of comments within the agreed scope, and amendment plans when changes on site affect fire safety.' },
  { q: 'Do you work on CORENET X projects?', a: 'Yes. We prepare drawings for both CORENET e-Submission and CORENET X projects. Which route applies depends on the project; our FSSD guide explains the current rules.' },
  { q: 'What do you need to start?', a: 'The architectural drawings, the building use and occupancy, any SCDF consultation or waiver already made, water supply information for hydraulic calculations, and your submission date.' },
  { q: 'How is it priced?', a: 'Per deliverable, such as a submission package, or as part of a monthly retainer, with the rounds of SCDF comments covered agreed up front. PE endorsement, where needed, is quoted separately. Billing is in SGD.' }
]
</script>
