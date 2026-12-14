<template>
  <div>
    <section class="relative overflow-hidden bg-hero text-white">
      <div class="bg-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true"></div>
      <div class="container-site relative pb-32 pt-16 lg:pt-20">
        <div class="max-w-3xl">
          <p class="eyebrow-dark">CCorex India · Book a live demo</p>
          <h1 class="h-display mt-5 text-white">See CCorex on your own project and payroll.</h1>
          <p class="lead-dark mt-6 max-w-2xl">A 30-minute live demo with our Chennai team, on your BOQ, bills or salary sheet. Tell us a little about your company and we will set it up.</p>
        </div>
      </div>
    </section>

    <section class="relative -mt-20 pb-20">
      <div class="container-site grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-start">
        <div class="card p-6 shadow-lift sm:p-8">
          <h2 class="text-2xl font-bold">Request a demo</h2>
          <p class="mt-1 text-sm text-ink-600">Fields marked <span class="text-rose-600" aria-hidden="true">*</span><span class="sr-only">with an asterisk</span> are required.</p>

          <div v-if="submitted" class="mt-6 rounded-xl border border-brand-200 bg-brand-50 p-5" role="status">
            <p class="flex items-center gap-2 font-semibold text-brand-800"><i class="fa-solid fa-circle-check" aria-hidden="true"></i>{{ viaEmail ? 'Almost done — please send the email' : 'Request received' }}</p>
            <p class="mt-2 text-sm text-ink-700">{{ viaEmail ? 'Your email app should have opened with your request. Press send and we will reply to arrange your demo.' : 'Thank you. We will reply by email to arrange your demo.' }} You can also write to <a :href="`mailto:${indiaCompany.email}`" class="font-semibold text-brand-700 underline">{{ indiaCompany.email }}</a>.</p>
          </div>

          <form v-else class="mt-6 grid gap-5 sm:grid-cols-2" novalidate @submit.prevent="handleSubmit">
            <input v-model="form.website_url" type="text" name="website_url" tabindex="-1" autocomplete="off" class="hidden" aria-hidden="true" />
            <div>
              <label for="name" class="label">Full name <span class="text-rose-600" aria-hidden="true">*</span></label>
              <input id="name" v-model.trim="form.name" type="text" autocomplete="name" class="input" :aria-invalid="!!errors.name" />
              <p v-if="errors.name" class="err">{{ errors.name }}</p>
            </div>
            <div>
              <label for="email" class="label">Work email <span class="text-rose-600" aria-hidden="true">*</span></label>
              <input id="email" v-model.trim="form.email" type="email" autocomplete="email" class="input" :aria-invalid="!!errors.email" />
              <p v-if="errors.email" class="err">{{ errors.email }}</p>
            </div>
            <div>
              <label for="company" class="label">Company <span class="text-rose-600" aria-hidden="true">*</span></label>
              <input id="company" v-model.trim="form.company" type="text" autocomplete="organization" class="input" :aria-invalid="!!errors.company" />
              <p v-if="errors.company" class="err">{{ errors.company }}</p>
            </div>
            <div>
              <label for="phone" class="label">Mobile / WhatsApp</label>
              <input id="phone" v-model.trim="form.phone" type="tel" autocomplete="tel" placeholder="+91" class="input" />
            </div>
            <div>
              <label for="city" class="label">City</label>
              <input id="city" v-model.trim="form.city" type="text" autocomplete="address-level2" class="input" />
            </div>
            <div>
              <label for="size" class="label">Company size</label>
              <select id="size" v-model="form.size" class="input"><option value="">Select</option><option v-for="s in sizes" :key="s">{{ s }}</option></select>
            </div>
            <fieldset class="sm:col-span-2">
              <legend class="label">Apps you are interested in</legend>
              <div class="grid gap-2 sm:grid-cols-2">
                <label v-for="a in appOptions" :key="a.slug" class="flex items-center gap-2.5 rounded-lg border border-ink-200 px-3 py-2 text-sm">
                  <input v-model="form.apps" type="checkbox" :value="a.label" class="h-4 w-4 accent-brand-700" /><UiAppIcon :app="a.slug" size="xs" />{{ a.label }}
                </label>
              </div>
            </fieldset>
            <div class="sm:col-span-2">
              <label for="message" class="label">What would you like to see?</label>
              <textarea id="message" v-model.trim="form.message" rows="4" class="input" placeholder="For example: how running bills are certified, or PF and ESI for site workers"></textarea>
            </div>
            <div class="sm:col-span-2">
              <label class="flex items-start gap-2.5 text-sm text-ink-700">
                <input v-model="form.consent" type="checkbox" class="mt-0.5 h-4 w-4 accent-brand-700" :aria-invalid="!!errors.consent" />
                <span>I agree that CCorex may use these details to contact me about my demo request, as described in the <NuxtLink to="/privacy" class="font-semibold text-brand-700 underline">privacy policy</NuxtLink>.</span>
              </label>
              <p v-if="errors.consent" class="err">{{ errors.consent }}</p>
            </div>
            <div class="sm:col-span-2"><button type="submit" class="btn-primary" :disabled="sending">{{ sending ? 'Sending…' : 'Request my demo' }}</button></div>
          </form>
        </div>

        <aside class="card p-6 sm:p-8">
          <h2 class="text-lg font-bold">What happens next</h2>
          <ol class="mt-4 space-y-4 text-sm text-ink-700">
            <li v-for="(s, i) in steps" :key="s"><span class="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand-700 text-xs font-bold text-white">{{ i + 1 }}</span>{{ s }}</li>
          </ol>
          <p class="mt-6 text-sm text-ink-600">{{ indiaCompany.name }}<br />{{ indiaCompany.address }}<br /><a :href="`mailto:${indiaCompany.email}`" class="font-semibold text-brand-700">{{ indiaCompany.email }}</a></p>
        </aside>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { indiaCompany } from '~/data/india'
