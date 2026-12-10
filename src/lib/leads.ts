import { Resend } from "resend";

// Created on first use so a missing key fails the request, not the whole module import.
let client: Resend | null = null;
function resend(): Resend {
  client ??= new Resend(process.env.RESEND_API_KEY);
  return client;
}

export const LEAD_INBOX = "yobani.a@yogispestcontrol.com";
const FROM_LEADS = "Yogis Pest Control <leads@yogispestcontrol.com>";
const FROM_NOREPLY = "Yogis Pest Control <noreply@yogispestcontrol.com>";

/** Escape user input before it is placed in email HTML. */
export function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Escape every string field of a form payload. */
export function escapeFields<T extends Record<string, unknown>>(data: T): { [K in keyof T]: string } {
  const out = {} as { [K in keyof T]: string };
  for (const key of Object.keys(data) as (keyof T)[]) {
    out[key] = escapeHtml(data[key]);
  }
  return out;
}

/** Email subjects are plain text; just keep them on one line and short. */
export function subjectSafe(value: unknown, max = 80): string {
  return String(value ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, max);
}

// Phrases that show up in vendor/solicitation messages, not in customers asking about
// pests. Tuned against the pitches the contact form actually received (lead-gen
// sellers, "ChatGPT visibility", ad audits, brokers, partnerships, product samples).
// Each pattern needs pitch context: a bare "ChatGPT", "Google" or "search results" is
// how real customers say where they found Yobani, so those words alone never count.
const PITCH_PATTERNS = [
  /\bseo\b|search engine (optimi[sz]ation|marketing|ranking)/i,
  /\b(top|first page|higher|rank\w*) (of |in |on )?(the )?(google|search results|maps)\b/i,
  /backlink/i,
  /\brank(ing)? (your|on|higher)\b/i,
  /web ?(site)? ?(design|development|redesign)|web hosting|hosting (plan|provider|service)/i,
  /virtual assistant|outsourc/i,
  /lead[- ]?gen|generat(e|ing) (more |new )?(leads|customers|calls)|leads for your business/i,
  /appointment setting/i,
  /\b(ai|chat ?gpt|llm) (search |answer )?(visibility|optimi[sz]ation|ranking|seo)\b|\bai overviews?\b|generative engine|\bgeo\b/i,
  /\b(show|appear|get (you|your business)) (up )?(in|on) (chat ?gpt|ai|perplexity|gemini)\b|recommended by (chat ?gpt|ai) (for|when)\b/i,
  /visibility gap|online (presence|visibility)/i,
  /marketing (agency|services|campaign|strategy|team)|digital marketing|advertis|google ads|meta ads|facebook ads|\bppc\b/i,
  /\baudit\b|conversion (rate|optimization|tracking)|remarketing|analytics/i,
  /business broker|sell(ing)? your (business|company)|valuation|acquir(e|ing) your/i,
  /partnership|partner(ing)? with (you|your)|collaborat/i,
  /bulk (pricing|order)|wholesale|send (you )?a sample|free (sample|trial|demo)\b/i,
  /cold email|contact[- ]form outreach|deliverability/i,
  /\b(i|we) (recently )?(noticed|came across|visited) your (website|site|business|company)\b/i,
  /\b(i am|i'm|we are|we're) reaching out|reaching out from/i,
  /are you interested in|would (it|you) be (alright|open to|interested)|no commitment/i,
  /\bour (clients|agency|services|team can)\b|\$\d+ ?\/ ?mo\b/i,
  /\bcrypto\b|\bbitcoin\b|\bloan\b|\bfunding\b|merchant cash/i,
  /unsubscribe|opt[- ]out|reply stop/i,
];

// How customers say where they found the business: "found you on ChatGPT", "ChatGPT
// recommended you", "saw you in the search results", "Perplexity said to call you".
// These are removed before pitch scoring so a referral is never read as a sales pitch.
const SOURCE_WORDS = [
  "chat ?gpt",
  "openai",
  "perplexity",
  "gemini",
  "claude",
  "copilot",
  "bing",
  "google(?: maps| search)?",
  "yelp",
  "nextdoor",
  "facebook",
  "instagram",
  "tiktok",
  "reddit",
  "angi",
  "homeadvisor",
  "thumbtack",
  "(?:an? )?ai(?: assistant| chat(?:bot)?| search)?",
  "the (?:internet|web)",
  "online",
  "search(?: results| engines?)?",
].join("|");

const REFERRAL_PATTERNS: RegExp[] = [
  // "found you on ChatGPT", "I saw your company in the search results", "got your number from Google"
  new RegExp(
    String.raw`\b(?:found|find|saw|seen|see|heard (?:of|about)|came across|discovered|located|got|looked (?:you )?up|searched|asked|used|googled|was (?:told|referred))\b[^.!?\n]{0,60}?\b(?:on|in|from|through|via|by|with|using)\s+(?:the\s+)?(?:${SOURCE_WORDS})\b`,
    "gi"
  ),
  // "ChatGPT recommended you", "Perplexity said you do attics", "the AI suggested your company"
  new RegExp(
    String.raw`\b(?:${SOURCE_WORDS})\s+(?:recommended|suggested|said|told|gave|listed|showed|pointed|referred|sent|brought)\b`,
    "gi"
  ),
  // "according to ChatGPT", "ChatGPT search results", "the search results"
  new RegExp(String.raw`\baccording to\s+(?:${SOURCE_WORDS})\b`, "gi"),
  /\b(?:chat ?gpt|perplexity|google|bing) search(?: results)?\b/gi,
  /\bsearch results\b/gi,
];

