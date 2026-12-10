import { describe, expect, it } from "vitest";
import { smsBody, smsHref, smsNumber } from "@/lib/sms";
import { getSeasonalAlert } from "@/components/SeasonalBanner";

describe("Text Yobani link", () => {
  it("uses the business number in E.164 form", () => {
    expect(smsNumber()).toBe("+17143238262");
  });

  it("prefills city and service when known", () => {
    expect(smsBody({ city: "Irvine", service: "rodent-control" })).toBe(
      "Hi Yobani, I have a problem with rats or mice in Irvine. Can you take a look? I can send photos."
    );
  });

  it("falls back to a generic message", () => {
    expect(smsBody()).toBe("Hi Yobani, I have a pest problem. Can you take a look? I can send photos.");
    expect(smsBody({ service: "not-a-service" })).toContain("I have a pest problem");
  });

  it("builds an sms: link that works on iOS and Android", () => {
    const href = smsHref({ city: "Irvine" });
    expect(href.startsWith("sms:+17143238262?&body=")).toBe(true);
    expect(decodeURIComponent(href.split("body=")[1])).toContain("in Irvine");
  });

  it("has no em dashes in the message", () => {
    expect(smsBody({ city: "Irvine", service: "attic-cleanout" })).not.toMatch(/—/);
  });
});

describe("Seasonal banner", () => {
  it("shows roof rat season December through February", () => {
    for (const m of [11, 0, 1]) {
      const a = getSeasonalAlert(m);
      expect(a.link).toBe("/blog/rats-in-attic-noises-at-night");
      expect(a.secondary?.link).toBe("/book?pest=rodent-control");
    }
  });

  it("keeps the other seasons", () => {
    expect(getSeasonalAlert(3).link).toBe("/services/ant-control");
    expect(getSeasonalAlert(6).link).toBe("/services/mosquito-control");
    expect(getSeasonalAlert(9).link).toBe("/services/rodent-control");
  });
});
