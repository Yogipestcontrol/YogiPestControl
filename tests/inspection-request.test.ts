import { describe, expect, it } from "vitest";
import { CITY_NAMES, normalizeCity, normalizePest, validateInspection } from "@/lib/inspection-request";
import { SERVICE_CITIES } from "@/lib/constants";

const base = {
  name: "Maria Lopez",
  email: "maria@example.com",
  phone: "562-555-0123",
  pestType: "Rodent Control",
  address: "123 Main St",
  zip: "90808",
  date: "2026-12-20",
  time: "10:00 AM - 12:00 PM",
  notes: "Found you on ChatGPT. Rats in the attic.",
};
const now = new Date("2026-12-08T18:00:00Z");

describe("service area", () => {
  it("accepts Los Angeles County cities and Laguna Woods", () => {
    expect(normalizeCity("Long Beach")?.slug).toBe("long-beach");
    expect(normalizeCity("hacienda-heights")?.name).toBe("Hacienda Heights");
    expect(normalizeCity("Laguna Woods, CA")?.slug).toBe("laguna-woods");
  });

  it("lists every SERVICE_CITIES name", () => {
    expect(CITY_NAMES).toEqual(SERVICE_CITIES.map((c) => c.name));
    expect(new Set(CITY_NAMES).size).toBe(CITY_NAMES.length);
  });

  it("lets an agent book Long Beach", () => {
    const r = validateInspection({ ...base, city: "Long Beach", customerConfirmed: true }, "chatgpt-app", now);
    expect(r.ok).toBe(true);
  });

  it("tells an agent to have the customer call for an unlisted city", () => {
    const r = validateInspection({ ...base, city: "Pasadena", customerConfirmed: true }, "chatgpt", now);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.error).toMatch(/714-323-8262/);
  });
});

describe("pest aliases", () => {
  it("maps everyday words to services", () => {
    expect(normalizePest("squirrel")?.slug).toBe("wildlife-trapping");
    expect(normalizePest("rodent exclusion")?.slug).toBe("exclusion-repairs");
    expect(normalizePest("attic insulation")?.slug).toBe("attic-cleanout");
  });
});
