/**
 * Refer-a-Debt form handler — shared between:
 *
 *  - the Cloudflare Worker in production (`src/worker.ts`, endpoint /api/refer-a-debt)
 *  - the local dev Astro Pages Function (`functions/api/refer-a-debt.ts`)
 *
 * Receives the "Refer a Debt" form (multipart/form-data, with an optional image
 * attachment) and emails a formatted case brief to info@rosikconsultsltd.com.
 *
 * ─── Required environment variables (Cloudflare → Settings → Variables) ───
 *   RESEND_API_KEY     Your Resend API key  (https://resend.com → API Keys)
 *   FORM_TO            info@rosikconsultsltd.com
 *   FORM_FROM          Rosik Website <website@rosikconsultsltd.com>   (verified sender/domain in Resend)
 *
 * ─── Optional ───
 *   TURNSTILE_SECRET   Cloudflare Turnstile secret key (bot protection — recommended)
 *   SITE_DOMAIN        rosikconsultsltd.com
 *
 * If RESEND_API_KEY is absent the handler returns a clear configuration error
 * instead of silently dropping the submission.
 */

export interface ReferADebtEnv {
  RESEND_API_KEY?: string;
  FORM_TO?: string;
  FORM_FROM?: string;
  TURNSTILE_SECRET?: string;
  SITE_DOMAIN?: string;
}

const MAX_FILE_BYTES = 8 * 1024 * 1024; // 8 MB
const ALLOWED_IMAGE_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/pjpeg',
  'image/png',
  'image/gif',
  'image/webp',
  'image/heic',
  'image/heif',
]);

/* ------------------------------------------------------------------ helpers */

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });

const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const toBase64 = (buffer: ArrayBuffer): string => {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
};

const str = (fd: FormData, key: string): string => {
  const v = fd.get(key);
  return typeof v === 'string' ? v.trim() : '';
};

/* ------------------------------------------------------------------ handler */

