/**
 * Infrashyom website → Google Sheet (enquiries)
 *
 * The website is a static site, so the form posts here straight from the visitor's
 * browser. SECRET is therefore visible in the page source — it only filters out
 * random bots. Real protection is below: honeypot, validation and rate limits.
 *
 * Paste this into Extensions → Apps Script of your Google Sheet,
 * set SECRET below (same value as NEXT_PUBLIC_GOOGLE_SHEETS_SECRET on the website),
 * then Deploy → New deployment → Web app (Execute as: Me, Who has access: Anyone).
 * Full guide: docs/google-sheets-setup.md
 */

const SECRET = "CHANGE-ME-to-a-long-random-string";
const SHEET_NAME = "Enquiries";
/** Optional: also email each new enquiry. Leave "" to turn off. */
const NOTIFY_EMAIL = "support@ishyom.com";
/** Max enquiries per email address per hour, and for the whole site per hour. */
const LIMIT_PER_EMAIL = 3;
const LIMIT_PER_HOUR = 60;

const COLUMNS = [
  ["Received at", "receivedAt"],
  ["Enquiry type", "type"],
  ["Name", "name"],
  ["Company", "company"],
  ["Email", "email"],
  ["Phone", "phone"],
  ["Interested in", "service"],
  ["Budget", "budget"],
  ["Project details", "details"],
  ["Status", "status"],
  ["Page", "page"],
  ["Browser", "userAgent"],
];

function doPost(e) {
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    if (!SECRET || data.secret !== SECRET) return json({ ok: false, error: "unauthorized" });
    if (data.website) return json({ ok: true }); // honeypot filled → bot; pretend success, save nothing
    const invalid = validate(data);
    if (invalid) return json({ ok: false, error: invalid });
    if (rateLimited(String(data.email).toLowerCase())) return json({ ok: false, error: "rate_limited" });

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const sheet = getSheet();
      const record = Object.assign({}, data, {
        receivedAt: Utilities.formatDate(new Date(), "Asia/Kolkata", "yyyy-MM-dd HH:mm:ss"),
        status: "New",
      });
      sheet.appendRow(COLUMNS.map(([, key]) => safe(record[key])));
    } finally {
      lock.releaseLock();
    }

    if (NOTIFY_EMAIL) {
      try {
        MailApp.sendEmail({
          to: NOTIFY_EMAIL,
          replyTo: data.email,
          subject: `[Website] ${data.type || "Enquiry"} — ${data.name}${data.company ? " (" + data.company + ")" : ""}`,
          body: COLUMNS.filter(([, k]) => !["receivedAt", "status", "page", "userAgent"].includes(k))
            .map(([label, k]) => `${label}: ${data[k] || "—"}`)
            .join("\n\n"),
        });
      } catch (mailErr) {
        console.error(mailErr); // the row is saved even if the email fails
      }
    }
    return json({ ok: true });
  } catch (err) {
    console.error(err);
    return json({ ok: false, error: String(err) });
  }
}

/** Visiting the web-app URL in a browser shows this — handy to confirm the deployment works. */
function doGet() {
  return json({ ok: true, service: "infrashyom-enquiries" });
}

function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(COLUMNS.map(([label]) => label));
    sheet.getRange(1, 1, 1, COLUMNS.length).setFontWeight("bold").setBackground("#0A0A0A").setFontColor("#C6FF00");
    sheet.setFrozenRows(1);
    sheet.setColumnWidth(9, 420);
  }
  return sheet;
}

function validate(d) {
  if (!d.name || String(d.name).trim().length < 2 || String(d.name).length > 100) return "invalid_name";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(d.email || "")) || String(d.email).length > 160) return "invalid_email";
  if (!d.details || String(d.details).trim().length < 20) return "invalid_details";
  return "";
}

/** Counts submissions in CacheService (auto-expires after an hour). */
function rateLimited(email) {
  const cache = CacheService.getScriptCache();
  const hour = Utilities.formatDate(new Date(), "Asia/Kolkata", "yyyyMMddHH");
  const keys = ["e:" + email + ":" + hour, "all:" + hour];
  const counts = keys.map((k) => Number(cache.get(k) || 0));
  if (counts[0] >= LIMIT_PER_EMAIL || counts[1] >= LIMIT_PER_HOUR) return true;
  keys.forEach((k, i) => cache.put(k, String(counts[i] + 1), 3600));
  return false;
}

/** Stop values like "=HYPERLINK(...)" or "+91…" being treated as formulas. */
function safe(v) {
  const s = v == null ? "" : String(v).slice(0, 5000);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/** Run once from the editor (▶ Run → testSetup) to create the header row and grant permissions. */
function testSetup() {
  getSheet();
}
