import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Analytics } from "@/components/Analytics";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { Cursor } from "@/components/motion/Cursor";
import { Preloader } from "@/components/motion/Preloader";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });
const serif = Instrument_Serif({ variable: "--font-instrument-serif", subsets: ["latin"], weight: "400", style: ["normal", "italic"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Infrashyom — Custom Software & Web Development Company in India",
    template: "%s | Infrashyom",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "software development company in India",
    "custom software development",
    "business management software",
    "order management system",
    "web application development",
    "e-commerce website development",
    "IT consulting company",
    "software company Indore",
  ],
  authors: [{ name: site.legalName }],
  creator: site.legalName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: site.name,
    title: "Infrashyom — Engineering Technology. Empowering Businesses.",
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    site: "@InfraShyom",
    title: "Infrashyom — Engineering Technology. Empowering Businesses.",
    description: site.description,
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${site.url}/#organization`,
  name: site.name,
  legalName: site.legalName,
  url: site.url,
  logo: `${site.url}/logo.png`,
  email: site.email,
  telephone: site.phone.replace(/\s/g, ""),
  address: {
    "@type": "PostalAddress",
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    addressCountry: site.address.countryCode,
    ...(site.address.street ? { streetAddress: site.address.street } : {}),
    ...(site.address.postalCode ? { postalCode: site.address.postalCode } : {}),
  },
  sameAs: Object.values(site.social),
  founder: { "@type": "Person", name: "Uday Sharma", jobTitle: "Founder & CEO", image: `${site.url}/team/uday-sharma.webp` },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: site.email,
    telephone: site.phone.replace(/\s/g, ""),
    areaServed: ["IN", "Worldwide"],
    availableLanguage: ["English", "Hindi"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${geistSans.variable} ${geistMono.variable} ${serif.variable}`} suppressHydrationWarning>
      <body className="flex min-h-dvh flex-col">
        {/* Skip the intro loader for returning visitors before first paint */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem('ish-intro')||matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('intro-seen')}catch(e){}`,
          }}
        />
        <JsonLd data={orgSchema} />
        <SmoothScroll />
        <ScrollProgress />
        <Preloader />
        <Cursor />
        <div aria-hidden className="grain" />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
        <Analytics />
      </body>
    </html>
  );
}