definePageMeta({ layout: 'india' })
const sizes = ['1–20 employees', '21–50 employees', '51–200 employees', '201–500 employees', '500+ employees']
const appOptions = [
  { slug: 'deeppms', label: 'DeepPMS — project management' }, { slug: 'deephr', label: 'DeepHR — HR & payroll' },
  { slug: 'deepassist', label: 'DeepAssist — AI assistant' }, { slug: 'deep-drive', label: 'PDF Editor & Deep Drive — documents' }
]
const steps = ['We reply by email or WhatsApp to understand your work and agree a time.', 'A 30-minute live demo on the apps you chose, with examples close to your projects.', 'A recommended plan, onboarding approach and quote in rupees.']
const blank = () => ({ name: '', email: '', company: '', phone: '', city: '', size: '', apps: [] as string[], message: '', consent: false, website_url: '' })
const form = ref(blank())
const route = useRoute()
watch(() => route.query.app, (app) => {
  const a = appOptions.find((o) => o.slug === app)
  if (a && !form.value.apps.includes(a.label)) form.value.apps.push(a.label)
}, { immediate: true })
const errors = ref<Record<string, string>>({})
const submitted = ref(false)
const sending = ref(false)
const viaEmail = ref(false)
const { $track } = useNuxtApp()

function validate() {
  const e: Record<string, string> = {}
  if (!form.value.name) e.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email)) e.email = 'Please enter a valid work email.'
  if (!form.value.company) e.company = 'Please enter your company.'
  if (!form.value.consent) e.consent = 'Please agree so we can contact you.'
  errors.value = e
  return Object.keys(e).length === 0
}

async function handleSubmit() {
  if (!validate()) return
  sending.value = true
  const { city, ...rest } = form.value
  try {
    await $fetch('/api/lead', { method: 'POST', body: { ...rest, region: 'IN', when: city ? `City: ${city}` : undefined, form: 'demo_request', ...$track.attribution() } })
    $track.lead('demo_request')
    submitted.value = true
    return
  } catch {
    // fall through to email
  } finally {
    sending.value = false
  }
  const f = form.value
  const body = [`Name: ${f.name}`, `Work email: ${f.email}`, `Company: ${f.company}`, `Phone: ${f.phone || '-'}`, `City: ${f.city || '-'}`, `Company size: ${f.size || '-'}`, `Apps: ${f.apps.join(', ') || '-'}`, '', 'Message:', f.message || '-', '', 'Consent given: yes'].join('\n')
  window.location.href = `mailto:${indiaCompany.email}?subject=${encodeURIComponent(`CCorex India demo request — ${f.company}`)}&body=${encodeURIComponent(body)}`
  viaEmail.value = true
  submitted.value = true
}

const site = useRuntimeConfig().public.siteUrl as string
useSeoMeta({ title: 'Book a CCorex Demo in India', description: 'Book a 30-minute live demo of DeepPMS or DeepHR with the CCorex team in Chennai.', ogLocale: 'en_IN' })
useHead({ htmlAttrs: { lang: 'en-IN' }, link: [{ rel: 'canonical', href: `${site}/in/contact` }] })
</script>

<style scoped>
.label { @apply mb-1.5 block text-sm font-semibold text-ink-900; }
.input { @apply block w-full rounded-lg border border-ink-200 bg-white px-3.5 py-2.5 text-sm text-ink-900 placeholder:text-ink-400 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-100; }
.input[aria-invalid='true'] { @apply border-rose-400; }
.err { @apply mt-1.5 text-xs font-medium text-rose-600; }
:global(html.dark .input) { background-color: #0b171b; border-color: rgb(255 255 255 / .16); }
</style>
