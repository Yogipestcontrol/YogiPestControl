import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { jobStories, publishedJobStories, publishedJobStoriesForService } from "@/data/job-stories";
import { servicesData } from "@/data/services";
import sitemap from "@/app/sitemap";

const serviceSlugs = new Set(servicesData.map((s) => s.slug));

describe("job stories", () => {
  it("slugs are unique and services are real", () => {
    const slugs = jobStories.map((s) => s.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const s of jobStories) {
      expect(serviceSlugs.has(s.service), `${s.slug}: ${s.service}`).toBe(true);
      for (const extra of s.alsoServices ?? []) expect(serviceSlugs.has(extra), `${s.slug}: ${extra}`).toBe(true);
      expect(s.month, s.slug).toMatch(/^\d{4}-(0[1-9]|1[0-2])$/);
    }
  });

  it("copy follows the house rules (no em dashes, brand without apostrophe)", () => {
    for (const s of jobStories) {
      const text = JSON.stringify(s);
      expect(text.includes("—"), `${s.slug} has an em dash`).toBe(false);
      expect(text.includes("Yogi's"), `${s.slug} uses Yogi's`).toBe(false);
    }
  });

  it("every photo has alt text and a caption, and lives under /jobs/<slug>/", () => {
    for (const s of jobStories) {
      expect(s.photos.length, s.slug).toBeGreaterThan(0);
      for (const p of s.photos) {
        expect(p.alt.trim(), p.src).not.toBe("");
        expect(p.caption.trim(), p.src).not.toBe("");
        expect(p.src.startsWith(`/jobs/${s.slug}/`), p.src).toBe(true);
      }
    }
  });

  it("published stories have their photos in public/", () => {
    for (const s of publishedJobStories()) {
      for (const p of s.photos) expect(existsSync(join(process.cwd(), "public", p.src)), p.src).toBe(true);
    }
  });

  it("drafts never show on service pages or in the sitemap", () => {
    const drafts = jobStories.filter((s) => !s.published).map((s) => s.slug);
    for (const svc of serviceSlugs) {
      for (const s of publishedJobStoriesForService(svc)) expect(drafts).not.toContain(s.slug);
    }
    const urls = sitemap().map((e) => e.url);
    for (const d of drafts) expect(urls.some((u) => u.endsWith(`/jobs/${d}`))).toBe(false);
    if (publishedJobStories().length === 0) expect(urls.some((u) => u.endsWith("/jobs"))).toBe(false);
  });
});
