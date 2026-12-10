/**
 * Where a lead came from: the page they landed on, the site that sent them, and any
 * utm_ tags on the link. Captured in the browser on the first page load of a visit
 * (src/lib/lead-source-client.ts), sent with lead forms, and cleaned again here on the
 * server because anything from the browser can be edited.
 *
 * No personal data lives in here, so the channel can also go to GA4.
 */

export type LeadSource = {
  /** Path of the first page in the visit, no query string, e.g. "/services/rodent-control". */
  landingPath: string;
  /** Hostname of document.referrer when it was another site, e.g. "chatgpt.com". */
  referrerHost: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
};

export const EMPTY_LEAD_SOURCE: LeadSource = {
  landingPath: "",
  referrerHost: "",
  utmSource: "",
  utmMedium: "",
  utmCampaign: "",
};

const LIMITS = { landingPath: 200, referrerHost: 100, utm: 80 } as const;

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function cleanPath(value: unknown): string {
  const raw = text(value).split(/[?#]/)[0];
  if (!raw.startsWith("/") || raw.startsWith("//")) return "";
  return /^\/[A-Za-z0-9\-._~/%]*$/.test(raw) ? raw.slice(0, LIMITS.landingPath) : "";
}

function cleanHost(value: unknown): string {
  const raw = text(value).toLowerCase().replace(/^www\./, "");
  return /^[a-z0-9.-]{1,100}$/.test(raw) && /[a-z0-9]/.test(raw) ? raw : "";
}

function cleanUtm(value: unknown): string {
  const raw = text(value).toLowerCase().slice(0, LIMITS.utm);
  // Letters, digits and the separators people actually use in tags.
  return /^[a-z0-9 ._+:/-]+$/.test(raw) ? raw : "";
}

/** Clean an untrusted lead-source object from a form body. Unknown keys are dropped. */
export function sanitizeLeadSource(input: unknown): LeadSource {
  if (!input || typeof input !== "object" || Array.isArray(input)) return { ...EMPTY_LEAD_SOURCE };
  const o = input as Record<string, unknown>;
  return {
    landingPath: cleanPath(o.landingPath),
    referrerHost: cleanHost(o.referrerHost),
    utmSource: cleanUtm(o.utmSource),
    utmMedium: cleanUtm(o.utmMedium),
    utmCampaign: cleanUtm(o.utmCampaign),
  };
}

/** Hostname from a referrer URL ("" if none, unreadable or the same site). */
export function referrerHostname(referrer: string, ownHost?: string): string {
  if (!referrer) return "";
  try {
    const url = new URL(referrer);
    const host = cleanHost(url.hostname || url.host);
    if (!host) return "";
    const own = ownHost ? cleanHost(ownHost) : "";
    if (own && (host === own || host.endsWith(`.${own}`) || own.endsWith(`.${host}`))) return "";
    return host;
  } catch {
    return "";
  }
}

// Checked in order, first match wins. Each test runs on a hostname or a utm_source value.
const CHANNELS: { label: string; test: RegExp }[] = [
  { label: "ChatGPT", test: /(^|\.)(chatgpt\.com|openai\.com)$|^chat ?gpt|^openai/ },
  { label: "Perplexity", test: /(^|\.)perplexity\.ai$|^perplexity/ },
  { label: "Gemini", test: /(^|\.)(gemini|bard)\.google\.com$|^gemini/ },
  { label: "Copilot", test: /(^|\.)copilot\.microsoft\.com$|^copilot/ },
  { label: "Claude", test: /(^|\.)claude\.ai$|^claude(?![a-z])/ },
  { label: "Google Business Profile", test: /^(gmb|gbp|google ?business|google_business|googlemybusiness|google ?maps|google_maps)/ },
  { label: "Google", test: /(^|\.)google\.[a-z.]+$|^google|googlequicksearchbox/ },
  { label: "Bing", test: /(^|\.)bing\.com$|^bing(?![a-z])/ },
  { label: "DuckDuckGo", test: /(^|\.)duckduckgo\.com$|^duckduckgo|^ddg/ },
  { label: "Yahoo", test: /(^|\.)yahoo\.[a-z.]+$|^yahoo/ },
  { label: "Yelp", test: /(^|\.)yelp\.[a-z.]+$|^yelp(?![a-z])/ },
  { label: "Nextdoor", test: /(^|\.)nextdoor\.com$|^nextdoor/ },
  { label: "Facebook", test: /(^|\.)(facebook\.com|fb\.com|fb\.me)$|^(facebook|fb)\b/ },
  { label: "Instagram", test: /(^|\.)instagram\.com$|^(instagram|ig)\b/ },
  { label: "TikTok", test: /(^|\.)tiktok\.com$|^tiktok/ },
  { label: "Reddit", test: /(^|\.)reddit\.com$|^reddit(?![a-z])/ },
  { label: "YouTube", test: /(^|\.)(youtube\.com|youtu\.be)$|^youtube/ },
  { label: "Angi", test: /(^|\.)(angi\.com|angieslist\.com)$|^angi(?![a-z])/ },
  { label: "HomeAdvisor", test: /(^|\.)homeadvisor\.com$|^homeadvisor/ },
  { label: "Thumbtack", test: /(^|\.)thumbtack\.com$|^thumbtack/ },
];

const PAID = /^(cpc|ppc|paid|paidsearch|paid[_ -]?search|paid[_ -]?social|ads?|display|sem)$/;

function channelFor(value: string): string | null {
  if (!value) return null;
  return CHANNELS.find((c) => c.test.test(value))?.label ?? null;
}

/**
 * Short channel name for reports and GA4: "ChatGPT", "Google", "Google Ads", "Yelp",
 * "Direct", or the referring hostname when it is a site we don't have a name for.
 * utm_source wins over the referrer because it is set on purpose.
 */
export function leadChannel(source: Partial<LeadSource> | null | undefined): string {
  const utmSource = (source?.utmSource ?? "").toLowerCase();
  const utmMedium = (source?.utmMedium ?? "").toLowerCase();
  const host = (source?.referrerHost ?? "").toLowerCase();
  const named = channelFor(utmSource) ?? channelFor(host);
  if (named === "Google" && PAID.test(utmMedium)) return "Google Ads";
  if (named) return named;
  if (utmSource) return utmSource;
  if (host) return host;
  return "Direct";
}

/** One plain-English line for Yobani's lead email, e.g. "ChatGPT (chatgpt.com), landed on /services/rodent-control". */
export function describeLeadSource(source: Partial<LeadSource> | null | undefined): string {
  const channel = leadChannel(source);
  const bits: string[] = [];
  if (source?.referrerHost && source.referrerHost.toLowerCase() !== channel.toLowerCase()) bits.push(source.referrerHost);
  const utm = [source?.utmSource, source?.utmMedium, source?.utmCampaign].filter(Boolean).join(" / ");
  if (utm) bits.push(`utm: ${utm}`);
  let line = channel === "Direct" ? "Direct (typed the address, a bookmark, or no referrer)" : channel;
  if (bits.length) line += ` (${bits.join(", ")})`;
  if (source?.landingPath) line += `, landed on ${source.landingPath}`;
  return line;
}