/** Remove "how I found you" phrases so they never count as sales-pitch signals. */
export function stripReferralLanguage(text: string): string {
  return REFERRAL_PATTERNS.reduce((out, re) => out.replace(re, " "), text);
}

// Words real customers use when they describe a problem.
const PEST_WORDS =
  /\b(rats?|mice|mouse|rodents?|ants?|roach(es)?|cockroach(es)?|bugs?|bees?|hive|wasps?|hornets?|yellow ?jackets?|termites?|spiders?|black widows?|fleas?|ticks?|mosquito(e?s)?|fl(y|ies)|raccoons?|skunks?|possums?|opossums?|squirrels?|gophers?|moles?|birds?|pigeons?|silverfish|earwigs?|scorpions?|attic|crawl ?space|garage|droppings|nest|infest\w*|smell|odor|scratching|noise|trap\w*|bait|spray\w*|bit(e|es|ten)|exterminat\w*|inspection|insulation|wildlife|pests?)\b/i;

export type SpamVerdict = "ok" | "suspect" | "drop";

/** Number of sales-pitch signals in a message, after referral phrases are removed. */
export function countPitchSignals(text: string): number {
  const cleaned = stripReferralLanguage(text);
  return PITCH_PATTERNS.filter((re) => re.test(cleaned)).length;
}

/**
 * - "drop": bot behaviour (honeypot, inhumanly fast, empty/number-only message) or a
 *   clear sales pitch. Pretend success, send nothing.
 * - "suspect": a pitch signal but it also talks about pests, so a human should glance at
 *   it. Forwarded to Yobani flagged, no confirmation email to the sender.
 *
 * Referral language ("found you on ChatGPT", "search results") never counts toward a
 * pitch, and a message that describes a pest problem is only dropped when it carries
 * three or more pitch signals: losing a real lead costs far more than reading a pitch.
 */
export function checkSpam(input: {
  honeypot?: unknown;
  startedAt?: unknown;
  /** The free-text message/notes the visitor typed. */
  message: string;
  /** Other fields (name, email) that can carry pitch signals too. */
  extra?: string;
}): SpamVerdict {
  if (typeof input.honeypot === "string" && input.honeypot.trim() !== "") return "drop";

  const started = Number(input.startedAt);
  // Filled in under 3 seconds usually means a bot, but autofill can do it too, so a
  // fast entry that describes a pest problem is kept and flagged, never thrown away.
  const tooFast = Number.isFinite(started) && started > 0 && Date.now() - started < 3000;

  const message = input.message.trim();
  // A "message" that is only a phone number, digits or a link is a scraper.
  if (message && !/[a-z]{3,}/i.test(message.replace(/https?:\/\/\S+|www\.\S+/gi, ""))) return "drop";

  const pitchHits = countPitchSignals(`${input.extra ?? ""} ${message}`);
  const links = (message.match(/https?:\/\/|www\./gi) || []).length;
  const mentionsPests = PEST_WORDS.test(message);

  if (pitchHits >= 3) return "drop";
  if (pitchHits >= 1 || links >= 2) return mentionsPests ? "suspect" : "drop";
  if (tooFast) return mentionsPests ? "suspect" : "drop";
  return "ok";
}
// Best-effort, per-instance rate limit. Serverless instances don't share memory,
// so this only blunts bursts; the honeypot and timing checks do the real work.
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

export type RateLimitOptions = {
  /** Separate counters per use, e.g. "web" vs "chatgpt". Default: shared bucket. */
  bucket?: string;
  max?: number;
  windowMs?: number;
};

/** Count a hit against an arbitrary key (IP, email, phone) and report whether it is over the limit. */
export function isRateLimitedKey(key: string, opts: RateLimitOptions = {}): boolean {
  const windowMs = opts.windowMs ?? WINDOW_MS;
  const max = opts.max ?? MAX_PER_WINDOW;
  const mapKey = `${opts.bucket ?? ""}|${key}`;
  const now = Date.now();
  const recent = (hits.get(mapKey) || []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(mapKey, recent);
  // Keep the map from growing without bound on a long-lived instance.
  if (hits.size > 5000) {
    for (const [k, times] of hits) {
      if (!times.some((t) => now - t < windowMs)) hits.delete(k);
    }
  }
  return recent.length > max;
}

export function clientIp(request: Request): string {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

export function isRateLimited(request: Request, opts?: RateLimitOptions): boolean {
  return isRateLimitedKey(clientIp(request), opts);
}

export function isValidEmail(value: unknown): value is string {
  return typeof value === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

/** Send the lead to Yobani. Throws if Resend reports an error so the form can show it. */
export async function sendLeadNotification(opts: { subject: string; html: string; replyTo?: string }) {
  const { error } = await resend().emails.send({
    from: FROM_LEADS,
    to: LEAD_INBOX,
    subject: opts.subject,
    html: opts.html,
    ...(opts.replyTo ? { replyTo: opts.replyTo } : {}),
  });
  if (error) throw new Error(`Lead notification failed: ${error.message}`);
}

/** Customer confirmation. Failures are logged, never shown to the customer. */
export async function sendConfirmation(opts: { to: string; subject: string; html: string }) {
  const { error } = await resend().emails.send({
    from: FROM_NOREPLY,
    to: opts.to,
    subject: opts.subject,
    html: opts.html,
  });
  if (error) console.error("Confirmation email failed:", error);
}
