/* ---------------------------------------------------------------
   Team, industries, process, values.
   Only the founder is shown (per Infrashyom, Dec 2026). Add people here
   to show them; fields left null are simply not rendered.
---------------------------------------------------------------- */

export type Person = {
  name: string;
  role: string;
  leadership: boolean;
  bio: string | null;
  photo: string | null; // path under /public/team
  linkedin: string | null;
  statement: string | null;
  focus: string[];
};

export const team: Person[] = [
  {
    name: "Uday Sharma",
    role: "Founder & CEO",
    leadership: true,
    // DRAFT bio — describes role only; replace with Uday's own background (education, experience) when ready.
    bio: "Uday founded Infrashyom to help growing businesses replace spreadsheets, phone calls and WhatsApp threads with software that actually runs their operations. He leads the company's strategy, client partnerships and product direction — from client websites and online stores to Infrashyom's own platforms: FlowTrack, Trackify, Vendooos and SportBuzz.",
    photo: "/team/uday-sharma.webp",
    linkedin: null, // TODO(confirm): Uday's LinkedIn URL
    statement: "Good software should make a business simpler to run — not add another tool to manage.",
    focus: ["Product strategy", "Client partnerships", "Software delivery", "Business automation"],
  },
];

/** Verified client testimonials only. Empty = section hidden. */
export const testimonials: { quote: string; name: string; role: string; company: string }[] = [];

export type Industry = {
  slug: string;
  name: string;
  icon: "heart" | "cart" | "shirt" | "trophy" | "rocket" | "building" | "hand";
  headline: string;
  body: string;
  needs: string[];
  proof: { kind: "work" | "product"; slug: string }[];
};

export const industries: Industry[] = [
  {
    slug: "healthcare",
    name: "Healthcare",
    icon: "heart",
    headline: "Digital front doors for hospitals, clinics and life-science providers",
    body: "Patients judge care quality before they ever walk in. We build healthcare websites that explain specialities clearly, surface the right doctor fast and make booking effortless — including B2B portals for regulated providers.",
    needs: ["Department & doctor discovery", "Appointment requests", "Trust signals & patient education", "Compliance-aware B2B journeys"],
    proof: [
      { kind: "work", slug: "lake-city-hospital" },
      { kind: "work", slug: "lifespring" },
      { kind: "work", slug: "genes-india" },
    ],
  },
  {
    slug: "ecommerce",
    name: "E-commerce & D2C",
    icon: "cart",
    headline: "Stores that sell — and systems that fulfil",
    body: "From the storefront to the courier, we help D2C brands sell online and keep orders moving: Shopify stores up front, order and delivery management behind.",
    needs: ["Storefront design & setup", "Order management", "Shipping & logistics integration", "Customer updates"],
    proof: [
      { kind: "work", slug: "mummas-cart" },
      { kind: "work", slug: "lets-box-it" },
      { kind: "product", slug: "trackify" },
    ],
  },
  {
    slug: "retail-fashion",
    name: "Retail & Fashion",
    icon: "shirt",
    headline: "Vendor, billing and order operations for retail and fashion",
    body: "Fashion and retail businesses juggle many vendors, purchases and payments. We build tools that turn spreadsheet sprawl into structured, reportable operations.",
    needs: ["Vendor management", "Invoicing & payments", "Order records", "Owner dashboards"],
    proof: [
      { kind: "product", slug: "vendooos" },
      { kind: "work", slug: "the-tohfa-belle" },
    ],
  },
  {
    slug: "sports",
    name: "Sports",
    icon: "trophy",
    headline: "Platforms for leagues, academies and tournaments",
    body: "Sports organisations deserve better than spreadsheets and group chats. We build platforms that manage teams, players and fixtures in one place.",
    needs: ["Team & player management", "Tournament scheduling", "Results & records", "Admin dashboards"],
    proof: [{ kind: "product", slug: "sportbuzz" }],
  },
  {
    slug: "startups",
    name: "Startups",
    icon: "rocket",
    headline: "From idea to a product people can use",
    body: "We help founders scope an MVP, choose a sensible stack and ship quickly — then replace spreadsheets with real operations software as they scale.",
    needs: ["MVP scoping", "Fast, modern builds", "Order & ops tooling", "A partner who can grow with you"],
    proof: [{ kind: "product", slug: "flowtrack" }],
  },
  {
    slug: "enterprises",
    name: "Enterprises & SMBs",
    icon: "building",
    headline: "Custom systems for established operations",
    body: "For established businesses, off-the-shelf software rarely fits. We design management systems, integrations and automation around the way your organisation already works.",
    needs: ["Business management systems", "System integration", "Process automation", "Role-based access"],
    proof: [
      { kind: "product", slug: "trackify" },
      { kind: "work", slug: "genes-india" },
    ],
  },
  {
    slug: "creative-nonprofit",
    name: "Creative & Non-profit",
    icon: "hand",
    headline: "Websites with a story to tell",
    body: "For agencies, production houses and mission-led organisations, the website is the portfolio. We build editorial, media-rich sites that let the work speak.",
    needs: ["Editorial design", "Video & reel showcases", "Enquiry & donation journeys", "Fast media delivery"],
    proof: [{ kind: "work", slug: "v4u-production" }],
  },
];

