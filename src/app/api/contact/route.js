import nodemailer from "nodemailer";
import { company } from "@/content/company";

/**
 * Project briefs from the contact form. Each brief goes to every channel that
 * is set up on the server, and the visitor sees success if at least one of
 * them took it:
 *
 *   Google Sheet, through the Apps Script web app in scripts/leads-sheet.gs
 *     LEADS_SHEET_URL     the web app's /exec URL
 *     LEADS_SHEET_SECRET  the shared secret written into that script
 *
 *   Email over SMTP, e.g. the Google Workspace mailbox with an app password
 *     SMTP_HOST           e.g. smtp.gmail.com
 *     SMTP_PORT           465 (TLS) or 587 (STARTTLS)
 *     SMTP_USER           the mailbox that sends, e.g. hello@nexarrow.eu
 *     SMTP_PASS           its app password
 *     CONTACT_TO          the inbox that receives briefs (defaults to company.email)
 *
 *   Email, through Resend (https://resend.com)
 *     RESEND_API_KEY      the API key
 *     CONTACT_FROM        a sender on a domain verified in Resend,
 *                         e.g. "Nexarrow website <website@nexarrow.eu>"
 *     CONTACT_TO          the inbox that receives briefs (defaults to company.email)
 *
 * With neither set up the route answers 503 and the form offers an email
 * draft instead, so a brief is never silently dropped.
 */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** At most five briefs per address every ten minutes. */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const recent = new Map();

function overLimit(ip) {
  const now = Date.now();
  if (recent.size > 2000) recent.clear();
  const hits = (recent.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  hits.push(now);
  recent.set(ip, hits);
  return hits.length > MAX_PER_WINDOW;
}

const field = (value, max) => String(value ?? "").trim().slice(0, max);

/** People take longer than this to read the form and write a brief. */
const MIN_FILL_MS = 3000;

const LINK = /(https?:\/\/|www\.)/i;
const LINKS = /(https?:\/\/|www\.)/gi;

/**
 * Phrases that mark the cold pitches the old partner page used to attract:
 * SEO and link sellers, outsourcing offers, crypto and gambling. A brief that
 * matches is still delivered (a real client might mention SEO), but tagged
 * "[Possible spam]" so the inbox can filter it.
 */
const PITCH =
  /\b(backlinks?|guest post|link building|rank (your|on) (website|google)|first page of google|seo (services|package|expert)|white[- ]?label partner|outsourc(e|ing) (partner|team|services)|lead generation services|crypto|bitcoin|forex|casino|betting|loan offer|whatsapp me)\b/i;

/** Answers a bot as if its brief went through, so it learns nothing. */
const quietly = () => Response.json({ ok: true });

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid" }, { status: 400 });
  }

  // Honeypot: people never see this field, bots fill it. Answer as if sent.
  if (field(body.website, 200)) return quietly();

  // Time trap: the form sends how long it was open. Scripts that post to this
  // route directly do not send it, and bots that fill the form submit at once.
  const elapsed = Number(body.elapsed);
  if (!Number.isFinite(elapsed) || elapsed < MIN_FILL_MS) return quietly();

  const brief = {
    name: field(body.name, 120),
    company: field(body.company, 120),
    email: field(body.email, 200),
    topic: field(body.topic, 80),
    message: field(body.message, 5000),
    page: field(body.page, 300),
  };
  if (!brief.name || !EMAIL.test(brief.email) || brief.message.length < 10) {
    return Response.json({ error: "invalid" }, { status: 422 });
  }

  // Link spam: a name with a link in it, or a message that is a list of
  // links. A few links are normal (sites a client likes), so those are only
  // tagged, like the cold pitches.
  const links = (brief.message.match(LINKS) || []).length;
  if (LINK.test(brief.name) || links > 6) return quietly();
  if (links >= 3 || PITCH.test(`${brief.company} ${brief.message}`)) brief.topic = `[Possible spam] ${brief.topic}`.trim();

  // Cloudflare names the real visitor; the forwarded list can be made up.
  const ip = request.headers.get("cf-connecting-ip") || request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (overLimit(ip)) return Response.json({ error: "rate_limited" }, { status: 429 });

  const channels = [
    process.env.LEADS_SHEET_URL && saveToSheet(brief),
    process.env.SMTP_HOST && process.env.SMTP_USER && sendSmtp(brief),
    process.env.RESEND_API_KEY && sendEmail(brief),
  ].filter(Boolean);
  if (!channels.length) return Response.json({ error: "not_configured" }, { status: 503 });

  const results = await Promise.all(channels);
  if (!results.some(Boolean)) return Response.json({ error: "send_failed" }, { status: 502 });
  return Response.json({ ok: true });
}

/** Appends the brief as a row in the leads sheet. True when the sheet confirms it. */
async function saveToSheet(brief) {
  try {
    const res = await fetch(process.env.LEADS_SHEET_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ secret: process.env.LEADS_SHEET_SECRET || "", ...brief }),
      redirect: "follow",
      signal: AbortSignal.timeout(15000),
    });
    const reply = await res.json().catch(() => ({}));
    if (res.ok && reply.ok) return true;
    console.error("contact: the leads sheet refused the brief", res.status, reply.error || "");
  } catch (err) {
    console.error("contact: the leads sheet is unreachable", err);
  }
  return false;
}

/** The email every channel sends: subject and plain-text body. */
function emailFor(brief) {
  const subject = `Project brief${brief.topic ? `: ${brief.topic}` : ""}${brief.company ? ` (${brief.company})` : ""}`;
  const details = [
    `Name: ${brief.name}`,
    brief.company && `Company: ${brief.company}`,
    `Email: ${brief.email}`,
    brief.topic && `Service: ${brief.topic}`,
    brief.page && `Page: ${brief.page}`,
  ].filter(Boolean);
  return { subject, text: `${details.join("\n")}\n\n${brief.message}` };
}

let smtp;
/** Emails the brief from the SMTP mailbox to the inbox. True when the server accepts it. */
async function sendSmtp(brief) {
  const port = Number(process.env.SMTP_PORT || 465);
  smtp ||= nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    connectionTimeout: 15000,
    greetingTimeout: 15000,
    socketTimeout: 20000,
  });
  const { subject, text } = emailFor(brief);
  try {
    await smtp.sendMail({
      from: `${company.short} website <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_TO || company.email,
      replyTo: { name: brief.name, address: brief.email },
      subject,
      text,
    });
    return true;
  } catch (err) {
    console.error("contact: SMTP refused the brief", err?.code || "", err?.response || err?.message || err);
    return false;
  }
}

/** Emails the brief through Resend. True when the provider accepts it. */
async function sendEmail(brief) {
  const { subject, text } = emailFor(brief);

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || `${company.short} website <website@nexarrow.eu>`,
        to: [process.env.CONTACT_TO || company.email],
        reply_to: brief.email,
        subject,
        text,
      }),
      signal: AbortSignal.timeout(15000),
    });
    if (res.ok) return true;
    console.error("contact: email provider refused the brief", res.status, await res.text().catch(() => ""));
  } catch (err) {
    console.error("contact: email provider unreachable", err);
  }
  return false;
}
