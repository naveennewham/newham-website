# DeepGrowth site (deepgrowth.newhamtech.com, own domain later)

The address is set in one place: `SITE_URL` in `nuxt.config.ts` (plus `DEEPGROWTH_URL` in `../newham-website/data/deepgrowth.ts`, the route in `wrangler.toml` and the links in `public/llms.txt`). To move to a new domain, change those four and redeploy; 301 the subdomain to the new domain.

Marketing site for DeepGrowth, Newham's website + AI marketing + lead generation package.
Built on the same foundation as `../ccorex` (Nuxt 3, Tailwind, the tokens in `../DESIGN_SYSTEM.md`).

## Run locally

```
npm install        # the first install ends with an icons error if assets/css/icons.css is missing: run `npm run icons`, then `npx nuxt prepare`
npm run dev:host   # http://127.0.0.1:3200
npm run build      # prerenders every page to static HTML
```

From `../newham-website`, `npm run dev:deepgrowth` starts this site too.

## Where things are

- `data/services.ts` — the three services (Website development, AI marketing, Lead generation). The home page, navbar, footer, `/services/<slug>` pages and the sitemap all read it.
- `data/guides.ts`, `data/industries.ts`, `data/locations.ts` — the guides (`/guides/<slug>`), industry pages (`/industries/<slug>`) and location pages (`/singapore`, `/chennai`). Add an entry and the page, footer link and sitemap entry follow.
- `plugins/schema.ts`, `plugins/breadcrumbs.ts` — structured data on every page (organisation, website, breadcrumbs). `public/llms.txt` is the plain-language summary for AI systems: update it when services or guides change.
- `components/BrandLogo.vue` — the logo (bars above a line, roots below it) and wordmark.
- `scripts/make-icons.py` — redraws the favicon PNG/ICO files and the share image (`public/images/og-deepgrowth.jpg`).
- `npm run icons` — rebuilds the Font Awesome subset after using a new `fa-*` class (the build fails if one is missing).

## Before going live

- **Enquiries:** `/api/lead` answers 503 until a destination is set: `NUXT_MARKAITING_URL` + `NUXT_MARKAITING_LEAD_SECRET` (workspace `deepgrowth`), or `NUXT_LEGACY_LEAD_WEBHOOK`. On Netlify, Netlify Forms also receives a copy.
- **Analytics:** `gaId`, `clarityId`, `apolloAppId` in `nuxt.config.ts` are empty. Nothing loads until they are set (and the visitor consents). Update `pages/privacy.vue` to name the providers you switch on.
- **Hosting:** Cloudflare Workers, like ccorex.com (`wrangler.toml`, worker `deepgrowth-site`). Build `NITRO_PRESET=cloudflare_module npm run build`, deploy `CI=true npx wrangler deploy`. The worker lives in the account that holds the newhamtech.com zone and serves `deepgrowth.newhamtech.com` as a custom domain (`routes` in `wrangler.toml`). `netlify.toml` and `vercel.json` are kept as alternatives.
- **Enquiry destination:** the Markaiting workspace `deepgrowth` (AI_Marketing_Tool/markaiting/workspaces/deepgrowth.yaml, loaded with `pnpm seed:remote`). The URL and workspace are in `wrangler.toml`; the owner sets the secret with `npx wrangler secret put NUXT_MARKAITING_LEAD_SECRET`.
- **Content:** service details, the process and the FAQ are a first draft. Follow the content rules in `../DESIGN_SYSTEM.md`: no invented results, clients or prices.
