/**
 * Cloudflare Pages Function: POST /api/contact
 *
 * Handles submissions from the contact form at /contact. Validates input,
 * drops honeypot-tripped requests, and forwards the message via Resend.
 *
 * TODO-USER-REVIEW: set these environment variables in the Cloudflare Pages
 * dashboard before launch:
 *   - RESEND_API_KEY       (required) — Resend API key
 *   - CONTACT_TO_EMAIL     (required) — e.g. john@medicalpatents.com
 *   - CONTACT_FROM_EMAIL   (required) — verified Resend sender, e.g.
 *                                       contact-form@medicalpatents.com
 *
 * If env vars are not set, the function returns 200 and logs the message
 * so form submissions never 500 during the handoff period.
 */

interface Env {
  RESEND_API_KEY?: string;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
}

interface EventContext {
  request: Request;
  env: Env;
}

const htmlEscape = (s: string) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

export const onRequestPost = async ({ request, env }: EventContext) => {
  let data: Record<string, string>;

  try {
    const ct = request.headers.get('content-type') || '';
    if (ct.includes('application/json')) {
      data = (await request.json()) as Record<string, string>;
    } else {
      const form = await request.formData();
      data = Object.fromEntries(
        Array.from(form.entries()).map(([k, v]) => [k, String(v)]),
      );
    }
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'invalid body' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  // Honeypot
  if (data.website) {
    return new Response(JSON.stringify({ ok: true }), {
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const { name = '', email = '', company = '', phone = '', topic = '', message = '' } = data;

  if (!name || !email || !message) {
    return new Response(
      JSON.stringify({ ok: false, error: 'Name, email, and message are required.' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } },
    );
  }

  const subject = `[MedicalPatents.com] New inquiry from ${name}`;
  const html = `
    <h2>New inquiry from MedicalPatents.com</h2>
    <table cellpadding="6" cellspacing="0" style="font-family: system-ui, sans-serif; font-size: 14px;">
      <tr><td><strong>Name</strong></td><td>${htmlEscape(name)}</td></tr>
      <tr><td><strong>Email</strong></td><td>${htmlEscape(email)}</td></tr>
      <tr><td><strong>Company</strong></td><td>${htmlEscape(company)}</td></tr>
      <tr><td><strong>Phone</strong></td><td>${htmlEscape(phone)}</td></tr>
      <tr><td><strong>Topic</strong></td><td>${htmlEscape(topic)}</td></tr>
    </table>
    <h3>Message</h3>
    <p style="white-space: pre-wrap; font-family: system-ui, sans-serif; font-size: 14px;">${htmlEscape(message)}</p>
  `;

  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = env;

  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
    // TODO-USER-REVIEW: configure env vars in Cloudflare Pages dashboard
    console.log('[contact] form submitted but env vars not configured; payload:', data);
    return new Response(JSON.stringify({ ok: true, pending: true }), {
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: CONTACT_FROM_EMAIL,
      to: CONTACT_TO_EMAIL,
      reply_to: email,
      subject,
      html,
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    console.error('[contact] resend error:', err);
    return new Response(
      JSON.stringify({ ok: false, error: 'Failed to send message. Please email us directly.' }),
      { status: 502, headers: { 'Content-Type': 'application/json' } },
    );
  }

  return new Response(JSON.stringify({ ok: true }), {
    headers: { 'Content-Type': 'application/json' },
  });
};
