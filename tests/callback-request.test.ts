import { describe, expect, it } from "vitest";
import { leadEmailSubject, validateInspection } from "@/lib/inspection-request";

const now = new Date("2026-12-08T18:00:00Z");
const short = { name: "Maria Lopez", phone: "(562) 555-0123", city: "long-beach", pestType: "rodent-control" };

describe("website callback request (short form)", () => {
  it("accepts name, phone, city and a pest with nothing else", () => {
    const r = validateInspection(short, "web", now);
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.value.callback).toBe(true);
      expect(r.value.stage).toBe("callback");
      expect(r.value.cityName).toBe("Long Beach");
      expect(r.value.email).toBe("");
      expect(r.value.date).toBe("");
      expect(leadEmailSubject(r.value, "web")).toMatch(/^CALLBACK REQUEST: Maria Lopez/);
    }
  });

  it("accepts a short description instead of a pest pick", () => {
    const r = validateInspection({ ...short, pestType: "", notes: "scratching in the attic" }, "web", now);
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.value.pestName).toBe("Other / Not sure");
  });

  it("needs a pest or a description", () => {
    const r = validateInspection({ ...short, pestType: "" }, "web", now);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.error).toMatch(/pestType/);
  });

  it("needs name, phone and city", () => {
    for (const k of ["name", "phone", "city"] as const) {
      const r = validateInspection({ ...short, [k]: "" }, "web", now);
      expect(r.ok).toBe(false);
      if (!r.ok) expect(r.error).toMatch(k);
    }
  });

  it("needs a callable phone number", () => {
    const r = validateInspection({ ...short, phone: "555-0123" }, "web", now);
    expect(r.ok).toBe(false);
  });

  it("still checks optional fields when they are given", () => {
    expect(validateInspection({ ...short, zip: "9270" }, "web", now).ok).toBe(false);
    expect(validateInspection({ ...short, email: "not-an-email" }, "web", now).ok).toBe(false);
    expect(validateInspection({ ...short, date: "2026-12-01" }, "web", now).ok).toBe(false);
    expect(validateInspection({ ...short, time: "midnight" }, "web", now).ok).toBe(false);
    expect(validateInspection({ ...short, address: "1 A" }, "web", now).ok).toBe(false);
  });

  it("labels the optional extras as more details, not a new callback", () => {
    const r = validateInspection(
      { ...short, address: "123 Main St", zip: "90808", date: "2026-12-20", time: "10:00 AM - 12:00 PM", stage: "details" },
      "web",
      now
    );
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.value.callback).toBe(false);
      expect(r.value.stage).toBe("details");
      expect(leadEmailSubject(r.value, "web")).toMatch(/^MORE DETAILS for callback request/);
    }
  });

  it("cleans the lead source on web requests", () => {
    const r = validateInspection(
      { ...short, leadSource: { referrerHost: "chatgpt.com", landingPath: "/", utmSource: "<x>" } },
      "web",
      now
    );
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.value.leadSource.referrerHost).toBe("chatgpt.com");
      expect(r.value.leadSource.utmSource).toBe("");
    }
  });
});

describe("agents keep the full requirements", () => {
  it("rejects a short request from ChatGPT", () => {
    const r = validateInspection({ ...short, customerConfirmed: true }, "chatgpt", now);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.error).toMatch(/Missing required field\(s\): email, address, zip, date, time/);
  });
});