export const processSteps = [
  {
    n: "01",
    title: "Understand the business",
    body: "We start with your goals, customers and day-to-day operations — not with technology. Workshops and walkthroughs show us how work really flows.",
    outputs: ["Goals & success criteria", "Stakeholder interviews", "Current-process map"],
  },
  {
    n: "02",
    title: "Research & plan",
    body: "We define scope, priorities and architecture, and agree a phased plan with clear milestones and estimates.",
    outputs: ["Scope & feature list", "Technical approach", "Timeline & milestones"],
  },
  {
    n: "03",
    title: "UI/UX design",
    body: "Wireframes and interactive prototypes, tested against real tasks, so you see the product before it is built.",
    outputs: ["User flows", "Wireframes", "High-fidelity designs"],
  },
  {
    n: "04",
    title: "Architecture & development",
    body: "Built in short iterations with regular demos. You see working software every step of the way.",
    outputs: ["Iterative releases", "Regular demos", "Integrations"],
  },
  {
    n: "05",
    title: "Testing & QA",
    body: "Functional, cross-device and performance testing before anything reaches your customers.",
    outputs: ["Test plans", "Device & browser checks", "Performance review"],
  },
  {
    n: "06",
    title: "Deployment",
    body: "A careful launch with data migration, monitoring and team onboarding.",
    outputs: ["Go-live checklist", "Data migration", "Team training"],
  },
  {
    n: "07",
    title: "Support & evolution",
    body: "We stay on after launch — fixing, improving and extending the system as your business grows.",
    outputs: ["Maintenance", "Enhancements", "Ongoing advice"],
  },
] as const;

export const values = [
  { title: "Business first", body: "We start from the problem and the outcome, then pick the technology." },
  { title: "Honest by default", body: "Clear estimates, transparent progress and no inflated promises." },
  { title: "Built to be used", body: "Software only matters if teams adopt it. We design for real users." },
  { title: "In it for the long run", body: "We support what we ship and grow it with you." },
];

