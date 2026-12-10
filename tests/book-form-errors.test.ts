import { describe, expect, it } from "vitest";
import { getShortErrors } from "@/components/FreeInspectionForm";

const valid = { name: "Maria", phone: "(714) 555-0123", city: "santa-ana", pestType: "rodent-control", notes: "" };

describe("Book form field errors", () => {
  it("passes a complete form", () => {
    expect(getShortErrors(valid)).toEqual({});
  });

  it("accepts a note in place of a pest", () => {
    expect(getShortErrors({ ...valid, pestType: "", notes: "scratching in the attic" })).toEqual({});
  });

  it("flags every missing field, in form order", () => {
    const errors = getShortErrors({ name: " ", phone: "555-0123", city: "", pestType: "", notes: " " });
    expect(Object.keys(errors)).toEqual(["name", "phone", "city", "pestType"]);
    for (const msg of Object.values(errors)) expect(msg).not.toMatch(/\u2014/);
  });

  it("accepts a leading 1 on an 11-digit number", () => {
    expect(getShortErrors({ ...valid, phone: "1-714-555-0123" }).phone).toBeUndefined();
  });
});
