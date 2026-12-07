# Contact form → Google Sheet

Every enquiry from the website's contact form is added as a new row in a Google Sheet. You can also get an email for each one. Setup takes about 5 minutes and needs no API keys.

## 1. Create the Sheet
1. Create a new Google Sheet (for example "Infrashyom — Website Enquiries"), signed in to the Google account that should own the leads.
2. Open **Extensions → Apps Script**.

## 2. Add the script
1. Delete everything in `Code.gs`, then paste in the contents of [`scripts/google-sheets-enquiries.gs`](../scripts/google-sheets-enquiries.gs).
2. Change `SECRET` to a long random string. One way to make one:
   ```bash
   openssl rand -hex 24
   ```
3. Optional: change `NOTIFY_EMAIL` to the inbox that should be emailed for each enquiry, or set it to `""` to turn emails off.
4. Click **Save**. Pick `testSetup` in the function menu and click **▶ Run**, then approve the permissions Google asks for. This creates an **Enquiries** tab with a header row.

## 3. Deploy it as a web app
1. Click **Deploy → New deployment**, then click the gear icon and choose **Web app**.
2. Set **Execute as: Me** and **Who has access: Anyone**.
   "Anyone" only lets the website send data in. Nobody can read the Sheet, and requests without the secret are rejected.
3. Click **Deploy** and copy the **Web app URL** (it ends in `/exec`).
4. Optional check: open that URL in a browser. It should show `{"ok":true,"service":"infrashyom-enquiries"}`.

## 4. Connect the website
Add two environment variables:

```
NEXT_PUBLIC_GOOGLE_SHEETS_WEBHOOK_URL=https://script.google.com/macros/s/XXXXXXXX/exec
NEXT_PUBLIC_GOOGLE_SHEETS_SECRET=the-same-secret-you-put-in-the-script
```

- **Locally:** add them to `.env.local`, then restart `npm run dev`.
- **Render (Static Site):** Environment → add both, then redeploy. They are read at **build time**, so a redeploy is required after any change.

## 5. Test
Submit the form at `/contact`. Within a few seconds a new row should appear with the date (IST), the enquiry type, name, company, email, phone, service, budget, details and **Status = New**. You can use the Status column to track leads (Contacted, Won, Lost).

## Notes
- **If you edit the script later:** go to **Deploy → Manage deployments → Edit (pencil) → Version: New version → Deploy**. This keeps the same URL; creating a new deployment gives you a new URL.
- **Static site:** the form posts straight from the visitor's browser to the script, so the secret is visible in the page source. It only filters out random bots. The script itself rejects honeypot submissions, checks the name, email and details, and rate-limits to 3 enquiries per email per hour and 60 per hour overall (adjust `LIMIT_PER_EMAIL` / `LIMIT_PER_HOUR`).
- **Formula safety:** values starting with `=`, `+`, `-` or `@` (phone numbers like +91…) are saved as plain text, so they can't run as formulas.
