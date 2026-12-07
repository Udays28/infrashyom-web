# Infrashyom — Phase 1 Discovery Report

_Prepared 7 Dec 2026. Every finding is tagged:_ **[V] Verified** (seen on a live site) · **[I] Inferred** (reasoned from evidence, needs confirming) · **[C] Needs confirmation from you**.

---

## 1. What we know about Infrashyom

> **Updated after your reply:** the current site is **https://www.ishyom.com** (brand "iShyom" / "Infra Shyom"). The legal name you gave is **Infrashyom Nexus Pvt. Ltd.**

| Item | Status | Finding |
|---|---|---|
| Legal name | [C→V by you] | **Infrashyom Nexus Pvt. Ltd.** (per you). Not yet found in public registry results, so please send the CIN for schema markup and the footer. |
| Brand names in use | [V] | **Decided: public brand "Infrashyom"** (one word), domain **ishyom.com**, legal entity "Infrashyom Nexus Pvt. Ltd." The current site mixes "iShyom" and "Infra Shyom"; the new site uses "Infrashyom" everywhere in its copy. |
| Current website | [V] | ishyom.com: Next.js, Inter font, black theme. Pages: Home, Portfolio, About, Contact, Login/Signup. It throws a React hydration error (#418) on every page, and the "Services" nav item links to `#`. |
| Contact | [V] | support@ishyom.com · +91 94251 46972 · Indore, Madhya Pradesh |
| Social | [V] | [Instagram @infrashyom](https://www.instagram.com/infrashyom/) · [X @InfraShyom](https://x.com/InfraShyom) · [LinkedIn /company/infrashyom](https://www.linkedin.com/company/infrashyom) |
| Team (as listed on ishyom.com/about) | [V] | **Uday Sharma**, Founder & CEO (shown as "Uday Shamra", a typo) · **Divyanh Sharma**, Director · **Aryan Tyagi**, Lead Developer & Designer · **Manish Sharma**, Project Manager · **Deepesh Arya**, Creative Head. No photos, bios or LinkedIn links. A third-party profile (RocketReach) separately lists Aryan Tyagi at "Infrashyom Nexus" in 2025. |
| Services claimed | [V] | Web development, app development (React Native / Flutter / Swift), UI/UX, video editing, digital marketing, e-commerce (Shopify / WooCommerce), branding, multilingual sites |
| Claims we need to verify before reuse | [C] | "Founded in 2018" vs "5+ years"; "100+ projects", "50+ clients", "12 team members". The 2018 date conflicts with a Pvt Ltd that appears new. |
| ⚠️ Placeholder content on the live site | [V] | The homepage and /portfolio projects (crypto trading platform, AI content generator, banking app, LMS…) and the 5 testimonials ("Rahul Sharma, Digital Solutions", etc.) look like **template filler**: none of them match the real client work. The hero also shows a "Kokonut UI" image (a UI-kit name). **None of this will be carried over.** |
| Link to client work | [V] | lakecityhospital.in emails go to `infrashyom@gmail.com`. v4uproduction.com shows OMS, sports and clinic-booking work matching your products. |
| Business model | [I] | A services studio based in Indore, building websites and stores for SMBs, plus custom operations software (FlowTrack, Trackify, Vendooos, SportBuzz). |

**Bottom line:** the real assets (actual client sites, four products, a named team) are stronger than what ishyom.com shows today. The new site should replace the template filler with this verified work.

---

## 2. Project-by-project analysis

### 2.1 Lake City Hospital — https://lakecityhospital.in/
- **Industry:** Healthcare, a super-speciality surgical hospital [V]
- **Location:** B-27, Kasturba Nagar, near Chetak Bridge, Bhopal, MP 462011 [V]
- **Pages:** Home, About (Story / Vision / Mission / Values), Departments (Cancer Surgery, Plastic & Reconstructive, Paediatric Surgery, Gynaecology), Doctors, Gallery, Blogs, Contact, "Book Appointment" [V]
- **Functionality:** appointment request form (department, doctor, time slot), 9 doctor profiles with timings, Google-reviews widget (Trustindex), FAQ, health-video section, 24/7 emergency and OPD hours [V]
- **Stack:** WordPress (wp-content paths) with an Elementor/ElementsKit-style build [V/I]
- **Footer credit:** "Made With ❤ by **Healershype**" (links to Instagram) [V] → **[C] What is the relationship between Healershype and Infrashyom?**
- ⚠️ **Issues to raise with the client:**
  - The email link sends patient emails to `infrashyom@gmail.com`, not the hospital's address.
  - The phone link dials `+91 7554148395`, but the visible number is `+91 95229 69980`.
  - The social icons link to `#` placeholders.
- **Portfolio angle:** "Patient-first digital presence for a multi-speciality surgical hospital, with department pages, doctor discovery and online appointment requests."

### 2.2 LifeSpring Mother & Cardiac Care (Dr. Sonil Srivastava) — https://lifespringbhopal.com/
- **Industry:** Healthcare, women's health, IVF, gynaecology and obstetrics [V]
- **Location:** E-3/148, Arera Colony, Bhopal, MP 462016 [V]
- **Note:** The site spells the name **"Srivastava"**, and one review spells it "Shrivastava". Your brief says "Shrivastav". We will use the site's spelling unless told otherwise. [C]
- **Pages:** Home, About, Services, Gallery, Doctors, Blogs, Contact, Book Appointment [V]
- **Functionality:** hero carousel (painless delivery, 3D laparoscopy), doctor profile, 8 clinical-service cards, Google review testimonials, animated stat counters, appointment CTA [V]
- **Stack:** React single-page app built with Vite, with Tailwind loaded from `cdn.tailwindcss.com` [V]
- **Observations:** The stat counters render as "0+ / 0% / 0 Yrs" until animated, so search engines see zeros. The Tailwind CDN is a development build, not meant for production. The page is rendered client-side, so non-JS crawlers see only the `<title>`. These are **SEO and performance fixes we could offer.**
- **Matches:** This fits the **"Doctor Portfolios & Automated Clinical Booking Suite"** described on v4uproduction.com (real-time slots, admin panel) [I]. Please confirm the admin and booking features exist.

### 2.3 Mumma's Cart — https://mummascart.in/
- **Industry:** Food e-commerce: homemade-style Indian pickles, laddus and flours (atta) [V]. Your brief lists it as "e-commerce and retail", but **food / D2C** is more precise.
- **Stack:** Shopify [V]
- **Functionality:** catalogue, cart, customer login, sale pricing, contact form, newsletter, full policy pages [V]
- **Footer credit:** none [V]
- [C] Was this a theme setup, a custom theme, product/catalogue onboarding, or branding?

### 2.4 Let's Box It — https://letsboxit.in/
- **Industry:** Packaging e-commerce, B2B and B2C (bakery boxes, food packaging, paper bags, custom-logo printing) [V]
- **Stack:** Shopify ("Powered by Shopify") [V]
- **Functionality:** mega-menu catalogue, product options/variants, cart and checkout, free-shipping threshold banner, a "send your logo" WhatsApp flow for custom printing (MOQ 100) [V]
- **Observation:** The Bakery Boxes collection uses the URL slug `/collections/test`. That's a small fix worth suggesting.

### 2.5 The Tohfa Belle — https://thetohfabelle.com/
- **Industry:** Corporate gifting (B2B), selling branded diaries, tumblers, pens and hampers with logo embossing; positioned for 50 to 5,000-unit orders [V]
- **Stack:** Shopify [V]
- **Functionality:** catalogue, cart, accounts, contact form, newsletter, FAQ, launch-sale banner [V]
- **Portfolio angle:** "B2B gifting storefront built for bulk corporate orders."

### 2.6 GENES India — https://genesindia.org/
- **Industry:** Healthcare / life sciences. It is an **ICMR-registered ART gamete bank and cryopreservation repository**, based in Indore [V]. **This is not a non-profit** (the `.org` domain is misleading), so we suggest categorising it as Healthcare / B2B.
- **Location:** 402 A–B, Industry House, 15 A B Road, Indore 452010 [V]
- **Pages:** Home, About, Services, Hospital Partnership, Blogs, Privacy, Terms [V]
- **Functionality:** B2B hospital-partnership flow (Enquiry → Verification → Approval → **Portal Access → Search Donor Database → Reserve Sample**), FAQ, WhatsApp chat, directions [V]
- **Stack:** React single-page app built with Vite [V]
- [C] **Did Infrashyom build the B2B donor-search portal?** If so, this is a strong enterprise case study: a compliance-sensitive, role-gated healthcare portal.

### 2.7 V4U Production — https://v4uproduction.com/
- **What the domain actually shows:** a brand called **"Urban Edge — Premium Social Media Agency"** (Instagram `@_urban_edge_official`) [V]
- **Stack:** React single-page app built with Vite [V]
- **Key finding:** Its "Featured Work" section describes **three software projects** that line up with Infrashyom's products [V/I]:
  1. *Doctor Portfolios & Automated Clinical Booking Suite*: real-time slot booking, multi-role admin, calendar and patient alerts
  2. *Order Management System for High-Growth Startups*: order lifecycle, inventory sync, role-based access, automated dispatch and invoices → **likely FlowTrack**
  3. *Sports & Tournament League Management*: brackets, rosters, live scores, court/facility booking → **likely SportBuzz**
- It also shows marketing stats (300% average ROI, 20+ clients, 95% retention). **We will not reuse them** unless you can substantiate them for Infrashyom.
- [C] What are V4U Production, Urban Edge and Infrashyom to each other: a client, a sister brand, or a partner agency?

### Industry map (as verified)
| Industry | Projects |
|---|---|
| Healthcare: hospitals & clinics | Lake City Hospital, LifeSpring |
| Healthcare: life sciences / B2B | GENES India |
| D2C food e-commerce | Mumma's Cart |
| Packaging e-commerce (B2B/B2C) | Let's Box It |
| Corporate gifting (B2B) | The Tohfa Belle |
| Marketing / creative agency | V4U Production / Urban Edge |
| Business operations software | FlowTrack, Trackify, Vendooos (fashion), SportBuzz (sports) |

**Observed stack across live work:** WordPress, Shopify, and React + Vite + Tailwind. [C] Confirm the stack of the four software products (backend, database, hosting).

---

## 3. Products (status: all [C])
No public pages, screenshots or demos were found for **FlowTrack, Trackify, Vendooos or SportBuzz**. Until you confirm features, the product pages will only describe the workflows from your brief, worded carefully (for example "built to coordinate…", not "used by 500 businesses").

| Product | Proposed positioning | Must confirm |
|---|---|---|
| FlowTrack | Order operations hub: one source of truth from order intake to fulfilment | Is it the OMS on v4uproduction.com? Inventory sync? Invoicing? |
| Trackify | Order-to-doorstep coordination across sales, delivery and logistics, with NimbusPost integration | What the integration actually does (AWB creation, label printing, tracking sync, NDR?) and whether customers get notifications |
| Vendooos | Vendor and finance operations for fashion businesses, with Google Sheets import | Is the import one-way, scheduled, or live? Invoice/PDF generation? Payment tracking? Name spelling and casing ("Vendooos") |
| SportBuzz | League, tournament and facility management | Is it the league platform on v4uproduction.com? Are live scoring and court booking real? |

Also needed: whether each product is a **sellable SaaS product**, a **client project we can reuse as a white-label base**, or a **one-off client build**. This decides whether the pages say "Request a demo" or "See the case study".

---

## 4. Proposed positioning

**Infrashyom builds the software businesses run on.** Websites are how clients find you; we also build the systems behind them: order management, logistics coordination, vendor finance and bookings.

- **Category:** a product-minded software engineering partner for growing Indian businesses, with the ability to serve international clients.
- **Proof pillars:**
  1. *Operations software*: four in-house products
  2. *Industry depth in healthcare*: three live healthcare builds, including a regulated B2B portal
  3. *Commerce*: three live D2C/B2B stores
- **Headline (recommended):** "Engineering Technology. Empowering Businesses." Alternative for the hero subline: "We turn the spreadsheets, phone calls and WhatsApp threads that run your business into software that runs itself."
- **Tone:** confident and specific. Every claim points to a real project. No vanity numbers.

---

## 5. Proposed sitemap

```
/                         Home
/about                    Story, mission, vision, values, approach, leadership
/services                 Overview
  /services/software-development
  /services/web-development
  /services/ecommerce
  /services/digital-transformation
  /services/technology-consulting
/products                 Overview
  /products/flowtrack
  /products/trackify
  /products/vendooos
  /products/sportbuzz
/work                     Portfolio (filterable)
  /work/[slug]            7 case studies
/industries               Healthcare, E-commerce & D2C, Retail & Fashion, Sports, Startups, Enterprises, Non-profit
/process                  7-stage delivery process
/contact                  Enquiry form, details, map
/privacy, /terms          Legal
/sitemap.xml, /robots.txt
```
All content (projects, products, team, services) lives in typed data files, so adding a leader or a case study is a one-file change.

---

## 6. Design direction (proposal, pending your approval)

- **Mood:** an engineering-led studio, calm and precise, in the spirit of Linear, Vercel or Stripe, with warmth from real project imagery.
- **Existing logo** (`docs/assets/existing-brand/logo.png`): a lime-green vertical bar forming the "i", with a white handwritten "Shyom" on black. **We will build on it, not replace it.**
- **Palette (derived from the logo):**
  - **Ink** `#0A0A0A` (primary dark, matches the logo background)
  - **Paper** `#F6F6F2` (light sections, for contrast and readability)
  - **iShyom Lime** `#C6FF00` (the logo's accent; for CTAs, highlights and focus rings; never body text on white)
  - a neutral grey scale
  - no extra gradients
- **Logo use:** the script logo for the hero and footer, plus a simple clean wordmark beside it for the nav and small sizes (pending your approval), because the script loses legibility under about 32px.
- **Type:** *Geist* or *Inter Tight* for UI and headings, with tight tracking on large display sizes, plus a mono face for small "system" labels (product names, stats, tags).
- **Signature visuals:** live-feeling product dashboard mockups built in code (not stock images), real screenshots of client sites in browser frames, and a subtle grid/blueprint motif hinting at "infrastructure".
- **Motion:** Framer Motion reveal-on-scroll, hover lift on cards, and an animated order-flow diagram on the Trackify page. Respects `prefers-reduced-motion`.
- **Logo:** none found. We propose a wordmark "infrashyom" with a modular "i" glyph, to be shown to you for approval.

---

## 7. Technical plan
The project folder is empty, and Node 24 / npm 11 are available. Proposed stack:
- **Next.js (App Router) + TypeScript + Tailwind CSS + Framer Motion + Lucide.** Statically rendered pages, which fixes the "crawler sees only a title" problem found on three client sites.
- **Contact form:** server action with validation (zod), honeypot and rate-limit. Email delivery through Resend or SMTP [C: which provider and destination inbox]. Optional WhatsApp deep link.
- **SEO:** per-page metadata and Open Graph images, JSON-LD (`Organization`, `LocalBusiness`, `Service`, `SoftwareApplication`, `CreativeWork`), `sitemap.ts`, `robots.ts`, and analytics-ready (GA4 / Plausible through an environment variable).
- **Hosting:** Vercel recommended [C: domain name to buy or use].

**Primary keyword clusters** (one cluster per page, no stuffing):
- *software development company in India / Bhopal* (Home)
- *custom software / business management software / ERP & CRM development* (Services)
- *order management system India*, *NimbusPost integration*, *vendor management software for fashion* (Products)
- *hospital website development*, *Shopify store development India* (Work / Industries)

**Local SEO:** a Google Business Profile for the office city (Bhopal?).

---

## 8. Questions — Batch 1 (essential; partial answers are fine)

> **Updated:** answered by ishyom.com and your reply: legal name, email, phone, city, social links, team names, logo. Still open: the questions below, plus the new ones in the chat reply (public brand name, team bios and photos, CIN, which ishyom.com claims are real).

**A. Company**
1. Is the exact legal name "Infrashyom Technologies Pvt. Ltd."? What is the year of incorporation, and the CIN if you're happy to display it?
2. What is the registered and/or operating office address (city)? Is it okay to show a Google Map?
3. What business email, phone and WhatsApp number should the site show? Do you have or want a domain (e.g. `infrashyom.com` is currently unregistered or unresolved)?
4. Do you have LinkedIn, Instagram or other social profiles?

**B. Founders & leadership**
5. Names and designations of each founder and leader.
6. For each: a 60 to 100-word bio (education, experience, expertise), a LinkedIn URL, a professional photo, and an optional one-line leadership statement.

**C. Relationships behind the portfolio** (this decides what we can claim)
7. For each of the 7 sites: what was Infrashyom's role (design, development, Shopify setup, content, hosting, maintenance)? Have the clients agreed to be shown?
8. What are **Healershype** and **Urban Edge / V4U Production** to Infrashyom?
9. Did you build the GENES India hospital portal and the LifeSpring booking/admin system?

**D. Products**
10. For FlowTrack, Trackify, Vendooos and SportBuzz: status (live SaaS, client build, or in development), screenshots, logos if any, and a confirmed feature list. Are the v4uproduction.com OMS and sports-league entries the same products?

**E. Brand & build**
11. Is there an existing logo or colours? If not, do you approve the direction in section 6?
12. Where should form enquiries go (email address), and which hosting/domain do you plan to use?

_Batch 2, after this: technology stack and capabilities, geographic markets, differentiators, testimonials (only real ones, with permission), project outcomes and metrics._
