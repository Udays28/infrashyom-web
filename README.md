# Infrashyom — corporate website

Source for **ishyom.com**, the website of Infrashyom Nexus Pvt. Ltd.

**Stack:** Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS 4 · Motion · Lucide · Zod

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production build
```

## Where things live

| What | File |
|---|---|
| Company facts (email, phone, address, socials, CIN) | `src/content/site.ts` |
| Services | `src/content/services.ts` |
| Products (FlowTrack, Trackify, Vendooos, SportBuzz) | `src/content/products.ts` |
| Portfolio / case studies | `src/content/projects.ts` + screenshots in `public/work/` |
| Team, industries, process, values, tech stack, testimonials | `src/content/company.ts` |
| Design tokens (colours, type) | `src/app/globals.css` |
| Contact form logic | `src/app/contact/actions.ts`, `src/lib/enquiry.ts` |

**To add a leader:** add an entry to `team` in `src/content/company.ts` (set `leadership: true`), put the photo in `public/team/`, and set `photo: "/team/name.jpg"`. Fields left `null` are simply not shown.

**To add a case study:** add an entry to `projects` and two screenshots: `public/work/<slug>.png` (1440×900) and `public/work/<slug>-mobile.png` (390×844). Pages, sitemap and filters update automatically.

**Testimonials:** the section stays hidden until `testimonials` in `company.ts` has entries. Add only real, approved quotes.

Search the code for `TODO(confirm)` to find every place still waiting on company information.

## Contact form

The form validates on the server (Zod), with a honeypot field and a basic rate limit. Copy `.env.example` to `.env.local` and configure at least one delivery method (they can be combined):

- **Google Sheet (recommended):** set `GOOGLE_SHEETS_WEBHOOK_URL` and `GOOGLE_SHEETS_SECRET`. Each enquiry becomes a row, and the script can also email you. Setup takes about 5 minutes: see [docs/google-sheets-setup.md](docs/google-sheets-setup.md).
- **Resend:** set `RESEND_API_KEY` (and verify `ishyom.com` in Resend). Enquiries go to `CONTACT_TO_EMAIL`, with reply-to set to the visitor's email.
- **Webhook:** set `CONTACT_WEBHOOK_URL` to forward JSON to Zapier, Make, Slack, etc.

With none configured, development logs enquiries to the console. Production shows a friendly error with the email address and phone number.

## Deploy (Vercel recommended)

1. Push this folder to a GitHub repository.
2. Import it at vercel.com → New Project (the framework is auto-detected).
3. Add the environment variables from `.env.example`.
4. Add the domains `ishyom.com` and `www.ishyom.com` under Project → Domains, then update DNS at your registrar as Vercel instructs.
5. After going live, submit `https://www.ishyom.com/sitemap.xml` in Google Search Console and create or update the Google Business Profile.

It also runs on any Node 20+ host with `npm run build && npm start`.

## SEO included

- Per-page titles, descriptions and canonical URLs, plus Open Graph and Twitter cards (with a generated OG image)
- JSON-LD structured data: Organization, BreadcrumbList, Service, SoftwareApplication, CreativeWork
- `sitemap.xml` and `robots.txt` generated from the content files
- Static pre-rendering, so search engines see full HTML
- Analytics-ready: set `NEXT_PUBLIC_GA_ID` or `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`
