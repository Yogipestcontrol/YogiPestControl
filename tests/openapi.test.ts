import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { SERVICE_CITIES } from "@/lib/constants";

describe("public/openapi.json", () => {
  it("city enum equals SERVICE_CITIES names (run scripts/gen-openapi-cities.mjs)", () => {
    const spec = JSON.parse(readFileSync(new URL("../public/openapi.json", import.meta.url), "utf8"));
    expect(spec.components.schemas.InspectionRequest.properties.city.enum).toEqual(SERVICE_CITIES.map((c) => c.name));
  });
});
