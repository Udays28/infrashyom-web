import { LegalPage } from "@/components/sections/LegalPage";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Terms of Use", description: `Terms governing use of ${site.domain}.`, path: "/terms" });

// TODO(confirm): legal review before launch.
export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" path="/terms" updated="December 2026">
      <p>By using {site.domain} you agree to these terms. If you do not agree, please do not use the website.</p>
      <h2>Website content</h2>
      <p>
        Content on this website is provided for general information about {site.legalName} and its services. Project and product descriptions summarise our work; specific scope and deliverables are agreed in individual contracts.
      </p>
      <h2>Client work and trademarks</h2>
      <p>Names, logos and websites of clients shown in our portfolio belong to their respective owners and are shown for reference only.</p>
      <h2>Third-party links</h2>
      <p>We link to client websites and other services we do not control and are not responsible for their content.</p>
      <h2>Liability</h2>
      <p>The website is provided &ldquo;as is&rdquo;. To the extent permitted by law, we are not liable for losses arising from its use.</p>
      <h2>Governing law</h2>
      <p>These terms are governed by the laws of India.</p>
      <h2>Contact</h2>
      <p>Questions? Email <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
    </LegalPage>
  );
}
