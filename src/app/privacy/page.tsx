import { LegalPage } from "@/components/sections/LegalPage";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Privacy Policy", description: `How ${site.legalName} collects and uses information submitted through ${site.domain}.`, path: "/privacy" });

// TODO(confirm): have this reviewed by Infrashyom's legal advisor before launch (DPDP Act 2023 alignment).
export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" path="/privacy" updated="December 2026">
      <p>
        This policy explains how {site.legalName} (&ldquo;Infrashyom&rdquo;, &ldquo;we&rdquo;) handles personal information collected through {site.domain}.
      </p>
      <h2>Information we collect</h2>
      <ul>
        <li>Details you submit in our enquiry form: name, company, email, phone number, service of interest, budget range and project details.</li>
        <li>Basic technical data such as IP address, used to protect the form from abuse.</li>
        <li>If analytics are enabled, aggregated usage data about how pages are visited.</li>
      </ul>
      <h2>How we use it</h2>
      <ul>
        <li>To respond to your enquiry and discuss your project.</li>
        <li>To prepare proposals or demos you request.</li>
        <li>To improve our website.</li>
      </ul>
      <p>We do not sell your personal information. We share it only with service providers that help us operate (for example, email delivery), and only as needed.</p>
      <h2>Retention</h2>
      <p>We keep enquiry information for as long as needed to respond and maintain our business relationship, or as required by law.</p>
      <h2>Your rights</h2>
      <p>
        You can ask us to access, correct or delete your personal information, or withdraw consent, by emailing <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
      <h2>Contact</h2>
      <p>
        {site.legalName}, {site.address.locality}, {site.address.region}, {site.address.country}. Email: <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalPage>
  );
}
