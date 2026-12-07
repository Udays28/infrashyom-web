"use server";

import { headers } from "next/headers";
import { after } from "next/server";
import { z } from "zod";
import { enquirySchema, enquiryTypes, type EnquiryState } from "@/lib/enquiry";
import { site } from "@/content/site";

// Simple per-instance rate limit (5 submissions / 10 min / IP).
// For multi-instance deployments, replace with a shared store (e.g. Upstash).
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function submitEnquiry(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  const raw = Object.fromEntries(
    [...formData.entries()].filter(([k]) => !k.startsWith("$ACTION")).map(([k, v]) => [k, String(v)]),
  );
  const values = { ...raw };
  delete values.consent;

  // Honeypot — bots fill hidden fields. Pretend success.
  if (raw.website) return { status: "success", message: "Thank you — we'll be in touch shortly." };

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) {
    return { status: "error", message: "Too many submissions. Please try again in a few minutes or email us directly.", values };
  }

  const parsed = enquirySchema.safeParse(raw);
  if (!parsed.success) {
    const flat = z.flattenError(parsed.error).fieldErrors;
    const errors = Object.fromEntries(Object.entries(flat).map(([k, v]) => [k, v?.[0]])) as EnquiryState["errors"];
    return { status: "error", message: "Please check the highlighted fields.", errors, values };
  }

  const d = parsed.data;
  const subject = `[${enquiryTypes[d.type]}] ${d.name}${d.company ? ` — ${d.company}` : ""}`;
  const rows: [string, string][] = [
    ["Enquiry type", enquiryTypes[d.type]],
    ["Name", d.name],
    ["Company", d.company || "—"],
    ["Email", d.email],
    ["Phone", d.phone || "—"],
    ["Interested in", d.service],
    ["Budget", d.budget || "—"],
  ];
  const html = `<h2>${esc(subject)}</h2><table cellpadding="6">${rows
    .map(([k, v]) => `<tr><td><strong>${esc(k)}</strong></td><td>${esc(v)}</td></tr>`)
    .join("")}</table><h3>Project details</h3><p style="white-space:pre-wrap">${esc(d.details)}</p>`;
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nProject details:\n${d.details}`;

  const record: SheetRecord = {
    type: enquiryTypes[d.type],
    name: d.name,
    company: d.company || "",
    email: d.email,
    phone: d.phone || "",
    service: d.service,
    budget: d.budget || "",
    details: d.details,
    ip,
    userAgent: h.get("user-agent") || "",
  };

  const hasSheet = !!process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  const hasEmail = !!(process.env.RESEND_API_KEY || process.env.CONTACT_WEBHOOK_URL);

  if (!hasSheet && !hasEmail) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[enquiry] No delivery configured — logging enquiry instead:\n" + text);
    } else {
      console.error("[enquiry] No delivery configured (set GOOGLE_SHEETS_WEBHOOK_URL, RESEND_API_KEY or CONTACT_WEBHOOK_URL).");
      return {
        status: "error",
        message: `Sorry, our form is temporarily unavailable. Please email ${site.email} or call ${site.phone}.`,
        values,
      };
    }
  }

  // Google Apps Script takes several seconds per write, so the row is saved
  // after the response is sent — the visitor sees success immediately.
  // One retry; on final failure the full enquiry is logged so it can be recovered.
  if (hasSheet) {
    after(async () => {
      for (let attempt = 1; attempt <= 2; attempt++) {
        try {
          await toGoogleSheet(record);
          console.info(`[enquiry] saved to Google Sheet (${record.email})`);
          return;
        } catch (err) {
          if (attempt === 2) console.error("[enquiry] Google Sheet write failed — enquiry below:\n" + text, err);
        }
      }
    });
  }

  if (hasEmail) {
    try {
      await deliver({ subject, html, text, replyTo: d.email });
    } catch (err) {
      console.error("[enquiry] email delivery failed", err);
      if (!hasSheet) {
        return { status: "error", message: `Something went wrong sending your message. Please email ${site.email} directly.`, values };
      }
    }
  }

  return {
    status: "success",
    message: `Thank you, ${d.name.split(" ")[0]}. We've received your enquiry and aim to reply within one business day.`,
  };
}

/** Email (Resend) or generic webhook delivery. */
async function deliver(msg: { subject: string; html: string; text: string; replyTo: string }) {
  const to = process.env.CONTACT_TO_EMAIL || site.email;
  if (process.env.RESEND_API_KEY) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || `Infrashyom Website <noreply@${site.domain}>`,
        to: [to],
        reply_to: msg.replyTo,
        subject: msg.subject,
        html: msg.html,
        text: msg.text,
      }),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
    return true;
  }
  if (process.env.CONTACT_WEBHOOK_URL) {
    const res = await fetch(process.env.CONTACT_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ subject: msg.subject, text: msg.text, replyTo: msg.replyTo }),
    });
    if (!res.ok) throw new Error(`Webhook ${res.status}`);
    return true;
  }
  return false;
}

type SheetRecord = {
  type: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  details: string;
  ip: string;
  userAgent: string;
};

/**
 * Appends the enquiry to a Google Sheet through a Google Apps Script web app
 * (see docs/google-sheets-setup.md). The shared secret stops others posting rows.
 */
async function toGoogleSheet(record: SheetRecord) {
  const res = await fetch(process.env.GOOGLE_SHEETS_WEBHOOK_URL!, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ secret: process.env.GOOGLE_SHEETS_SECRET || "", ...record }),
    redirect: "follow",
    signal: AbortSignal.timeout(30_000),
  });
  const body = await res.text();
  let ok = false;
  try {
    ok = res.ok && JSON.parse(body).ok === true;
  } catch {}
  if (!ok) throw new Error(`Google Sheets ${res.status}: ${body.slice(0, 200)}`);
}
