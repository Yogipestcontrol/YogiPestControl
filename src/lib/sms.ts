import { SITE_CONFIG } from "@/lib/constants";

// One plain sentence per service, used to start the prefilled text.
const SERVICE_SENTENCES: Record<string, string> = {
  "rodent-control": "I have a problem with rats or mice",
  "cockroach-control": "I have a cockroach problem",
  "ant-control": "I have an ant problem",
  "wasp-control": "I have wasps around my place",
  "bee-removal": "I have bees that need to be removed",
  "mosquito-control": "I have a mosquito problem",
  "fly-control": "I have a fly problem",
  "spider-control": "I have a spider problem",
  "tick-flea-treatment": "I have a flea or tick problem",
  "exclusion-repairs": "I need some openings sealed up so pests stop getting in",
  "attic-cleanout": "I need my attic cleaned out",
  "bed-bug-treatment": "I think I have bed bugs",
  "wildlife-trapping": "I have an animal getting in",
  "dead-animal-removal": "I think there is a dead animal at my place",
  "commercial-pest-control": "I need pest control for my business",
  "gopher-control": "I have gophers in my yard",
};

/** E.164 form of the business phone, e.g. +17143238262. */
export function smsNumber(): string {
  const digits = SITE_CONFIG.phone.replace(/\D/g, "");
  return digits.length === 10 ? `+1${digits}` : `+${digits}`;
}

/** Prefilled text body. Uses the page's city and service when known. */
export function smsBody(opts: { city?: string | null; service?: string | null } = {}): string {
  const sentence = (opts.service && SERVICE_SENTENCES[opts.service]) || "I have a pest problem";
  const where = opts.city ? ` in ${opts.city}` : "";
  return `Hi Yobani, ${sentence}${where}. Can you take a look? I can send photos.`;
}

/**
 * sms: link with a prefilled body. The "?&body=" form opens the composer with
 * the body filled in on both iOS and Android.
 */
export function smsHref(opts: { city?: string | null; service?: string | null } = {}): string {
  return `sms:${smsNumber()}?&body=${encodeURIComponent(smsBody(opts))}`;
}
