import { describe, expect, it } from "vitest";
import { SERVICE_CITIES } from "@/lib/constants";
import { CITY_DATA } from "@/data/cities";
import { getCityContent } from "@/data/city-content";
import { CITY_SERVICE_PAGES } from "@/data/city-services";
import { servicesData } from "@/data/services";

describe("city registry and pages", () => {
  it("every service city has a city page and the slugs match", () => {
    expect(CITY_DATA.map((c) => c.slug).sort()).toEqual(SERVICE_CITIES.map((c) => c.slug).sort());
  });

  it("every city page has upgraded content", () => {
    for (const c of CITY_DATA) expect(getCityContent(c.slug), c.slug).toBeTruthy();
  });

  it("city x service pages are unique and point at real cities and services", () => {
    const keys = CITY_SERVICE_PAGES.map((p) => `${p.citySlug}/${p.serviceSlug}`);
    expect(new Set(keys).size).toBe(keys.length);
    for (const p of CITY_SERVICE_PAGES) {
      expect(CITY_DATA.some((c) => c.slug === p.citySlug), p.citySlug).toBe(true);
      expect(servicesData.some((s) => s.slug === p.serviceSlug), p.serviceSlug).toBe(true);
    }
  });

  it("nearby links only point at existing city pages", () => {
    for (const c of CITY_DATA) {
      for (const n of getCityContent(c.slug)?.nearby ?? []) {
        expect(CITY_DATA.some((x) => x.slug === n), `${c.slug} -> ${n}`).toBe(true);
      }
    }
  });
});

import { readdirSync, readFileSync } from "node:fs";
import { blogPosts } from "@/data/blog-posts";
import { pestsData } from "@/data/pests";
import { SERVICES } from "@/lib/constants";

describe("internal links in content data", () => {
  const files = readdirSync(new URL("../src/data/", import.meta.url)).filter((f) => f.endsWith(".ts"));
  const hrefs = new Set<string>();
  for (const f of files) {
    const text = readFileSync(new URL(`../src/data/${f}`, import.meta.url), "utf8");
    for (const m of text.matchAll(/(?:href:\s*|\]\()"?(\/[a-z0-9\-/?=&]*)/g)) hrefs.add(m[1]);
  }
  const staticRoutes = new Set([
    "/", "/services", "/areas-we-serve", "/pests", "/blog", "/about", "/contact", "/book", "/free-inspection",
    "/faq", "/pest-control-cost", "/reviews", "/pest-quiz", "/es", "/privacy", "/terms",
  ]);
  const exists = (href: string): boolean => {
    const [path, query] = href.split("?");
    const parts = path.replace(/\/$/, "").split("/").filter(Boolean);
    if (path === "/book" && query) {
      const q = new URLSearchParams(query);
      const pest = q.get("pest");
      const city = q.get("city");
      return (!pest || pest === "other" || SERVICES.some((s) => s.slug === pest)) && (!city || SERVICE_CITIES.some((c) => c.slug === city));
    }
    if (staticRoutes.has(path.replace(/\/$/, "") || "/")) return true;
    if (parts[0] === "services") return servicesData.some((s) => s.slug === parts[1]);
    if (parts[0] === "pests") return pestsData.some((p) => p.slug === parts[1]);
    if (parts[0] === "blog" && parts[1] === "category") return true;
    if (parts[0] === "blog") return blogPosts.some((p) => p.slug === parts[1]);
    if (parts[0] === "areas-we-serve" && parts.length === 2) return CITY_DATA.some((c) => c.slug === parts[1]);
    if (parts[0] === "areas-we-serve" && parts.length === 3)
      return CITY_SERVICE_PAGES.some((p) => p.citySlug === parts[1] && p.serviceSlug === parts[2]);
    return true; // other paths (images, api) are not checked here
  };

  it("every internal href resolves to a page", () => {
    const broken = [...hrefs].filter((h) => !exists(h));
    expect(broken).toEqual([]);
  });
});

import { existsSync } from "node:fs";
import { getCityHeroImage } from "@/lib/images";

describe("city hero images", () => {
  it("every city hero path exists on disk", () => {
    for (const c of CITY_DATA) {
      const src = getCityHeroImage(c.slug);
      expect(existsSync(new URL(`../public${src}`, import.meta.url)), `${c.slug}: ${src}`).toBe(true);
    }
  });
  it("falls back for an unknown city", () => {
    expect(getCityHeroImage("not-a-city")).toBe("/images/heroes/hero-areas.jpg");
  });
});
