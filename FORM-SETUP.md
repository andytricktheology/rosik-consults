# Refer a Debt Form → info@rosikconsultsltd.com

Cloudflare's edge runtime has no SMTP, so the form posts to `/api/refer-a-debt` on the
site's **Cloudflare Worker** (`src/worker.ts`), which validates the submission and relays
it through an email API (Resend).

That's exactly what this project already does. You only need to add credentials.

## How the flow works

```
Browser  ──POST multipart/form-data──►  /api/refer-a-debt  (Cloudflare Worker)
                                              │
                                              ├─ validates required fields
                                              ├─ rejects bots (honeypot + min fill time + optional Turnstile)
                                              ├─ base64-encodes the optional image attachment
                                              └──POST──►  Resend API  ──►  info@rosikconsultsltd.com
```

The client's email is set as **Reply-To**, so staff can reply straight from the inbox.
The original image is attached to the email.

## Why Resend

| Option | Verdict |
| --- | --- |
| **Resend** (used here) | ✅ Free tier 3,000 emails/mo, 100/day · attachments supported · 2-minute setup |
| MailChannels | ❌ Free Cloudflare Workers tier was retired in 2024 |
| Cloudflare Email Routing | ❌ Receive-only — it can forward to your inbox but cannot *send* |
| Brevo / SendGrid / Postmark | ✅ Work fine — swap the `fetch` URL in the function |

Resend is the shortest path. If you prefer Brevo or SendGrid, only the final `fetch()`
block in `src/shared/refer-a-debt.ts` needs to change.

---

## Setup — 15 minutes

### 1. Verify your domain in Resend

1. Create an account at <https://resend.com>.
2. **Domains → Add Domain →** `rosikconsultsltd.com`.
3. Resend shows a set of **DNS records** (an `MX`/`TXT` SPF record on a `send.` subdomain,
   plus `DKIM` CNAME/TXT entries).
4. Add those records in **Cloudflare DNS** for `rosikconsultsltd.com`, keeping the proxy
   status **DNS only** (grey cloud) on the Resend records.
5. Click **Verify** in Resend. It usually turns green within minutes.

> Verifying the domain is what lets you send *from* `@rosikconsultsltd.com`, which keeps
> the mail out of spam. Without it you can only send from `onboarding@resend.dev`
> (fine for testing, not for production).

### 2. Create an API key

Resend → **API Keys → Create API Key** → permission **Sending access** → copy the key
(it starts with `re_` and is shown only once).

### 3. Add environment variables in Cloudflare (Workers project)

Cloudflare dashboard → **Workers & Pages** → your Worker (`rosik-consults`) → **Settings →
Variables and Secrets** → **Add**:

| Variable | Value | Type |
| --- | --- | --- |
| `RESEND_API_KEY` | `re_xxxxxxxxxxxx` | **Secret** (encrypt) |
| `FORM_TO` | `info@rosikconsultsltd.com` | Plain text |
| `FORM_FROM` | `Rosik Website <website@rosikconsultsltd.com>` | Plain text |
| `TURNSTILE_SECRET` | *(optional — see below)* | **Secret** |

`FORM_TO` also accepts a comma-separated list if you want a copy to a second inbox, e.g.
`info@rosikconsultsltd.com,isaac@rosikconsultsltd.com`.

Redeploy after saving (env changes apply to the next deployment).

### 4. Test it

Submit the live form once with a real photo attached. Check:
- the email arrives at `info@rosikconsultsltd.com`,
- the image is attached,
- clicking **Reply** addresses the referrer, not `website@…`.

If it fails, open **Workers & Pages → your Worker → Logs** and look for
`refer-a-debt:` lines.

---

## Recommended hardening: Cloudflare Turnstile

The form already has a honeypot field and a minimum fill-time check, which stops the
vast majority of naive bots. For a public page you may also want Turnstile (free,
privacy-friendly CAPTCHA that usually completes without any user interaction):

1. Cloudflare dashboard → **Turnstile → Add widget** for `rosikconsultsltd.com`.
2. Copy the **Site Key** and **Secret Key**.
3. Add `TURNSTILE_SECRET` as a secret in the Worker's variables (see table above).
4. Add the widget into the form in `src/pages/refer-a-debt.astro`, just above the submit button:

```html
<div class="cf-turnstile" data-sitekey="YOUR_SITE_KEY" data-theme="light"></div>
<script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer></script>
```

The function automatically starts verifying the token as soon as `TURNSTILE_SECRET` is set —
no code change needed.

---

## Limits and behaviour worth knowing

| Item | Value |
| --- | --- |
| Max image size | **8 MB** (checked in the browser *and* on the server) |
| Allowed image types | JPG, JPEG, PNG, WEBP, GIF, HEIC |
| Attachments | 1 file, attached to the outgoing email |
| Total request ceiling | Cloudflare's 100 MB per-request limit — far above what the form allows |
| Spam filters | Honeypot field, 2-second minimum fill time, optional Turnstile |

## What if you'd rather not run a backend?

Alternatives, in order of preference:

1. **Formspree / Web3Forms / Basin** — paste your form `action` URL into
   `src/pages/refer-a-debt.astro` and remove the `/api/refer-a-debt` routing from
   `src/worker.ts` (replace `src/shared/refer-a-debt.ts` with a simple redirect).
   Web3Forms supports file uploads on its paid tier; check attachment limits first.
2. **Keep the current WordPress page live** just for referrals while the new static
   site takes over everything else — not recommended, it defeats the point.
3. **Google Forms embed** — free and dead simple, but you lose the brand styling.
