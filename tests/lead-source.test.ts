import { describe, expect, it } from "vitest";
import { describeLeadSource, leadChannel, referrerHostname, sanitizeLeadSource } from "@/lib/lead-source";

describe("leadChannel: referrer to source", () => {
  const cases: [string, string][] = [
    ["chatgpt.com", "ChatGPT"],
    ["chat.openai.com", "ChatGPT"],
    ["perplexity.ai", "Perplexity"],
    ["gemini.google.com", "Gemini"],
    ["copilot.microsoft.com", "Copilot"],
    ["claude.ai", "Claude"],
    ["google.com", "Google"],
    ["google.co.uk", "Google"],
    ["com.google.android.googlequicksearchbox", "Google"],
    ["bing.com", "Bing"],
    ["duckduckgo.com", "DuckDuckGo"],
    ["search.yahoo.com", "Yahoo"],
    ["m.yelp.com", "Yelp"],
    ["nextdoor.com", "Nextdoor"],
    ["l.facebook.com", "Facebook"],
    ["instagram.com", "Instagram"],
    ["angi.com", "Angi"],
    ["somebodysblog.net", "somebodysblog.net"],
  ];
  it.each(cases)("%s -> %s", (host, label) => {
    expect(leadChannel({ referrerHost: host })).toBe(label);
  });

  it("is Direct with no referrer or utm tags", () => {
    expect(leadChannel({})).toBe("Direct");
    expect(leadChannel(null)).toBe("Direct");
  });

  it("prefers utm_source over the referrer", () => {
    expect(leadChannel({ utmSource: "chatgpt.com", referrerHost: "google.com" })).toBe("ChatGPT");
    expect(leadChannel({ utmSource: "gmb" })).toBe("Google Business Profile");
    expect(leadChannel({ utmSource: "newsletter" })).toBe("newsletter");
  });

  it("calls paid Google traffic Google Ads", () => {
    expect(leadChannel({ utmSource: "google", utmMedium: "cpc" })).toBe("Google Ads");
    expect(leadChannel({ referrerHost: "google.com", utmMedium: "organic" })).toBe("Google");
  });

  it("does not mistake look-alike hosts", () => {
    expect(leadChannel({ referrerHost: "angiogram.example.com" })).toBe("angiogram.example.com");
    expect(leadChannel({ referrerHost: "notchatgpt.com" })).toBe("notchatgpt.com");
  });
});

describe("referrerHostname", () => {
  it("returns the external hostname without www", () => {
    expect(referrerHostname("https://www.google.com/search?q=rats", "yogispestcontrol.com")).toBe("google.com");
    expect(referrerHostname("https://chatgpt.com/", "yogispestcontrol.com")).toBe("chatgpt.com");
  });
  it("ignores our own site and junk", () => {
    expect(referrerHostname("https://yogispestcontrol.com/services", "yogispestcontrol.com")).toBe("");
    expect(referrerHostname("https://www.yogispestcontrol.com/", "yogispestcontrol.com")).toBe("");
    expect(referrerHostname("", "yogispestcontrol.com")).toBe("");
    expect(referrerHostname("not a url", "yogispestcontrol.com")).toBe("");
  });
});

describe("sanitizeLeadSource", () => {
  it("keeps clean values and drops unknown keys", () => {
    const s = sanitizeLeadSource({
      landingPath: "/services/rodent-control?x=1",
      referrerHost: "WWW.Google.com",
      utmSource: "ChatGPT.com",
      utmMedium: "referral",
      utmCampaign: "winter rats",
      email: "someone@example.com",
    });
    expect(s).toEqual({
      landingPath: "/services/rodent-control",
      referrerHost: "google.com",
      utmSource: "chatgpt.com",
      utmMedium: "referral",
      utmCampaign: "winter rats",
    });
  });

  it("rejects markup, bad paths and overlong values", () => {
    const s = sanitizeLeadSource({
      landingPath: "//evil.example.com/x",
      referrerHost: "<script>",
      utmSource: "<b>hi</b>",
      utmCampaign: "a".repeat(500),
    });
    expect(s.landingPath).toBe("");
    expect(s.referrerHost).toBe("");
    expect(s.utmSource).toBe("");
    expect(s.utmCampaign.length).toBeLessThanOrEqual(80);
    expect(sanitizeLeadSource("nope")).toEqual(sanitizeLeadSource(null));
  });
});

describe("describeLeadSource", () => {
  it("writes one readable line", () => {
    expect(describeLeadSource({ referrerHost: "chatgpt.com", landingPath: "/" })).toBe("ChatGPT (chatgpt.com), landed on /");
    expect(describeLeadSource({})).toMatch(/^Direct/);
    expect(describeLeadSource({ utmSource: "google", utmMedium: "cpc", utmCampaign: "rats" })).toBe(
      "Google Ads (utm: google / cpc / rats)"
    );
  });
});
