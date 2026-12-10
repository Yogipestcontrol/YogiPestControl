import { leadChannel } from "@/lib/lead-source";
import { getLeadSource } from "@/lib/lead-source-client";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

function gtag(...args: unknown[]) {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag(...args);
  }
}

/**
 * How the visitor found us, sent once per successful lead form. Channel, utm tags and
 * landing path only: never names, phone numbers, emails or addresses.
 */
export function trackLeadSource(form: string) {
  const source = getLeadSource();
  gtag("event", "lead_source", {
    form_type: form,
    lead_channel: leadChannel(source),
    referrer_host: source.referrerHost || "(none)",
    utm_source: source.utmSource || "(none)",
    utm_medium: source.utmMedium || "(none)",
    utm_campaign: source.utmCampaign || "(none)",
    landing_path: source.landingPath || "(unknown)",
  });
}

// Form submissions
export function trackContactFormSubmit(service?: string) {
  gtag("event", "generate_lead", {
    event_category: "contact_form",
    event_label: service || "general",
    value: 1,
  });
  trackLeadSource("contact_form");
}

export function trackBookingFormSubmit(data: { pestType: string; city: string; form?: string }) {
  gtag("event", "generate_lead", {
    event_category: data.form || "booking_form",
    event_label: `${data.pestType} - ${data.city}`,
    value: 1,
  });
  trackLeadSource(data.form || "booking_form");
}

// Phone call clicks
export function trackPhoneClick(location: string) {
  gtag("event", "phone_call_click", {
    event_category: "engagement",
    event_label: location,
    value: 1,
  });
}

// Text message (sms:) clicks
export function trackTextClick(location: string) {
  gtag("event", "text_message_click", {
    event_category: "engagement",
    event_label: location,
    value: 1,
  });
}

// CTA button clicks
export function trackBookClick(location: string) {
  gtag("event", "book_inspection_click", {
    event_category: "engagement",
    event_label: location,
  });
}

// Service page views
export function trackServiceView(serviceName: string) {
  gtag("event", "view_service", {
    event_category: "engagement",
    event_label: serviceName,
  });
}

// Quiz completion
export function trackQuizComplete(result: string) {
  gtag("event", "quiz_complete", {
    event_category: "engagement",
    event_label: result,
  });
}
