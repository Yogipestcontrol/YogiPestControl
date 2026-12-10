import { after } from "next/server";
import type { LeadSource } from "@/lib/lead-source";

/**
 * Copy a lead into Yogis Office (app.yogispestcontrol.com) so it shows up in the /leads inbox.
 * Runs after the response is sent, never throws, gives up after 4 seconds, and does nothing
 * unless OFFICE_INTAKE_URL and OFFICE_INTAKE_SECRET are both set. The emails stay the source
 * of truth; this is a convenience copy.
 */

export type OfficeLeadSource = "web_booking" | "contact" | "free_inspection" | "chatgpt";

export type OfficeLead = {
  source: OfficeLeadSource;
  name: string;
  email?: string | null;
  phone?: string | null;
  address?: string | null;
  city?: string | null;
  zip?: string | null;
  pest?: string | null;
  preferredDate?: string | null;
  preferredWindow?: string | null;
  message?: string | null;
  /**
   * Optional: how the visitor found us. `channel` is the short name ("ChatGPT", "Google",
   * "Direct"); the rest is the raw landing path, referrer host and utm tags. The office
   * side can ignore it until it has somewhere to put it.
   */
  leadSource?: (LeadSource & { channel: string }) | null;
};

async function post(lead: OfficeLead & { externalId: string }): Promise<void> {
  const url = process.env.OFFICE_INTAKE_URL;
  const secret = process.env.OFFICE_INTAKE_SECRET;
  if (!url || !secret) return;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json", "x-intake-secret": secret },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) console.error("office intake failed:", res.status, await res.text().catch(() => ""));
  } catch (err) {
    console.error("office intake failed:", err);
  }
}

export function forwardLeadToOffice(lead: OfficeLead): void {
  if (!process.env.OFFICE_INTAKE_URL || !process.env.OFFICE_INTAKE_SECRET) return;
  // One id per submission so a retry on the office side never makes a duplicate lead.
  const withId = { ...lead, externalId: `${lead.source}-${crypto.randomUUID()}` };
  try {
    after(() => post(withId));
  } catch {
    // Outside a request (scripts): just send it.
    void post(withId);
  }
}
