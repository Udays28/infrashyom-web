# Content still needed before launch

The site is fully built and working. These items are **intentionally missing or hedged** because they could not be verified. Each one is a small edit in `src/content/`. Search the code for `TODO(confirm)`.

## 1. Company (`src/content/site.ts`)
- [ ] Full office street address and PIN code. This enables the full address in schema and a precise Google Maps link.
- [ ] CIN and year of incorporation. The CIN appears in the footer once set.

## 2. Leadership (`src/content/company.ts`)
✅ Decided: show **only Uday Sharma (Founder & CEO)**, with photo. The other team members were removed from the site.
- [ ] Uday's LinkedIn URL
- [ ] Review the **draft bio and quote**. They describe the role only. Add education and experience if you want them shown.

_Previous checklist (kept for reference):_
Currently shown: **name and role only** (from ishyom.com), with initials in place of photos.
- [ ] Professional photo for each person (square, at least 800 px) → `public/team/`
- [ ] Short bio (60–100 words), LinkedIn URL and optional one-line statement for Uday Sharma and Divyanh Sharma
- [ ] Confirm the spellings "Divyanh Sharma" and "Uday Sharma" (ishyom.com shows "Uday Shamra")
- [ ] Should all five people appear, or only the founders and directors?

## 3. Portfolio (`src/content/projects.ts`)
Case studies currently describe **what the live site does** (verified by visiting it). They do not say which parts Infrashyom built.
- [ ] For each project, Infrashyom's exact role (design, development, Shopify setup, content, hosting, maintenance). Once set, it appears as "Our role".
- [ ] Client permission to show each project
- [ ] Clarify the relationship with **Healershype** (credited in the Lake City Hospital footer) and with **Urban Edge / V4U Production**
- [ ] Did Infrashyom build the GENES India hospital portal and its "Management System"? If so, upgrade it to a flagship enterprise case study.
- [ ] Any real outcomes (traffic, bookings, orders), only if they can be backed up

## 4. Products (`src/content/products.ts`)
Feature lists come from your brief. Each product page shows a note saying capabilities describe the product's scope, and the CTA is "Request a demo". Once you confirm the features, set `featuresConfirmed: true` to remove the note.
- [ ] Real screenshots (they will replace the illustrative coded mockups)
- [ ] Product status: live product sold to clients, a one-off client build, or in development
- [ ] What the NimbusPost integration does exactly (AWB creation, label printing, tracking sync?)

## 5. Copy to approve
- [ ] About → "Our story": a narrative inferred from your work (websites first, then the operations products). Please confirm or rewrite.
- [ ] Mission and vision statements (draft)
- [ ] The promise to "aim to reply within one business day" on the contact page
- [ ] Budget ranges in the enquiry form (₹1L / ₹3L / ₹10L brackets)
- [ ] Privacy policy and terms, which need legal review (DPDP Act 2023)
- [ ] **Engagement models** (Fixed-scope project / Product partnership / Support & growth) in `company.ts` → `engagementModels`. Do these match how you actually sell?
- [ ] **FAQ answers** in `company.ts` → `faqs`, especially on ownership and source code, remote and international clients, and timelines

## 5b. Numbers on the site
- ✅ **119+ projects**, **50+ clients**, **3+ years**: confirmed by you; shown in the stats band (Home and About) and in the Work and About copy
- 7 industries is a count of the industries listed on the site
- [ ] Want to show more? Send verified figures (years in business, number of clients, team size, cities or countries served) and they go into `stats` in `company.ts`

## 6. Not used on purpose
These appear on the current ishyom.com but were **not carried over**, because they look like template placeholders or can't be verified:
- Portfolio items such as "Crypto Trading Platform", "AI Content Generator" and "Banking App Redesign"
- Testimonials from "Rahul Sharma, Digital Solutions", "Priya Mehta, FitWell" and others
- Stats such as "50+ clients", "12 team members" and "Founded 2018" (the project count is now your confirmed 119+)

If any of these are real, send the details and we will add them back.
