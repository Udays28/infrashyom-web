export type Filter =
  | "Healthcare"
  | "E-commerce"
  | "Retail"
  | "Non-profit"
  | "Production"
  | "Business Management Software"
  | "Enterprise Solutions";

export type Project = {
  slug: string;
  name: string;
  url: string;
  industry: string;
  filters: Filter[];
  location: string | null;
  /** One-line card description */
  summary: string;
  overview: string;
  objective: string;
  /** Only challenges that are evident from the site/business. */
  challenges: string[];
  solution: string;
  /** Functionality visible on the live site (verified by inspection, Dec 2026). */
  highlights: string[];
  /** Platform detected by inspecting the live site. */
  platform: string;
  /**
   * Infrashyom's exact role. TODO(confirm) for every project — until set,
   * case studies describe the delivered site, not who did which part.
   */
  role: string | null;
  accent: string; // decorative tint for the card
};

export const projects: Project[] = [
  {
    slug: "lake-city-hospital",
    name: "Lake City Hospital",
    url: "https://lakecityhospital.in/",
    industry: "Healthcare — Hospital",
    filters: ["Healthcare"],
    location: "Bhopal, Madhya Pradesh",
    summary: "Digital home for a super-speciality surgical hospital, with department pages, doctor discovery and appointment requests.",
    overview:
      "Lake City Hospital is a super-speciality surgical centre in Bhopal covering cancer surgery, plastic and reconstructive surgery, paediatric surgery and gynaecology. Its website introduces the hospital, its departments and its specialists, and gives patients a clear path to book a visit.",
    objective:
      "Help patients and families understand the hospital's specialities, find the right doctor and request an appointment — while building trust through patient stories and health education.",
    challenges: [
      "Presenting several surgical specialities clearly to non-medical visitors",
      "Making doctor availability easy to find",
      "Turning website visits into appointment requests",
    ],
    solution:
      "A structured hospital website organised around departments and doctors, with appointment booking prominent in the navigation and on every key page.",
    highlights: [
      "Department pages for each centre of excellence",
      "Specialist directory with availability timings",
      "Online appointment request by department, doctor and time slot",
      "Patient stories via Google reviews",
      "Health education videos and blog",
      "FAQ, emergency and OPD hours, location",
    ],
    platform: "WordPress",
    role: null,
    accent: "#7dd3fc",
  },
  {
    slug: "lifespring",
    name: "LifeSpring Mother & Cardiac Care",
    url: "https://lifespringbhopal.com/",
    industry: "Healthcare — Women's Health & IVF",
    filters: ["Healthcare"],
    location: "Bhopal, Madhya Pradesh",
    summary: "A premium web presence for Dr. Sonil Srivastava's women's health, IVF and 3D laparoscopy practice.",
    overview:
      "LifeSpring Mother & Cardiac Care is the practice of Dr. Sonil Srivastava, a gynaecologist, IVF specialist and 3D laparoscopic surgeon in Bhopal. The website presents her expertise, clinical services and patient experiences.",
    objective:
      "Position a specialist practice as a premium, trustworthy choice for women's healthcare and fertility treatment, and drive appointment bookings.",
    challenges: [
      "Communicating sensitive services — fertility, high-risk pregnancy, abortion care — with warmth and discretion",
      "Building trust in a specialist's credentials",
    ],
    solution:
      "A modern single-page application with a doctor-led narrative, rotating hero stories for key treatments, a clinical services catalogue and verified patient testimonials, with booking calls to action throughout.",
    highlights: [
      "Doctor profile with credentials and specialisations",
      "Treatment-focused hero carousel",
      "Clinical services catalogue",
      "Google review testimonials",
      "Gallery, blog and medical team pages",
      "Book Appointment flow",
    ],
    platform: "React (Vite) + Tailwind CSS",
    role: null,
    accent: "#f9a8d4",
  },
  {
    slug: "genes-india",
    name: "GENES India",
    url: "https://genesindia.org/",
    industry: "Healthcare — ART Bank (B2B)",
    filters: ["Healthcare", "Enterprise Solutions"],
    location: "Indore, Madhya Pradesh",
    summary: "B2B website for an ICMR-registered ART bank, built around a compliant hospital-partnership journey.",
    overview:
      "GENES India is an ICMR-registered ART gamete bank and cryopreservation repository in Indore, supplying donor gametes exclusively to registered IVF hospitals and fertility clinics.",
    objective:
      "Communicate regulatory compliance and quality to IVF clinicians, and guide partner hospitals through a verified onboarding process.",
    challenges: [
      "Operating strictly B2B under ICMR guidelines — the site must not serve individuals directly",
      "Explaining a multi-step verification and partnership process clearly",
    ],
    solution:
      "A clinician-focused site that leads with compliance, screening and quality assurance, and lays out a six-step hospital journey from enquiry to portal access and sample reservation.",
    highlights: [
      "Compliance-first messaging (ICMR & ART Act)",
      "Six-step hospital partnership journey",
      "Partner portal access for authorised clinicians",
      "Service pages for donor sperm and oocyte programmes",
      "Detailed FAQ on process and regulation",
      "WhatsApp chat and directions",
    ],
    platform: "React (Vite)",
    role: null,
    accent: "#a5b4fc",
  },
  {
    slug: "mummas-cart",
    name: "Mumma's Cart",
    url: "https://mummascart.in/",
    industry: "E-commerce — Food & D2C",
    filters: ["E-commerce", "Retail"],
    location: null,
    summary: "Online store for homemade-style traditional foods — pickles, laddus and specialty flours.",
    overview:
      "Mumma's Cart sells authentic, homemade-style Indian food products online, including Rajasthani pickles, dry-fruit laddus and specialty atta.",
    objective: "Take a traditional food brand online with a storefront that feels warm, authentic and easy to buy from.",
    challenges: ["Conveying 'homemade' quality and authenticity through a digital storefront"],
    solution:
      "A clean Shopify storefront with warm product photography, clear pricing and offers, and complete policy pages for shipping and refunds.",
    highlights: [
      "Product catalogue with sale pricing",
      "Cart, checkout and customer accounts",
      "Contact form and newsletter signup",
      "Shipping, refund and privacy policies",
    ],
    platform: "Shopify",
    role: null,
    accent: "#fcd34d",
  },
  {
    slug: "lets-box-it",
    name: "Let's Box It",
    url: "https://letsboxit.in/",
    industry: "E-commerce — Packaging (B2B & B2C)",
    filters: ["E-commerce", "Retail"],
    location: null,
    summary: "Packaging store for bakeries and food brands, with custom-logo printing ordered over WhatsApp.",
    overview:
      "Let's Box It supplies bakery boxes, food packaging and paper bags, with custom logo printing for businesses — serving both small bakeries and larger orders across India.",
    objective: "Make it simple for bakeries and food businesses to find the right packaging and order branded versions.",
    challenges: [
      "Large, varied catalogue across bakery, food and paper-bag categories",
      "Custom-branding requests that do not fit a standard cart",
    ],
    solution:
      "A Shopify store with a category mega-menu, product variants, free-shipping incentives and a WhatsApp flow for customers to send their logo for custom printing.",
    highlights: [
      "Mega-menu catalogue by packaging type",
      "Product options and variants",
      "Free-shipping threshold promotion",
      "WhatsApp-based custom logo ordering",
      "Cart, checkout and accounts",
    ],
    platform: "Shopify",
    role: null,
    accent: "#fdba74",
  },
  {
    slug: "the-tohfa-belle",
    name: "The Tohfa Belle",
    url: "https://thetohfabelle.com/",
    industry: "E-commerce — Corporate Gifting",
    filters: ["E-commerce", "Retail"],
    location: null,
    summary: "B2B gifting storefront for branded diaries, drinkware and curated corporate hampers.",
    overview:
      "The Tohfa Belle creates premium corporate gifts — diaries, tumblers, executive pens, tech organisers and curated hampers — with logo embossing and personalised messaging, delivered at scale.",
    objective: "Present corporate gifting as a premium, reliable service for companies ordering anywhere from dozens to thousands of gifts.",
    challenges: ["Appealing to corporate buyers while keeping a browsable retail catalogue"],
    solution:
      "A minimal Shopify storefront with lifestyle hero imagery, clear catalogue structure, an FAQ addressing bulk orders, and a contact route for custom requests.",
    highlights: [
      "Curated product catalogue",
      "Bulk-order positioning and FAQ",
      "Contact form for custom gifting enquiries",
      "Cart, checkout and accounts",
      "Newsletter signup",
    ],
    platform: "Shopify",
    role: null,
    accent: "#d8b4fe",
  },
  {
    slug: "v4u-production",
    name: "V4U Production — Urban Edge",
    url: "https://v4uproduction.com/",
    industry: "Production & Creative — Social Media Agency",
    filters: ["Production"],
    location: null,
    summary: "A bold, editorial website for a premium social media and content production agency.",
    overview:
      "The site presents Urban Edge, a social media agency offering strategy, brand curation, creator partnerships and short-form video production, with featured Instagram reels and a portfolio of work.",
    objective: "Position the agency as a premium creative partner and showcase its reels and capabilities.",
    challenges: ["Showcasing video-first work on a fast, lightweight website"],
    solution:
      "A dark, editorial single-page application with featured reels linked to Instagram, a capabilities section and a portfolio of delivered work.",
    highlights: [
      "Featured Instagram reels",
      "Service capability breakdown",
      "Featured work and case highlights",
      "Clear partnership calls to action",
    ],
    platform: "React (Vite)",
    role: null,
    accent: "#c6ff00",
  },
];

export const filters: Filter[] = [
  "Healthcare",
  "E-commerce",
  "Retail",
  "Non-profit",
  "Production",
  "Business Management Software",
  "Enterprise Solutions",
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
