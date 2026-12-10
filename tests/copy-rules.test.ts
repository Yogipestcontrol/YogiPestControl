import { describe, expect, it } from "vitest";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

// Copy rules for customer-facing text: no em dashes, and the brand is
// "Yogis Pest Control" with no apostrophe.

const ROOT = join(__dirname, "..");

function walk(dir: string, exts: string[]): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...walk(p, exts));
    else if (exts.some((e) => p.endsWith(e))) out.push(p);
  }
  return out;
}

const files = [
  ...walk(join(ROOT, "src/data"), [".ts", ".tsx", ".json", ".md", ".txt"]),
  ...walk(join(ROOT, "src/app"), [".tsx"]),
  ...walk(join(ROOT, "src/components"), [".tsx"]),
  join(ROOT, "src/lib/email-templates.ts"),
];

/** Remove block comments, JSX comments and line comments, keeping line numbers. */
function stripComments(src: string): string {
  const blank = (m: string) => m.replace(/[^\n]/g, " ");
  return src
    .replace(/\/\*[\s\S]*?\*\//g, blank)
    .replace(/(^|[^:"'`\\\w])\/\/.*$/gm, (m, pre: string) => pre + blank(m.slice(pre.length)));
}

function findHits(pattern: RegExp): string[] {
  const hits: string[] = [];
  for (const f of files) {
    const lines = stripComments(readFileSync(f, "utf8")).split("\n");
    lines.forEach((line, i) => {
      if (pattern.test(line)) hits.push(`${relative(ROOT, f)}:${i + 1}: ${line.trim().slice(0, 120)}`);
    });
  }
  return hits;
}

describe("copy rules", () => {
  it("scans a real set of files", () => {
    expect(files.length).toBeGreaterThan(20);
  });

  it("has no em dashes in customer-facing text", () => {
    expect(findHits(/—|&mdash;|&#8212;/)).toEqual([]);
  });

  it('never spells the brand "Yogi\'s Pest Control"', () => {
    expect(findHits(/Yogi['’]s Pest Control/)).toEqual([]);
  });
});
