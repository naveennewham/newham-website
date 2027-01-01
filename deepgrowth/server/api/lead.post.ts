// DeepGrowth website enquiries → Markaiting CRM. Runs on the server, so the
// ingest secret never reaches the browser. First-touch attribution comes from the
// mk_ft cookie, which exists only if the visitor accepted marketing cookies.
// Optionally also forwards the raw form to a legacy webhook (email notifications).

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const str = (v: unknown, max = 500) => (typeof v === 'string' ? v.trim().slice(0, max) : undefined) || undefined

// "21–50 employees" → 35, so lead scoring can compare it with the target company size.
function employees(size?: string) {
  const n = (size ?? '').match(/\d+/g)?.map(Number) ?? []
  if (!n.length) return undefined
  return n.length > 1 ? Math.round((n[0]! + n[1]!) / 2) : n[0]
}

export default defineEventHandler(async (event) => {
  const cfg = useRuntimeConfig(event) as unknown as {
    markaitingUrl?: string; markaitingLeadSecret?: string; markaitingWorkspace?: string; legacyLeadWebhook?: string; netlifyFormsUrl?: string; public: { siteUrl?: string }
  }
  const body = (await readBody<Record<string, unknown>>(event).catch(() => null)) ?? {}

  // Honeypot: real visitors never see or fill this field.
  if (str(body.website_url)) return { ok: true }
  const name = str(body.name, 200)
  const email = str(body.email, 320)
  if (!name || !email || !EMAIL.test(email)) throw createError({ statusCode: 400, statusMessage: 'Please enter your name and a valid email.' })
  if (body.consent !== true) throw createError({ statusCode: 400, statusMessage: 'Please agree so we can contact you.' })

  let firstTouch: Record<string, unknown> = {}
  try { firstTouch = JSON.parse(getCookie(event, 'mk_ft') ?? '{}') } catch { firstTouch = {} }
  const form = str(body.form, 60) ?? 'contact'
  const site = new URL(cfg.public.siteUrl ?? 'https://deepgrowth.newhamtech.com').hostname
  const lead = {
    name, email,
    mobile: str(body.phone, 50),
    designation: str(body.role, 200),
    companyName: str(body.company, 300),
    employees: employees(str(body.size, 60)),
    message: [str(body.subject, 200), str(body.message, 5000), Array.isArray(body.apps) && body.apps.length ? `Services: ${body.apps.map(String).join(', ')}` : '', str(body.when, 200)].filter(Boolean).join('\n\n') || undefined,
    form,
    product: Array.isArray(body.apps) && body.apps.length === 1 ? String(body.apps[0]).split(' —')[0] : undefined,
    consent: { status: 'given' as const, source: `${site} ${form} form` },
    touch: {
      landingPage: str(firstTouch.landingPage, 2000), referrer: str(firstTouch.referrer, 2000),
      utm: (firstTouch.utm as Record<string, string> | undefined) ?? {}, clickIds: (firstTouch.clickIds as Record<string, string> | undefined) ?? {},
    },
    pagesViewed: Array.isArray(body.pagesViewed) ? body.pagesViewed.slice(-50).map((p) => String(p).slice(0, 300)) : [],
    // Self-reported source, GA client id (joins the lead to GA sessions) and our own test enquiries.
    // Markaiting ignores fields it does not know yet.
    heardAbout: str(body.heardAbout, 60),
    gaClientId: typeof body.gaClientId === 'string' && /^\d{1,20}\.\d{1,20}$/.test(body.gaClientId) ? body.gaClientId : undefined,
    internal: body.internal === true ? true : undefined,
  }

  const sends: Promise<unknown>[] = []
  if (cfg.markaitingUrl && cfg.markaitingLeadSecret) {
    sends.push($fetch(`${cfg.markaitingUrl.replace(/\/$/, '')}/api/public/lead`, {
      method: 'POST',
      headers: { authorization: `Bearer ${cfg.markaitingLeadSecret}` },
      body: { workspace: cfg.markaitingWorkspace || 'deepgrowth', lead },
      timeout: 10_000,
    }))
  }
  if (cfg.legacyLeadWebhook) {
    sends.push($fetch(cfg.legacyLeadWebhook, { method: 'POST', body: { ...body, pagesViewed: undefined, gaClientId: undefined, internal: undefined }, timeout: 10_000 }))
  }
  // Netlify Forms keeps a copy of every enquiry and emails it (notifications under Netlify → Forms).
  // The "enquiry" form is declared in pages/contact.vue so Netlify detects it at deploy.
  if (cfg.netlifyFormsUrl) {
    const fields: Record<string, string> = { 'form-name': 'enquiry', form, site }
    for (const [k, v] of Object.entries(body)) {
      if (['form', 'pagesViewed', 'website_url', 'consent', 'gaClientId', 'internal', 'region'].includes(k)) continue
      const s = Array.isArray(v) ? v.map(String).join(', ') : typeof v === 'string' ? v : undefined
      if (s) fields[k] = s.slice(0, 5000)
    }
    sends.push($fetch(cfg.netlifyFormsUrl, { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(fields).toString(), timeout: 10_000 }))
  }
  if (!sends.length) console.error(JSON.stringify({ msg: 'lead not delivered: no destination configured (set NUXT_MARKAITING_LEAD_SECRET)' }))
  if (!sends.length) throw createError({ statusCode: 503, statusMessage: `Sorry, we could not send your enquiry just now. Please email admin@newhamtech.com or call +65 8784 8588 and we will reply within one working day.` })

  const results = await Promise.allSettled(sends)
  const failed = results.filter((r) => r.status === 'rejected') as PromiseRejectedResult[]
  for (const f of failed) console.error(JSON.stringify({ msg: 'lead forward failed', error: String(f.reason).slice(0, 300) }))
  // Delivered if at least one destination took it.
  if (failed.length === results.length) throw createError({ statusCode: 502, statusMessage: `Sorry, your enquiry could not be sent. Please email admin@newhamtech.com or call +65 8784 8588 and we will reply within one working day.` })
  return { ok: true }
})
