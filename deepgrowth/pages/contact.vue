<template>
  <div>
    <!-- Declared for Netlify Forms (a static copy of the fields); the real form posts to /api/lead. -->
    <form name="enquiry" data-netlify="true" netlify-honeypot="website_url" hidden aria-hidden="true"><input name="form-name" /><input name="form" /><input name="site" /><input name="name" /><input name="email" /><input name="company" /><input name="phone" /><input name="apps" /><input name="when" /><textarea name="message"></textarea><input name="website_url" /></form>

    <section class="relative overflow-hidden bg-hero text-white">
      <div class="bg-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true"></div>
      <div class="container-site relative py-16 lg:py-20">
        <p class="eyebrow-dark">Contact</p>
        <h1 class="h-display mt-4 max-w-3xl text-white">Book a discovery call</h1>
        <p class="lead-dark mt-6 max-w-2xl">Tell us a little about your business. We reply within one working day to set up a 30-minute call.</p>
      </div>
    </section>

    <section class="section">
      <div class="container-site grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <div class="card sm:p-8">
          <div v-if="sent" role="status" class="py-10 text-center">
            <span class="icon-tile mx-auto h-14 w-14 text-xl"><i class="fa-solid fa-check" aria-hidden="true"></i></span>
            <h2 class="mt-5 text-2xl font-bold">Thank you. We have your enquiry.</h2>
            <p class="mt-2 text-ink-600">We will reply within one working day.</p>
          </div>
          <form v-else class="grid gap-5 sm:grid-cols-2" novalidate @submit.prevent="submit">
            <div>
              <label class="field-label" for="c-name">Name</label>
              <input id="c-name" v-model.trim="form.name" class="field" type="text" autocomplete="name" required />
            </div>
            <div>
              <label class="field-label" for="c-email">Work email</label>
              <input id="c-email" v-model.trim="form.email" class="field" type="email" autocomplete="email" required />
            </div>
            <div>
              <label class="field-label" for="c-company">Company</label>
              <input id="c-company" v-model.trim="form.company" class="field" type="text" autocomplete="organization" />
            </div>
            <div>
              <label class="field-label" for="c-phone">Phone or WhatsApp <span class="font-normal text-ink-500">(optional)</span></label>
              <input id="c-phone" v-model.trim="form.phone" class="field" type="tel" autocomplete="tel" />
            </div>
            <div class="sm:col-span-2">
              <label class="field-label" for="c-site">Current website <span class="font-normal text-ink-500">(optional)</span></label>
              <input id="c-site" v-model.trim="form.when" class="field" type="text" inputmode="url" placeholder="yourcompany.com" />
            </div>
            <fieldset class="sm:col-span-2">
              <legend class="field-label">What do you need?</legend>
              <div class="mt-1 grid gap-2 sm:grid-cols-3">
                <label v-for="s in services" :key="s.slug" class="flex cursor-pointer items-center gap-2.5 rounded-lg border border-ink-200 px-3 py-2.5 text-sm text-ink-800 has-[:checked]:border-brand-600 has-[:checked]:bg-brand-50">
                  <input v-model="form.apps" type="checkbox" :value="s.name" class="h-4 w-4 accent-brand-700" />{{ s.name }}
                </label>
              </div>
            </fieldset>
            <div class="sm:col-span-2">
              <label class="field-label" for="c-msg">What would you like more of?</label>
              <textarea id="c-msg" v-model.trim="form.message" class="field" rows="4" placeholder="For example: more enquiries for a service, a new website, better search visibility."></textarea>
            </div>
            <!-- Honeypot: hidden from people, filled by bots. -->
            <div class="hidden" aria-hidden="true"><label>Leave this empty <input v-model="form.website_url" type="text" tabindex="-1" autocomplete="off" /></label></div>
            <label class="flex items-start gap-3 text-sm text-ink-700 sm:col-span-2">
              <input v-model="form.consent" type="checkbox" class="mt-0.5 h-5 w-5 shrink-0 accent-brand-700" required />
              <span>I agree that Newham may contact me about this enquiry. See the <NuxtLink to="/privacy" class="font-semibold text-brand-700 underline underline-offset-2">privacy policy</NuxtLink>.</span>
            </label>
            <p v-if="error" role="alert" class="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 sm:col-span-2">{{ error }}</p>
            <div class="sm:col-span-2">
              <button type="submit" class="btn-primary" :disabled="sending">{{ sending ? 'Sending…' : 'Send enquiry' }} <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i></button>
            </div>
          </form>
        </div>

        <aside class="space-y-6">
          <div class="card">
            <h2 class="text-lg font-bold">Talk to us directly</h2>
            <ul class="mt-4 space-y-3 text-sm">
              <li class="flex items-center gap-3"><i class="fa-solid fa-envelope w-4 text-brand-600" aria-hidden="true"></i><a href="mailto:admin@newhamtech.com" class="font-semibold text-ink-900 hover:text-brand-700">admin@newhamtech.com</a></li>
              <li class="flex items-center gap-3"><i class="fa-solid fa-phone w-4 text-brand-600" aria-hidden="true"></i><a href="tel:+6587848588" class="font-semibold text-ink-900 hover:text-brand-700">+65 8784 8588</a></li>
            </ul>
          </div>
          <div class="card">
            <h2 class="text-lg font-bold">What happens next</h2>
            <ol class="mt-4 space-y-3 text-sm text-ink-700">
              <li v-for="(n, i) in next" :key="n" class="flex gap-3"><span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-50 text-xs font-bold text-brand-700">{{ i + 1 }}</span>{{ n }}</li>
            </ol>
          </div>
        </aside>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { services, serviceBySlug } from '~/data/services'

const { $track } = useNuxtApp()
const config = useRuntimeConfig()
const form = ref({ name: '', email: '', company: '', phone: '', when: '', apps: [] as string[], message: '', consent: false, website_url: '' })
// Links such as /contact?service=ai-marketing tick that service, so the enquiry says which page sent it.
const preset = serviceBySlug(String(useRoute().query.service ?? ''))
onMounted(() => { if (preset && !form.value.apps.includes(preset.name)) form.value.apps.push(preset.name) })
const sending = ref(false)
const sent = ref(false)
const error = ref('')
const next = ['We reply within one working day to agree a time.', 'A 30-minute call about your business and your buyers.', 'We review your site and marketing and send a scope.']

async function submit() {
  error.value = ''
  if (!form.value.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email)) { error.value = 'Please enter your name and a valid email.'; return }
  if (!form.value.consent) { error.value = 'Please tick the box so we can contact you.'; return }
  sending.value = true
  try {
    // "when" carries the current website, labelled so it reads clearly in the enquiry.
    const when = form.value.when ? `Current website: ${form.value.when}` : undefined
    await $fetch('/api/lead', { method: 'POST', body: { ...form.value, when, form: 'contact', ...$track.attribution() } })
    $track.lead('contact')
    sent.value = true
  } catch (e) {
    const msg = (e as { data?: { statusMessage?: string } })?.data?.statusMessage
    error.value = msg || 'Your enquiry could not be sent. Please email admin@newhamtech.com.'
  } finally { sending.value = false }
}

useSeoMeta({
  title: 'Contact DeepGrowth: book a discovery call',
  description: 'Book a 30-minute discovery call with DeepGrowth by Newham about your website, AI marketing and lead generation. We reply within one working day.',
  ogTitle: 'Book a discovery call | DeepGrowth',
  ogDescription: 'Tell us about your business. We reply within one working day to set up a 30-minute call.'
})
useHead({ link: [{ rel: 'canonical', href: `${config.public.siteUrl}/contact` }] })
</script>
