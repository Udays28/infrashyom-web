export type Product = {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  summary: string;
  problem: { title: string; points: string[] };
  solution: string;
  workflow: { step: string; detail: string }[];
  features: { title: string; body: string }[];
  benefits: string[];
  integrations: { name: string; note: string }[];
  audience: string[];
  industries: string[];
  mockup: "orders" | "delivery" | "vendors" | "sports";
  /**
   * Feature confirmation status. Until Infrashyom confirms, product pages show
   * a "scope" disclaimer and the CTA asks for a walkthrough rather than claiming
   * live customer usage. TODO(confirm): status, screenshots, logos, demo availability.
   */
  featuresConfirmed: boolean;
};

export const products: Product[] = [
  {
    slug: "flowtrack",
    name: "FlowTrack",
    category: "Order Management System",
    tagline: "Every order, every status, one place.",
    summary:
      "A centralised order management platform that brings order intake, processing and status tracking into a single operational view — replacing scattered spreadsheets and follow-up calls.",
    problem: {
      title: "When orders live in spreadsheets, no one sees the whole picture",
      points: [
        "Orders arrive through multiple channels and get re-typed by hand",
        "Status lives in someone's head or a shared sheet that is always out of date",
        "Management cannot see bottlenecks until customers complain",
        "Reporting means hours of manual consolidation",
      ],
    },
    solution:
      "FlowTrack gives operations teams a single system of record for orders. Each order moves through clearly defined stages, every team sees what needs their attention, and managers get a live dashboard of throughput and exceptions.",
    workflow: [
      { step: "Capture", detail: "Orders are recorded centrally with customer and item details." },
      { step: "Process", detail: "Orders move through defined stages with clear ownership." },
      { step: "Track", detail: "Teams update status as work progresses; everyone sees the same truth." },
      { step: "Review", detail: "Dashboards and reports summarise volume, status and delays." },
    ],
    features: [
      { title: "Central order records", body: "A complete history for every order and customer." },
      { title: "Status management", body: "Configurable stages from received to completed." },
      { title: "Operational dashboard", body: "Live counts of pending, in-progress and completed work." },
      { title: "Workflow coordination", body: "Hand-offs between teams without chasing on chat." },
      { title: "Role-based access", body: "Each team sees and edits what is relevant to them." },
      { title: "Business reporting", body: "Summaries for management review without manual consolidation." },
    ],
    benefits: [
      "Fewer missed or duplicated orders",
      "Faster processing with less coordination overhead",
      "Real-time visibility for management",
      "A foundation for scaling order volume",
    ],
    integrations: [],
    audience: ["Startups scaling past spreadsheets", "SMB operations teams", "Distributors and D2C brands"],
    industries: ["E-commerce", "Retail", "Distribution"],
    mockup: "orders",
    featuresConfirmed: false,
  },
  {
    slug: "trackify",
    name: "Trackify",
    category: "Sales & Delivery Management",
    tagline: "From the sales desk to the customer's door.",
    summary:
      "A connected platform that coordinates sales teams, delivery teams, logistics partners and customers — with NimbusPost integration for shipping and tracking.",
    problem: {
      title: "Sales and delivery teams work in different worlds",
      points: [
        "Sales closes an order, then delivery hears about it late — or not at all",
        "Shipment details are copied manually into courier portals",
        "Customers call to ask where their order is",
        "Management cannot see the order-to-delivery journey end to end",
      ],
    },
    solution:
      "Trackify connects every stage of the order-to-delivery process. Sales teams log and manage orders, delivery teams receive what they need automatically, shipping is coordinated through NimbusPost, and everyone — including management — can follow each order to completion.",
    workflow: [
      { step: "Sales", detail: "The sales team receives and manages customer orders." },
      { step: "Operations", detail: "Orders flow into the operational workflow for fulfilment." },
      { step: "Delivery", detail: "Delivery teams receive relevant order information." },
      { step: "Logistics", detail: "NimbusPost integration supports shipping and logistics coordination." },
      { step: "Tracking", detail: "Delivery status and tracking information are coordinated back into the system." },
      { step: "Oversight", detail: "Management monitors the complete order-to-delivery process." },
    ],
    features: [
      { title: "Sales order management", body: "A shared pipeline for the sales team's orders." },
      { title: "Delivery team hand-off", body: "Order details reach delivery without re-entry." },
      { title: "NimbusPost integration", body: "Shipping and logistics coordination through NimbusPost." },
      { title: "Delivery status tracking", body: "Status and tracking information kept in one place." },
      { title: "Team & customer updates", body: "Internal teams and customers stay informed." },
      { title: "Management overview", body: "End-to-end visibility across sales, dispatch and delivery." },
    ],
    benefits: [
      "No lost hand-offs between sales and delivery",
      "Less manual work in courier portals",
      "Fewer 'where is my order?' calls",
      "One view of the full order lifecycle",
    ],
    integrations: [{ name: "NimbusPost", note: "Shipping & logistics aggregator" }],
    audience: ["D2C and e-commerce brands", "Businesses with in-house sales teams", "Companies shipping across India"],
    industries: ["E-commerce", "Retail", "Logistics"],
    mockup: "delivery",
    featuresConfirmed: false,
  },
  {
    slug: "vendooos",
    name: "Vendooos",
    category: "Vendor & Financial Operations",
    tagline: "Vendor operations and finances, finally in sync.",
    summary:
      "A vendor management and financial operations platform built for a fashion business — importing business data from Google Sheets and managing vendors, orders, invoices and payments centrally.",
    problem: {
      title: "Vendor finances scattered across sheets and chats",
      points: [
        "Vendor orders and transactions tracked in multiple Google Sheets",
        "Invoices created by hand, payments reconciled by memory",
        "No clear view of what is owed to whom",
        "Owners spend evenings on admin instead of growing the business",
      ],
    },
    solution:
      "Vendooos takes the data a fashion business already keeps in Google Sheets and turns it into a structured, central system: vendors, orders, invoices, billing and payments in one place, with dashboards for the owner.",
    workflow: [
      { step: "Import", detail: "Business information is obtained from Google Sheets." },
      { step: "Organise", detail: "Vendors, orders and purchases are structured centrally." },
      { step: "Bill", detail: "Invoices and billing records are generated and managed." },
      { step: "Reconcile", detail: "Payments and vendor transactions are tracked." },
      { step: "Oversee", detail: "Dashboards give management a complete picture." },
    ],
    features: [
      { title: "Google Sheets integration", body: "Bring existing business data in without retyping." },
      { title: "Vendor management", body: "Profiles, orders and history for every vendor." },
      { title: "Invoice generation", body: "Create and manage invoices from order data." },
      { title: "Billing & payment tracking", body: "Know what is billed, paid and outstanding." },
      { title: "Transaction records", body: "A central ledger of purchases and vendor transactions." },
      { title: "Management dashboards", body: "Owner-level view of vendor and financial operations." },
    ],
    benefits: [
      "Clear view of vendor balances",
      "Hours of manual invoicing saved",
      "Keeps the Google Sheets habit — removes the chaos",
      "Built around the realities of fashion & retail",
    ],
    integrations: [{ name: "Google Sheets", note: "Business data import" }],
    audience: ["Fashion & apparel businesses", "Retailers working with many vendors", "Owner-managed businesses"],
    industries: ["Retail & Fashion"],
    mockup: "vendors",
    featuresConfirmed: false,
  },
  {
    slug: "sportbuzz",
    name: "SportBuzz",
    category: "Sports Management Platform",
    tagline: "Run leagues, not spreadsheets.",
    summary:
      "A sports management platform for organisations, academies and tournament organisers — bringing teams, players, fixtures and administration into one system.",
    problem: {
      title: "Sports administration is still run on paper and group chats",
      points: [
        "Team and player registrations collected over forms and messages",
        "Fixtures rescheduled manually, with confusion every time",
        "Results and records scattered or lost",
        "Organisers spend more time on admin than on the sport",
      ],
    },
    solution:
      "SportBuzz gives organisers a central platform to manage teams, players and events, with tools for scheduling and administration so tournaments run smoothly.",
    workflow: [
      { step: "Register", detail: "Teams and players are registered in one place." },
      { step: "Schedule", detail: "Fixtures and events are planned and published." },
      { step: "Play", detail: "Matches are coordinated and results recorded." },
      { step: "Administer", detail: "Organisers manage everything from an admin dashboard." },
    ],
    features: [
      { title: "Team management", body: "Rosters and team details in one place." },
      { title: "Player profiles", body: "Player records linked to teams and events." },
      { title: "Tournament management", body: "Organise events and competitions." },
      { title: "Match scheduling", body: "Plan fixtures and keep everyone informed." },
      { title: "Records", body: "Keep results and history organised." },
      { title: "Admin dashboard", body: "A control centre for organisers." },
    ],
    benefits: [
      "Less admin per tournament",
      "Clear schedules for teams and players",
      "Organised records season after season",
      "A professional experience for participants",
    ],
    integrations: [],
    audience: ["Sports academies", "League & tournament organisers", "Clubs and associations"],
    industries: ["Sports"],
    mockup: "sports",
    featuresConfirmed: false,
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
