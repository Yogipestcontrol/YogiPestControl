import { describe, expect, it } from "vitest";
import { leadEmailSubject, validateInspection } from "@/lib/inspection-request";
import { bookingLeadEmail } from "@/lib/email-templates";

const base = { name: "Maria Lopez", phone: "714-555-0123", city: "santa-ana", pestType: "rodent-control", stage: "callback" };

describe("Spanish callback requests", () => {
  it("marks language es and tells Yobani the customer prefers Spanish", () => {
    const r = validateInspection({ ...base, language: "es" }, "web");
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.value.language).toBe("es");
    expect(leadEmailSubject(r.value, "web")).toBe("[Customer prefers Spanish] CALLBACK REQUEST: Maria Lopez - Rodent Control in Santa Ana");
  });

  it("defaults to English when no language is sent", () => {
    const web = validateInspection(base, "web");
    expect(web.ok && web.value.language).toBe("en");
    if (web.ok) expect(leadEmailSubject(web.value, "web")).not.toMatch(/Spanish/);
  });

  it("shows a Language row in the lead email only when given", () => {
    const common = { name: "A", email: "", phone: "1", pestType: "x", city: "y", address: "", mapsUrl: "", date: "", time: "", notes: "", timestamp: "now", kind: "callback" as const };
    expect(bookingLeadEmail({ ...common, language: "Customer prefers Spanish" })).toContain("Customer prefers Spanish");
    expect(bookingLeadEmail(common)).not.toContain("Customer prefers Spanish");
  });
});