export const handleReferADebt = async (
  request: Request,
  env: ReferADebtEnv
): Promise<Response> => {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json({ ok: false, error: 'The form could not be read. Please try again.' }, 400);
  }

  /* ---------- 1. Anti-spam: honeypot + submission timing ---------- */
  const honeypot = str(form, 'company_website');
  if (honeypot) {
    // Bots fill hidden fields. Pretend success, do nothing.
    return json({ ok: true });
  }

  const loadedAt = Number(str(form, 'form_loaded_at') || '0');
  if (loadedAt && Date.now() - loadedAt < 2000) {
    // Submitted suspiciously fast — likely automated.
    return json({ ok: true });
  }

  /* ---------- 2. Anti-spam: optional Turnstile ---------- */
  if (env.TURNSTILE_SECRET) {
    const token = str(form, 'cf-turnstile-response');
    if (!token) {
      return json({ ok: false, error: 'Please complete the verification challenge and try again.' }, 400);
    }
    const verify = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: token }),
    });
    const outcome = (await verify.json()) as { success?: boolean };
    if (!outcome.success) {
      return json({ ok: false, error: 'Verification failed. Please refresh and try again.' }, 400);
    }
  }

  /* ---------- 3. Collect + validate fields ---------- */
  const defaulterFirst = str(form, 'name-2-first-name');
  const amountOwed = str(form, 'number-1');
  const ownerFirst = str(form, 'name-3-first-name');
  const defaulterEmail = str(form, 'email-1');
  const ownerEmail = str(form, 'email-2');

  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const missing: string[] = [];
  if (!defaulterFirst) missing.push("Defaulter's First Name");
  if (!amountOwed) missing.push('Amount Owed');
  if (!ownerFirst) missing.push('Your First Name');
  if (!defaulterEmail || !emailRe.test(defaulterEmail)) missing.push("Defaulter's Email Address");
  if (!ownerEmail || !emailRe.test(ownerEmail)) missing.push('Your Email Address');

  if (missing.length > 0) {
    return json(
      { ok: false, error: `Please complete: ${missing.join(', ')}.` },
      400
    );
  }

  const defaulterName = [
    str(form, 'name-2-prefix'),
    defaulterFirst,
    str(form, 'name-2-middle-name'),
    str(form, 'name-2-last-name'),
  ]
    .filter(Boolean)
    .join(' ');

  const ownerName = [ownerFirst, str(form, 'name-3-middle-name'), str(form, 'name-3-last-name')]
    .filter(Boolean)
    .join(' ');

  const currency = str(form, 'select-1') || 'Gh¢';
  const defaulterAddress = [
    str(form, 'address-1-street_address'),
    str(form, 'address-1-city'),
    str(form, 'address-1-state'),
  ]
    .filter(Boolean)
    .join(', ');

  /* ---------- 4. Attachment ---------- */
  const attachments: { filename: string; content: string }[] = [];
  const uploaded = form.get('upload-1');

  if (uploaded && typeof uploaded === 'object' && 'arrayBuffer' in uploaded) {
    const file = uploaded as File;
    if (file.size > 0) {
      if (file.size > MAX_FILE_BYTES) {
        return json(
          { ok: false, error: `The uploaded picture is ${(file.size / 1048576).toFixed(1)}MB. Maximum allowed is 8MB.` },
          413
        );
      }
      if (file.type && !ALLOWED_IMAGE_TYPES.has(file.type.toLowerCase())) {
        return json(
          { ok: false, error: 'The uploaded file must be an image (JPG, PNG, WEBP, GIF or HEIC).' },
          415
        );
      }
      attachments.push({
        filename: file.name || 'defaulter-picture.jpg',
        content: toBase64(await file.arrayBuffer()),
      });
    }
  }

  /* ---------- 5. Build the email ---------- */
  // Ghana observes GMT (UTC+0) year-round. "UTC" is the one timezone the
  // Cloudflare Workers runtime is guaranteed to support everywhere.
  const submittedAt = new Date().toLocaleString('en-GB', {
    timeZone: 'UTC',
    dateStyle: 'full',
    timeStyle: 'short',
  });

  const rows: [string, string][] = [
    ["Defaulter's Name", defaulterName || '—'],
    ['Amount Owed', `${currency} ${amountOwed}`],
    ["Defaulter's Address", defaulterAddress || '—'],
    ['Defaulted Since', str(form, 'date-1') || '—'],
    ["Defaulter's Phone", str(form, 'phone-2') || '—'],
    ["Defaulter's Email", defaulterEmail],
    ['Additional Details', str(form, 'textarea-1') || '—'],
    ['—', '—'],
    ['Client / Referrer', ownerName],
    ['Client Phone', str(form, 'phone-1') || '—'],
    ['Client Email', ownerEmail],
    ['Consent Given', str(form, 'consent-1') ? 'Yes' : 'No'],
    ['Submitted From', str(form, 'page_url') || '—'],
    ['Submitted At', `${submittedAt} (GMT)`],
    ['Attachment', attachments.length ? attachments[0].filename : 'None'],
  ];

  const tableRows = rows
    .map(([label, value]) => {
      if (label === '—') {
        return `<tr><td colspan="2" style="padding:0;border-top:2px solid #e2e8f0;height:2px;"></td></tr>`;
      }
      return `<tr>
        <td style="padding:10px 14px;background:#f6f9ff;font:600 13px/1.5 Arial,sans-serif;color:#122878;width:170px;vertical-align:top;border-bottom:1px solid #e8eefc;">${escapeHtml(label)}</td>
        <td style="padding:10px 14px;font:400 14px/1.6 Arial,sans-serif;color:#1f2937;border-bottom:1px solid #e8eefc;white-space:pre-wrap;">${escapeHtml(value)}</td>
      </tr>`;
    })
    .join('');

  const html = `<!doctype html>
<html><body style="margin:0;padding:24px;background:#eef3fb;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;margin:0 auto;background:#ffffff;border-radius:14px;overflow:hidden;box-shadow:0 6px 24px rgba(18,40,120,0.1);">
    <tr>
      <td style="background:linear-gradient(120deg,#071238,#122878 55%,#105cad);padding:24px 26px;">
        <div style="font:800 19px/1.3 Arial,sans-serif;color:#ffffff;letter-spacing:.02em;">NEW DEBT REFERRAL</div>
        <div style="font:400 13px/1.5 Arial,sans-serif;color:#a8dcff;margin-top:6px;">Submitted via rosikconsultsltd.com/refer-a-debt</div>
      </td>
    </tr>
    <tr>
      <td style="padding:20px 26px 6px;">
        <div style="font:700 16px/1.4 Arial,sans-serif;color:#0b1736;">${escapeHtml(defaulterName)}</div>
        <div style="font:400 14px/1.5 Arial,sans-serif;color:#64748b;margin-top:4px;">Amount owed: <strong style="color:#c40014;">${escapeHtml(currency)} ${escapeHtml(amountOwed)}</strong></div>
      </td>
    </tr>
    <tr>
      <td style="padding:12px 26px 24px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #dbe6f8;border-radius:10px;overflow:hidden;border-collapse:separate;">
          ${tableRows}
        </table>
      </td>
    </tr>
    <tr>
      <td style="padding:0 26px 24px;">
        <a href="mailto:${escapeHtml(ownerEmail)}" style="display:inline-block;background:#ff0000;color:#ffffff;font:700 14px/1 Arial,sans-serif;padding:13px 22px;border-radius:999px;text-decoration:none;">Reply to ${escapeHtml(ownerName)}</a>
      </td>
    </tr>
    <tr>
      <td style="background:#f6f9ff;padding:16px 26px;border-top:1px solid #e2e8f0;">
        <div style="font:400 12px/1.6 Arial,sans-serif;color:#64748b;">
          Rosik Consults Limited — Opposite Ghana Education Service (GES), Nsawam, Eastern Region, Ghana.<br />
          This referral was generated automatically from the website form. Reply directly to this email to contact the referrer.
        </div>
      </td>
    </tr>
  </table>
</body></html>`;

  const text = [
    'NEW DEBT REFERRAL — rosikconsultsltd.com/refer-a-debt',
    '',
    ...rows.filter(([l]) => l !== '—').map(([l, v]) => `${l}: ${v}`),
  ].join('\n');

  /* ---------- 6. Send via Resend ---------- */
  if (!env.RESEND_API_KEY) {
    console.error('refer-a-debt: RESEND_API_KEY is not configured.');
    return json(
      {
        ok: false,
        error:
          'The form is not fully configured on the server yet. Please email info@rosikconsultsltd.com directly.',
      },
      503
    );
  }

  const to = (env.FORM_TO || 'info@rosikconsultsltd.com')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  const from = env.FORM_FROM || 'Rosik Website <website@rosikconsultsltd.com>';

  const payload: Record<string, unknown> = {
    from,
    to,
    reply_to: ownerEmail,
    subject: `Debt Referral — ${defaulterName} — ${currency} ${amountOwed}`,
    html,
    text,
  };
  if (attachments.length) payload.attachments = attachments;

  let resendRes: Response;
  try {
    resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (err) {
    console.error('refer-a-debt: Resend request failed', err);
    return json({ ok: false, error: 'We could not reach the mail service. Please try again.' }, 502);
  }

  if (!resendRes.ok) {
    const detail = await resendRes.text().catch(() => '');
    console.error('refer-a-debt: Resend rejected the message', resendRes.status, detail);
    return json(
      {
        ok: false,
        error:
          'Our mail service rejected the submission. Please try again, or email info@rosikconsultsltd.com directly.',
      },
      502
    );
  }

  return json({ ok: true });
};
