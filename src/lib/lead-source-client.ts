import { EMPTY_LEAD_SOURCE, referrerHostname, sanitizeLeadSource, type LeadSource } from "@/lib/lead-source";

/**
 * Browser side of lead source tracking. The first page load of a visit records where the
 * visitor came from in sessionStorage; lead forms read it back and send it along.
 * Session-only, so it resets when the tab is closed.
 */

const KEY = "yogis-lead-source";

function readStored(): LeadSource | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? sanitizeLeadSource(JSON.parse(raw)) : null;
  } catch {
    return null;
  }
}

/** Record the landing page, referrer and utm tags once per visit. Safe to call on every page. */
export function captureLeadSource(): LeadSource {
  if (typeof window === "undefined") return { ...EMPTY_LEAD_SOURCE };
  const stored = readStored();
  if (stored) return stored;
  const params = new URLSearchParams(window.location.search);
  const source = sanitizeLeadSource({
    landingPath: window.location.pathname,
    referrerHost: referrerHostname(document.referrer, window.location.hostname),
    utmSource: params.get("utm_source") ?? "",
    utmMedium: params.get("utm_medium") ?? "",
    utmCampaign: params.get("utm_campaign") ?? "",
  });
  try {
    sessionStorage.setItem(KEY, JSON.stringify(source));
  } catch {
    // Storage blocked: the form still sends what this page can see.
  }
  return source;
}

/** The visit's lead source, capturing it now if the first page didn't. */
export function getLeadSource(): LeadSource {
  return captureLeadSource();
}
