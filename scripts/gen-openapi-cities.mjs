// Regenerates the city enum in public/openapi.json (the custom GPT Action schema) from
// SERVICE_CITIES in src/lib/constants.ts, so the Action accepts exactly the cities the
// site, booking form and MCP server accept.
//
//   node scripts/gen-openapi-cities.mjs          rewrite public/openapi.json
//   node scripts/gen-openapi-cities.mjs --check  exit 1 if it is out of date
//
// After changing the schema, re-import it in the GPT editor (Actions > Import from URL).
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const constantsPath = `${root}src/lib/constants.ts`;
const openapiPath = `${root}public/openapi.json`;

const source = readFileSync(constantsPath, "utf8");
const block = source.match(/export const SERVICE_CITIES[^=]*=\s*\[([\s\S]*?)\n\];/);
if (!block) throw new Error("SERVICE_CITIES not found in src/lib/constants.ts");
const names = [...block[1].matchAll(/name:\s*"([^"]+)"/g)].map((m) => m[1]);
if (names.length < 40) throw new Error(`Only found ${names.length} cities; check the parser.`);
if (new Set(names).size !== names.length) throw new Error("Duplicate city names in SERVICE_CITIES.");

const raw = readFileSync(openapiPath, "utf8");
const spec = JSON.parse(raw);
const city = spec.components.schemas.InspectionRequest.properties.city;
city.enum = names;
const next = `${JSON.stringify(spec, null, 2)}\n`;

if (process.argv.includes("--check")) {
  if (next.replace(/\r\n/g, "\n") !== raw.replace(/\r\n/g, "\n")) {
    console.error("public/openapi.json is out of date. Run: node scripts/gen-openapi-cities.mjs");
    process.exit(1);
  }
  console.log(`openapi.json city enum matches SERVICE_CITIES (${names.length} cities).`);
} else {
  writeFileSync(openapiPath, next);
  console.log(`Wrote ${names.length} cities to public/openapi.json.`);
}
