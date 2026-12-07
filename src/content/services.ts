export type Service = {
  slug: string;
  icon: "code" | "globe" | "cart" | "workflow" | "compass" | "smartphone";
  title: string;
  short: string;
  intro: string;
  /** Problems this service solves — framed from the buyer's side. */
  problems: string[];
  deliverables: { title: string; body: string }[];
  benefits: string[];
  tech: string[];
  /** slugs of projects / products that evidence this service */
  proof: { kind: "work" | "product"; slug: string }[];
  keywords: string[];
};

/**
 * Service list combines (a) services Infrashyom lists on ishyom.com and
 * (b) capabilities evidenced by its products and client sites.
 * TODO(confirm): ERP/CRM depth, cloud/DevOps, and consulting engagement models.
 */
export const services: Service[] = [
  {
    slug: "custom-software-development",
    icon: "code",
    title: "Custom Software Development",
    short:
      "Business management systems built around how your team actually works: orders, vendors, deliveries, bookings.",
    intro:
      "Most growing businesses run on a patchwork of spreadsheets, phone calls and WhatsApp groups. We replace that patchwork with software designed around your workflow: one system, clear roles, live status, and reports you can trust.",
    problems: [
      "Orders, payments and stock tracked across disconnected spreadsheets",
      "No single view of what is pending, dispatched or delayed",
      "Manual invoicing and reconciliation eating hours every week",
      "Teams waiting on each other for information that should be instant",
    ],
    deliverables: [
      { title: "Business management systems", body: "Order, vendor, inventory and operations platforms with role-based access for every team." },
      { title: "Workflow automation", body: "Status changes, notifications, invoices and hand-offs that happen automatically." },
      { title: "API development & integrations", body: "Connect logistics partners, payment gateways, Google Sheets and the tools you already use." },
      { title: "Dashboards & reporting", body: "Real-time operational views so management can act on facts, not follow-up calls." },
    ],
    benefits: [
      "One source of truth for the whole operation",
      "Fewer manual errors and faster turnaround",
      "Software that scales with headcount and order volume",
      "You own the system, with no per-seat SaaS lock-in",
    ],
    tech: ["React", "Next.js", "Node.js", "REST APIs", "Google Sheets API", "Role-based access"],
    proof: [
      { kind: "product", slug: "flowtrack" },
      { kind: "product", slug: "trackify" },
      { kind: "product", slug: "vendooos" },
    ],
    keywords: ["custom software development", "business management software", "ERP development", "CRM development"],
  },
  {
    slug: "web-development",
    icon: "globe",
    title: "Websites & Web Applications",
    short:
      "Fast, search-friendly corporate websites and web apps that turn visitors into enquiries, bookings and customers.",
    intro:
      "A website is often the first conversation a customer has with your business. We design and build sites that load fast, rank well, and make the next step (booking, enquiring, buying) obvious.",
    problems: [
      "An outdated site that does not reflect the quality of your work",
      "Visitors who cannot find services, doctors, products or contact details quickly",
      "Pages search engines struggle to read",
      "No way to capture bookings or enquiries online",
    ],
    deliverables: [
      { title: "Corporate & professional websites", body: "Brand-led sites for companies, hospitals, clinics and organisations." },
      { title: "Custom web applications", body: "Portals, booking flows and admin panels built on modern frameworks." },
      { title: "Website redesign", body: "Modernise an existing site without losing the content and search equity you have built." },
      { title: "CMS-driven sites", body: "WordPress or headless setups so your team can update content without a developer." },
    ],
    benefits: [
      "Professional first impression on every device",
      "Clear calls to action that generate leads",
      "SEO-ready structure, metadata and performance",
      "Easy for your team to keep up to date",
    ],
    tech: ["Next.js", "React", "Vite", "Tailwind CSS", "WordPress", "Node.js"],
    proof: [
      { kind: "work", slug: "lake-city-hospital" },
      { kind: "work", slug: "lifespring" },
      { kind: "work", slug: "genes-india" },
    ],
    keywords: ["web application development", "website development company India", "corporate website development"],
  },
  {
    slug: "ecommerce-development",
    icon: "cart",
    title: "E-commerce Development",
    short:
      "Online stores that are easy to browse, simple to buy from, and straightforward for you to run.",
    intro:
      "From homemade food brands to B2B packaging and corporate gifting, we set up stores that present products well and make checkout effortless, on platforms your team can manage day to day.",
    problems: [
      "Selling only through social media DMs and WhatsApp",
      "A store that looks generic and does not build trust",
      "Product options, bulk orders and custom requests that do not fit a standard template",
      "Policies, shipping and payments that confuse customers",
    ],
    deliverables: [
      { title: "Shopify store setup & design", body: "Theme setup, catalogue structure, collections and policy pages." },
      { title: "WooCommerce stores", body: "Flexible WordPress-based commerce when you need deeper customisation." },
      { title: "Catalogue & variant structure", body: "Options, sizes and bundles organised so customers find the right product fast." },
      { title: "Payment & shipping setup", body: "Gateways, shipping rules, free-shipping thresholds and order notifications." },
    ],
    benefits: [
      "Sell 24/7 beyond social channels",
      "A storefront that reflects your brand",
      "Simple day-to-day management for your team",
      "Ready to scale with campaigns and marketplaces",
    ],
    tech: ["Shopify", "WooCommerce", "Payment gateways", "WhatsApp ordering flows"],
    proof: [
      { kind: "work", slug: "mummas-cart" },
      { kind: "work", slug: "lets-box-it" },
      { kind: "work", slug: "the-tohfa-belle" },
    ],
    keywords: ["e-commerce website development", "Shopify development India", "online store development"],
  },
  {
    slug: "digital-transformation",
    icon: "workflow",
    title: "Digital Transformation & Automation",
    short:
      "Move core operations from manual processes to connected digital workflows, step by step, without disruption.",
    intro:
      "Transformation does not have to mean a risky big-bang rollout. We map how work moves through your business today, find the bottlenecks that cost the most, and digitise them in focused, measurable phases.",
    problems: [
      "Processes that depend on a few people remembering everything",
      "Data trapped in spreadsheets that no one fully trusts",
      "Systems that do not talk to each other",
      "Growth that is limited by admin overhead",
    ],
    deliverables: [
      { title: "Process mapping", body: "Document how orders, approvals and information actually flow today." },
      { title: "Business process automation", body: "Automate repetitive steps like data entry, notifications and document generation." },
      { title: "System integration", body: "Connect logistics, accounting, sheets and internal tools into one flow." },
      { title: "Phased rollout & training", body: "Introduce change gradually so teams adopt it, not resist it." },
    ],
    benefits: [
      "Less dependence on manual effort",
      "Visibility across every stage of operations",
      "Data you can report on with confidence",
      "A foundation for future growth",
    ],
    tech: ["Workflow engines", "Google Workspace integrations", "Logistics APIs", "Dashboards"],
    proof: [
      { kind: "product", slug: "trackify" },
      { kind: "product", slug: "vendooos" },
    ],
    keywords: ["business automation solutions", "digital transformation services", "workflow automation"],
  },
  {
    slug: "app-development",
    icon: "smartphone",
    title: "Mobile App Development",
    short:
      "Cross-platform mobile apps for customers and field teams, built from the same product thinking as our web platforms.",
    intro:
      "When your customers or delivery teams live on their phones, a well-built app removes friction. We design and develop cross-platform apps that share logic with your web systems.",
    problems: [
      "Field and delivery teams without real-time information",
      "Customers expecting an app experience",
      "Separate systems for web and mobile",
    ],
    deliverables: [
      { title: "Cross-platform apps", body: "iOS and Android from a single codebase." },
      { title: "Companion apps", body: "Mobile front-ends for your existing business systems." },
      { title: "UI/UX design", body: "Interfaces designed for quick, one-handed use." },
    ],
    benefits: ["Real-time updates in the field", "One codebase, two platforms", "Consistent experience across web and mobile"],
    tech: ["React Native", "Flutter"],
    proof: [],
    keywords: ["mobile app development India", "React Native development"],
  },
  {
    slug: "technology-consulting",
    icon: "compass",
    title: "Technology Consulting",
    short:
      "Practical advice on what to build, what to buy, and how to architect it, before you spend on development.",
    intro:
      "Choosing the wrong platform or architecture is expensive to undo. We help founders and operators make clear technology decisions grounded in their business goals and budget.",
    problems: [
      "Unsure whether to buy off-the-shelf software or build custom",
      "A product idea that needs scoping before investment",
      "Legacy systems that are holding the business back",
    ],
    deliverables: [
      { title: "Technology strategy", body: "Roadmaps that connect business goals to concrete technology choices." },
      { title: "Software architecture", body: "System design for scalability, security and maintainability." },
      { title: "Digital product consulting", body: "Scoping, prioritisation and MVP planning for new products." },
    ],
    benefits: ["Avoid costly rework", "Clear scope and budget before you build", "Independent, practical recommendations"],
    tech: ["Architecture reviews", "Product discovery", "MVP scoping"],
    proof: [],
    keywords: ["IT consulting company", "technology consulting India", "software architecture consulting"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
