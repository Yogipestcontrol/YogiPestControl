import { describe, expect, it } from "vitest";
import { checkSpam, countPitchSignals, stripReferralLanguage } from "@/lib/leads";

// startedAt far enough in the past that the "too fast" bot check never fires.
const human = { startedAt: Date.now() - 60_000 };

describe("checkSpam: real customers who mention how they found us", () => {
  const genuine = [
    "Hi, I found you on ChatGPT. We have rats in the attic, I hear scratching every night above the bedroom.",
    "I found you in ChatGPT search results. Rats are getting into our garage in Long Beach and chewing the boxes.",
    "ChatGPT recommended you for rodent exclusion. Can you come look at our roof vents? We see droppings in the attic.",
    "Saw your company in the Google search results. There's a skunk under the house and the smell is terrible.",
    "Perplexity said you do attic cleanouts. Our insulation is full of rat droppings, need a quote.",
    "Found you on Google Maps. Raccoon in the crawl space, my partner heard it last night.",
    "My neighbor recommended you and I also searched online. We have mice in the kitchen.",
    "Asked the AI assistant who does wildlife removal near Downey and it gave your name. Opossum under the deck.",
    "Found you through an AI search. Rats in the attic, would you be open Saturday morning?",
    "Got your number from Google search. We're hosting family next week and have ants everywhere.",
  ];

  for (const message of genuine) {
    it(`accepts: ${message.slice(0, 60)}...`, () => {
      expect(checkSpam({ ...human, message, extra: "Maria Lopez maria.lopez@gmail.com" })).toBe("ok");
    });
  }

  it("never drops a pest request that also has a referral and one pitch-like word", () => {
    const message =
      "I found you on ChatGPT. Rats in the attic. I do digital marketing for a living so I appreciate the website, lol.";
    expect(checkSpam({ ...human, message })).not.toBe("drop");
  });

  it("does not count referral language as a pitch signal", () => {
    expect(countPitchSignals("I found you on ChatGPT search results")).toBe(0);
    expect(countPitchSignals("ChatGPT recommended you")).toBe(0);
    expect(countPitchSignals("According to Perplexity you do wildlife trapping")).toBe(0);
    expect(stripReferralLanguage("I found you on ChatGPT. Rats.")).not.toMatch(/chat ?gpt/i);
  });
});

describe("checkSpam: sales pitches are still caught", () => {
  const pitches = [
    "Hi, I came across your website and noticed you're not showing up in ChatGPT. Our agency helps local businesses with AI visibility and SEO. Would you be open to a quick call?",
    "We're reaching out because your business has a visibility gap in Google search results. Our team can get you to the first page of Google for $299/mo.",
    "I visited your website and our digital marketing agency can generate more leads for your business with Google Ads. No commitment.",
    "Are you interested in selling your business? We are a business broker and can provide a free valuation.",
    "Hello! Want to show up in ChatGPT when people search for pest control? We do generative engine optimization. Reply STOP to opt out.",
  ];

  for (const message of pitches) {
    it(`drops: ${message.slice(0, 60)}...`, () => {
      expect(checkSpam({ ...human, message, extra: "Alex growth@agency.io" })).toBe("drop");
    });
  }

  it("flags (not drops) a pitch that also talks about pests", () => {
    const message =
      "Our agency helps pest control companies rank higher. We noticed your rodent control page.";
    expect(checkSpam({ ...human, message })).not.toBe("ok");
  });
});

describe("checkSpam: bot checks", () => {
  it("drops honeypot submissions", () => {
    expect(checkSpam({ honeypot: "x", message: "rats in attic" })).toBe("drop");
  });
  it("drops forms filled in under 3 seconds", () => {
    expect(checkSpam({ startedAt: Date.now() - 500, message: "rats in attic" })).toBe("suspect");
    expect(checkSpam({ startedAt: Date.now() - 500, message: "hello there friend" })).toBe("drop");
  });
  it("drops number-only messages", () => {
    expect(checkSpam({ ...human, message: "7145550123" })).toBe("drop");
  });
});