export const techStack = [
  { group: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vite"] },
  { group: "Backend", items: ["Node.js", "REST APIs", "Integrations"] },
  { group: "Mobile", items: ["React Native", "Flutter"] },
  { group: "Commerce & CMS", items: ["Shopify", "WooCommerce", "WordPress"] },
  { group: "Integrations", items: ["NimbusPost", "Google Sheets", "Payment gateways", "WhatsApp"] },
  { group: "Design", items: ["Figma", "Prototyping", "Brand identity"] },
];

/* ---------------------------------------------------------------
   Business depth. Numbers here must come from Infrashyom.
   - 119+ projects, 50+ clients, 3+ years: confirmed by Infrashyom (Dec 2026)
   - industries: count of items on this site
---------------------------------------------------------------- */
export const stats = [
  { value: 119, suffix: "+", label: "Projects delivered", note: "Websites, stores, portals & business software" },
  { value: 50, suffix: "+", label: "Clients served", note: "Startups, SMBs, hospitals & brands" },
  { value: 3, suffix: "+", label: "Years building software", note: "Delivering for businesses across India" },
  { value: 7, suffix: "", label: "Industries served", note: "Healthcare to sports, retail to creative" },
];

export const engagementModels = [
  {
    title: "Fixed-scope project",
    best: "Websites, stores and well-defined software",
    body: "A clear scope, timeline and price agreed up front. Ideal when you know what you need and want predictable delivery.",
    points: ["Detailed scope & milestones", "Fixed price", "Handover & training"],
  },
  {
    title: "Product partnership",
    best: "MVPs and evolving business platforms",
    body: "We work in iterations, shipping usable software early and refining it with your feedback as the business learns.",
    points: ["Phased releases", "Regular demos", "Flexible priorities"],
  },
  {
    title: "Support & growth",
    best: "Live systems that need care",
    body: "Ongoing maintenance, improvements and new features for platforms we built — or ones you already run.",
    points: ["Monitoring & fixes", "Enhancements", "Priority response"],
  },
];

export const faqs = [
  {
    q: "What kind of businesses do you work with?",
    a: "Startups, growing SMBs and established organisations — across healthcare, e-commerce, retail and fashion, sports, creative industries and more. If your business runs on spreadsheets, calls and chat groups, we can probably help.",
  },
  {
    q: "How much does a project cost?",
    a: "It depends on scope. A business website, an online store and a custom operations platform are very different investments. After a short discovery conversation we share a clear, itemised estimate — no surprises later.",
  },
  {
    q: "How long does it take?",
    a: "Websites and stores typically take weeks; custom software is delivered in phases, with a first usable version early and improvements after. We agree milestones before we start.",
  },
  {
    q: "Can you customise FlowTrack, Trackify, Vendooos or SportBuzz for us?",
    a: "Yes. Our products can be configured or extended around your workflow, and they are a faster starting point than building from zero. Request a demo to see what fits.",
  },
  {
    q: "Do we own the software you build?",
    a: "For custom projects, ownership and licensing are agreed in writing in the contract before work begins. We are happy to discuss source-code handover.",
  },
  {
    q: "Do you work with clients outside Indore or outside India?",
    a: "Yes. We work remotely with clients across India and internationally, with regular video check-ins, shared progress boards and demos.",
  },
  {
    q: "What happens after launch?",
    a: "We provide support, maintenance and enhancements so your platform keeps up with your business. Many clients stay with us long after the first release.",
  },
];

/* ---------------------------------------------------------------
   Shopify results highlight. Figures stated by Infrashyom (Dec 2026).
   The store isn't named (client not confirmed) — set `client` to show it.
---------------------------------------------------------------- */
export const shopifyHighlight = {
  client: null as string | null,
  results: [
    { value: 10000, prefix: "", suffix: "+", label: "Orders completed" },
    { value: 2, prefix: "₹", suffix: " Cr+", label: "Revenue generated" },
    { value: 12, prefix: "<", suffix: "", label: "Months to get there" },
  ],
  pillars: [
    { title: "Designed to convert", body: "Product pages, offers and trust signals built around how your customers decide to buy." },
    { title: "Fast on mobile", body: "Most orders come from phones, so the store and checkout are built mobile-first." },
    { title: "Checkout that closes", body: "Payment gateways, COD, discounts and a short, friction-free path to “Place order”." },
    { title: "Ready to scale", body: "Shipping, inventory and order operations set up so 10 orders a day can become 100." },
  ],
};
