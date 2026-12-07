import { z } from "zod";
import { enquirySchema, enquiryTypes, type EnquiryState } from "@/lib/enquiry";
import { site } from "@/content/site";

/**
 * Browser-side enquiry submit (the site is a static export, so there is no server).
 * Validates with the same Zod schema, then posts to the Google Apps Script web app,
 * which appends a row to the Sheet. See docs/google-sheets-setup.md.
 *
 * Both values are baked into the bundle at build time and are therefore public —
 * the Apps Script does its own validation, honeypot and rate limiting.
 */
const SHEET_URL = process.env.NEXT_PUBLIC_GOOGLE_SHEETS_WEBHOOK_URL;
const SHEET_KEY = process.env.NEXT_PUBLIC_GOOGLE_SHEETS_SECRET ?? "";

export async function submitEnquiry(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  const raw = Object.fromEntries([...formData.entries()].map(([k, v]) => [k, String(v)]));
  const values = { ...raw };
  delete values.consent;

  // Honeypot — bots fill hidden fields. Pretend success.
  if (raw.website) return { status: "success", message: "Thank you — we'll be in touch shortly." };

  const parsed = enquirySchema.safeParse(raw);
  if (!parsed.success) {
    const flat = z.flattenError(parsed.error).fieldErrors;
    const errors = Object.fromEntries(Object.entries(flat).map(([k, v]) => [k, v?.[0]])) as EnquiryState["errors"];
    return { status: "error", message: "Please check the highlighted fields.", errors, values };
  }

  const d = parsed.data;
  const fallback = `Something went wrong sending your message. Please email ${site.email} or WhatsApp us on ${site.phone}.`;

  if (!SHEET_URL) {
    console.error("[enquiry] NEXT_PUBLIC_GOOGLE_SHEETS_WEBHOOK_URL is not set at build time.");
    return { status: "error", message: fallback, values };
  }

  try {
    const res = await fetch(SHEET_URL, {
      method: "POST",
      // text/plain keeps this a "simple" CORS request (no preflight), which Apps Script requires
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        secret: SHEET_KEY,
        website: raw.website ?? "",
        type: enquiryTypes[d.type],
        name: d.name,
        company: d.company || "",
        email: d.email,
        phone: d.phone || "",
        service: d.service,
        budget: d.budget || "",
        details: d.details,
        page: window.location.href,
        userAgent: navigator.userAgent,
      }),
      signal: AbortSignal.timeout(25_000),
    });
    const body = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
    if (!res.ok || !body?.ok) {
      if (body?.error === "rate_limited") {
        return { status: "error", message: "We've received several messages from you already — we'll be in touch soon.", values };
      }
      throw new Error(body?.error || `HTTP ${res.status}`);
    }
  } catch (err) {
    console.error("[enquiry] submit failed", err);
    return { status: "error", message: fallback, values };
  }

  return {
    status: "success",
    message: `Thank you, ${d.name.split(" ")[0]}. We've received your enquiry and aim to reply within one business day.`,
  };
}
