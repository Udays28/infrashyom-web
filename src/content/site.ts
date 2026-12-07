/**
 * Single source of truth for company facts.
 * Anything marked `TODO(confirm)` is a gap that must be filled by Infrashyom
 * before launch — never replace these with guesses.
 */
export const site = {
  name: "Infrashyom",
  legalName: "Infrashyom Nexus Pvt. Ltd.",
  domain: "ishyom.com",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.ishyom.com",
  tagline: "Engineering Technology. Empowering Businesses.",
  description:
    "Infrashyom is a software development company in Indore, India, building custom business software, web applications and e-commerce platforms — from order management and logistics coordination to healthcare websites and online stores.",
  email: "support@ishyom.com",
  phone: "+91 94251 46972",
  phoneHref: "tel:+919425146972",
  whatsappHref: "https://wa.me/919425146972",
  address: {
    locality: "Indore",
    region: "Madhya Pradesh",
    country: "India",
    countryCode: "IN",
    // TODO(confirm): full street address + postal code for Maps & LocalBusiness schema
    street: null as string | null,
    postalCode: null as string | null,
  },
  // TODO(confirm): CIN / incorporation year
  cin: null as string | null,
  foundingYear: null as number | null,
  social: {
    linkedin: "https://www.linkedin.com/company/infrashyom",
    instagram: "https://www.instagram.com/infrashyom/",
    x: "https://x.com/InfraShyom",
  },
} as const;

export const nav = [
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "Work", href: "/work" },
  { label: "Industries", href: "/industries" },
  { label: "Process", href: "/process" },
  { label: "About", href: "/about" },
] as const;
