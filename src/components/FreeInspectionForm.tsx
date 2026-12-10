"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { CheckCircle, Loader2, Phone } from "lucide-react";
import { SITE_CONFIG, SERVICES, SERVICE_CITIES, COUNTY_LABEL, type ServiceCounty } from "@/lib/constants";
import { trackBookingFormSubmit } from "@/lib/analytics";
import { useFormGuard } from "@/components/FormGuard";

/**
 * Short callback request used on /book and /free-inspection: name, phone, city and
 * what's going on. It is sent right away to /api/booking. The success screen then offers
 * an optional second form (address, ZIP, preferred day and time, email, notes) that is
 * sent as extra details for the same request. Nothing is scheduled until Yobani calls,
 * so this never says "booked".
 */

// Keep in sync with TIME_SLOTS in src/lib/inspection-request.ts (the API checks them).
const TIME_SLOTS = [
  "8:00 AM - 10:00 AM",
  "10:00 AM - 12:00 PM",
  "12:00 PM - 2:00 PM",
  "2:00 PM - 4:00 PM",
  "4:00 PM - 6:00 PM",
  "6:00 PM - 8:00 PM",
];

const CITY_GROUPS = (["Orange", "Los Angeles"] as ServiceCounty[]).map((county) => ({
  label: COUNTY_LABEL[county],
  cities: SERVICE_CITIES.filter((c) => c.county === county).sort((a, b) => a.name.localeCompare(b.name)),
}));

const inputClass =
  "w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";
const labelClass = "mb-1.5 block text-sm font-medium text-foreground";

export type ShortForm = { name: string; phone: string; city: string; pestType: string; notes: string };
type DetailsForm = { address: string; zip: string; date: string; time: string; email: string; notes: string };

const EMPTY_SHORT: ShortForm = { name: "", phone: "", city: "", pestType: "", notes: "" };
const EMPTY_DETAILS: DetailsForm = { address: "", zip: "", date: "", time: "", email: "", notes: "" };

// Unsent answers survive a reload (people and browser agents both do this mid-form).
const DRAFT_KEY = "yogis-callback-draft";

/** Match ?pest= / ?service= / ?city= by slug or name, e.g. ?service=rodent-control or ?city=Santa%20Ana. */
function matchOption<T extends { slug: string; name: string }>(list: readonly T[], value: string | null) {
  if (!value) return "";
  const norm = (v: string) => v.trim().toLowerCase().replace(/[\s_-]+/g, " ");
  const k = norm(value);
  return list.find((o) => norm(o.slug) === k || norm(o.name) === k)?.slug ?? "";
}

function todayISO() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

const phoneDigits = (v: string) => v.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");

type ShortErrorKey = "name" | "phone" | "city" | "pestType";

/** Input id for each required field, in the order they appear on the form. */
const SHORT_FIELD_IDS: Record<ShortErrorKey, string> = {
  name: "cb-name",
  phone: "cb-phone",
  city: "cb-city",
  pestType: "cb-pest",
};

/** Missing or invalid fields on the short form, with the message shown under each. Exported for tests. */
export function getShortErrors(f: ShortForm): Partial<Record<ShortErrorKey, string>> {
  const errors: Partial<Record<ShortErrorKey, string>> = {};
  if (f.name.trim() === "") errors.name = "Please enter your name.";
  if (phoneDigits(f.phone).length < 10) errors.phone = "Enter a phone number with the area code.";
  if (f.city === "") errors.city = "Pick your city from the list.";
  if (f.pestType === "" && f.notes.trim() === "") errors.pestType = "Pick a pest or type what you're hearing or seeing.";
  return errors;
}

const errorClass = "mt-1.5 text-sm font-medium text-red-700 [.dark_&]:text-red-400";

export function FreeInspectionForm({
  form = "free-inspection",
  prefillFromUrl = false,
  intro,
}: {
  /** Heading/intro shown above the short form only (hidden on the success screen). */
  intro?: ReactNode;
  /** Which page this sits on. Tells Yobani's office inbox where the lead came from. */
  form?: "book" | "free-inspection";
  /** Read ?city=, ?service= (or ?pest=) from the URL and keep an unsent draft in this tab. */
  prefillFromUrl?: boolean;
} = {}) {
  const [short, setShort] = useState<ShortForm>(EMPTY_SHORT);
  const [details, setDetails] = useState<DetailsForm>(EMPTY_DETAILS);
  const [status, setStatus] = useState<"idle" | "loading" | "sent" | "error">("idle");
  const [detailsStatus, setDetailsStatus] = useState<"idle" | "loading" | "sent" | "error">("idle");
  const [minDate] = useState(todayISO);
  const { guard, honeypot } = useFormGuard();

  useEffect(() => {
    if (!prefillFromUrl) return;
    let draft: Partial<ShortForm> = {};
    try {
      const saved = sessionStorage.getItem(DRAFT_KEY);
      if (saved) draft = JSON.parse(saved) as Partial<ShortForm>;
    } catch {
      // Storage blocked or bad JSON: start fresh.
    }
    const params = new URLSearchParams(window.location.search);
    const pestParam = params.get("service") ?? params.get("pest");
    const fromUrl: Partial<ShortForm> = {};
    const pest = pestParam === "other" ? "other" : matchOption(SERVICES, pestParam);
    const city = matchOption(SERVICE_CITIES, params.get("city"));
    if (pest) fromUrl.pestType = pest;
    if (city) fromUrl.city = city;
    if (!Object.keys(draft).length && !Object.keys(fromUrl).length) return;
    setShort((prev) => {
      const next = { ...prev };
      for (const k of Object.keys(EMPTY_SHORT) as (keyof ShortForm)[]) {
        const v = fromUrl[k] ?? draft[k];
        if (typeof v === "string") next[k] = v;
      }
      return next;
    });
  }, [prefillFromUrl]);

  useEffect(() => {
    if (!prefillFromUrl) return;
    try {
      if (status === "sent") sessionStorage.removeItem(DRAFT_KEY);
      else sessionStorage.setItem(DRAFT_KEY, JSON.stringify(short));
    } catch {
      // Storage unavailable; the in-memory state still works.
    }
  }, [short, status, prefillFromUrl]);

  const setShortField = (field: keyof ShortForm, value: string) => setShort((prev) => ({ ...prev, [field]: value }));
  const setDetailsField = (field: keyof DetailsForm, value: string) =>
    setDetails((prev) => ({ ...prev, [field]: value }));

  // Field errors, in form order. Only shown after the first send attempt, then they
  // update live as the visitor fixes each field.
  const [showErrors, setShowErrors] = useState(false);
  const shortErrors = getShortErrors(short);
  const errors = showErrors ? shortErrors : {};
  const canSend = Object.keys(shortErrors).length === 0;

  const sendShort = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "loading") return;
    if (!canSend) {
      setShowErrors(true);
      const first = (Object.keys(SHORT_FIELD_IDS) as ShortErrorKey[]).find((k) => shortErrors[k]);
      if (first) document.getElementById(SHORT_FIELD_IDS[first])?.focus();
      return;
    }
    setStatus("loading");
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...short, ...guard, stage: "callback", form }),
      });
      if (!res.ok) throw new Error("Failed");
      trackBookingFormSubmit({ pestType: short.pestType || "not-given", city: short.city, form: `callback_${form}` });
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const zipOk = !details.zip || /^\d{5}$/.test(details.zip);
  const addressOk = !details.address.trim() || details.address.trim().length >= 5;
  const emailOk = !details.email.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email.trim());
  const hasDetails = Object.values(details).some((v) => v.trim() !== "");
  const canSendDetails = hasDetails && zipOk && addressOk && emailOk;

  const sendDetails = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!canSendDetails || detailsStatus === "loading") return;
    setDetailsStatus("loading");
    // The server needs a pest or a note; reuse the first note if both are empty here.
    const notes = details.notes.trim() || (short.pestType ? "" : short.notes);
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: short.name,
          phone: short.phone,
          city: short.city,
          pestType: short.pestType,
          ...details,
          notes,
          ...guard,
          stage: "details",
          form,
        }),
      });
      if (!res.ok) throw new Error("Failed");
      setDetailsStatus("sent");
    } catch {
      setDetailsStatus("error");
    }
  };

  const callLink = (
    <a href={SITE_CONFIG.phoneTel} className="font-semibold text-primary underline">
      {SITE_CONFIG.phone}
    </a>
  );

  if (status === "sent") {
    return (
      <div className="relative">
        <div className="text-center" role="status">
          <CheckCircle className="mx-auto mb-4 h-12 w-12 text-green-600" aria-hidden="true" />
          <h2 className="mb-2 text-2xl font-bold text-foreground">Got it. Yobani will call you to set up a time.</h2>
          <p className="text-sm text-muted">
            He&apos;ll call {short.phone}. Want to talk sooner? Call {callLink}.
          </p>
        </div>

        {detailsStatus === "sent" ? (
          <p className="mt-8 rounded-lg border border-border bg-background p-4 text-center text-sm text-foreground" role="status">
            Thanks, Yobani has your extra details too.
          </p>
        ) : (
          <form
            onSubmit={sendDetails}
            noValidate
            aria-label="Optional details for your request"
            className="mt-8 border-t border-border pt-8"
          >
            {honeypot}
            <h3 className="mb-1 text-lg font-bold text-foreground">Optional: add a few details</h3>
            <p className="mb-6 text-sm text-muted">
              This helps Yobani plan the visit. Skip it if you&apos;d rather sort it out on the phone.
            </p>
            <div className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label htmlFor="cb-address" className={labelClass}>Street address</label>
                  <input
                    id="cb-address"
                    name="address"
                    type="text"
                    maxLength={200}
                    autoComplete="street-address"
                    value={details.address}
                    onChange={(e) => setDetailsField("address", e.target.value)}
                    placeholder="123 Main St, Apt 4"
                    aria-invalid={!addressOk}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="cb-zip" className={labelClass}>ZIP code</label>
                  <input
                    id="cb-zip"
                    name="zip"
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]{5}"
                    maxLength={5}
                    autoComplete="postal-code"
                    value={details.zip}
                    onChange={(e) => setDetailsField("zip", e.target.value.replace(/\D/g, ""))}
                    placeholder="92701"
                    aria-invalid={!zipOk}
                    className={inputClass}
                  />
                </div>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="cb-date" className={labelClass}>Day that works for you</label>
                  <input
                    id="cb-date"
                    name="date"
                    type="date"
                    min={minDate}
                    suppressHydrationWarning
                    value={details.date}
                    onChange={(e) => setDetailsField("date", e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="cb-time" className={labelClass}>Time of day</label>
                  <select
                    id="cb-time"
                    name="time"
                    value={details.time}
                    onChange={(e) => setDetailsField("time", e.target.value)}
                    className={inputClass}
                  >
                    <option value="">Any time</option>
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>{slot}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="cb-email" className={labelClass}>Email</label>
                <input
                  id="cb-email"
                  name="email"
                  type="email"
                  maxLength={254}
                  autoComplete="email"
                  inputMode="email"
                  value={details.email}
                  onChange={(e) => setDetailsField("email", e.target.value)}
                  placeholder="you@example.com"
                  aria-invalid={!emailOk}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="cb-notes" className={labelClass}>Anything else?</label>
                <textarea
                  id="cb-notes"
                  name="notes"
                  rows={3}
                  maxLength={2000}
                  value={details.notes}
                  onChange={(e) => setDetailsField("notes", e.target.value)}
                  placeholder="Where you see them, how long it's been going on, gate code"
                  className={inputClass}
                />
                <p className="mt-1.5 text-xs text-muted">
                  Have photos? Mention it here and text them to {SITE_CONFIG.phone}.
                </p>
              </div>
            </div>
            {detailsStatus === "error" && (
              <p role="alert" className="mt-4 text-sm text-red-600">
                That didn&apos;t go through, but your callback request did. You can tell Yobani on the phone or call {callLink}.
              </p>
            )}
            <button
              type="submit"
              disabled={!canSendDetails || detailsStatus === "loading"}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3.5 text-base font-semibold text-white transition-all hover:bg-primary-light disabled:cursor-not-allowed disabled:opacity-50"
            >
              {detailsStatus === "loading" ? (
                <><Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> Sending...</>
              ) : (
                "Send these details"
              )}
            </button>
          </form>
        )}
      </div>
    );
  }

  return (
    <form
      id="booking-form"
      name="callback"
      aria-label="Request a call back for a free pest inspection"
      noValidate
      onSubmit={sendShort}
      className="relative flex flex-col gap-5"
    >
      {intro}
      {honeypot}
      <div>
        <label htmlFor="cb-name" className={labelClass}>Your name *</label>
        <input
          id="cb-name"
          name="name"
          type="text"
          required
          maxLength={100}
          autoComplete="name"
          value={short.name}
          onChange={(e) => setShortField("name", e.target.value)}
          placeholder="Maria Lopez"
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? "cb-name-error" : undefined}
          className={inputClass}
        />
        {errors.name && <p id="cb-name-error" className={errorClass}>{errors.name}</p>}
      </div>
      <div>
        <label htmlFor="cb-phone" className={labelClass}>Phone number *</label>
        <input
          id="cb-phone"
          name="phone"
          type="tel"
          required
          maxLength={30}
          autoComplete="tel"
          inputMode="tel"
          value={short.phone}
          onChange={(e) => setShortField("phone", e.target.value)}
          placeholder="(714) 555-0123"
          aria-invalid={errors.phone ? true : undefined}
          aria-describedby={errors.phone ? "cb-phone-error" : undefined}
          className={inputClass}
        />
        {errors.phone && <p id="cb-phone-error" className={errorClass}>{errors.phone}</p>}
      </div>
      <div>
        <label htmlFor="cb-city" className={labelClass}>City *</label>
        <select
          id="cb-city"
          name="city"
          required
          autoComplete="address-level2"
          value={short.city}
          onChange={(e) => setShortField("city", e.target.value)}
          aria-invalid={errors.city ? true : undefined}
          aria-describedby={errors.city ? "cb-city-error cb-city-help" : "cb-city-help"}
          className={inputClass}
        >
          <option value="" disabled>Select your city</option>
          {CITY_GROUPS.map((group) => (
            <optgroup key={group.label} label={group.label}>
              {group.cities.map((c) => (
                <option key={c.slug} value={c.slug}>{c.name}</option>
              ))}
            </optgroup>
          ))}
        </select>
        {errors.city && <p id="cb-city-error" className={errorClass}>{errors.city}</p>}
        <p id="cb-city-help" className="mt-1.5 text-xs text-muted">City not listed? Call {callLink} and ask.</p>
      </div>
      <div>
        <label htmlFor="cb-pest" className={labelClass}>What&apos;s going on? *</label>
        <select
          id="cb-pest"
          name="pestType"
          autoComplete="off"
          value={short.pestType}
          onChange={(e) => setShortField("pestType", e.target.value)}
          aria-invalid={errors.pestType ? true : undefined}
          aria-describedby={errors.pestType ? "cb-pest-error" : undefined}
          className={inputClass}
        >
          <option value="">Pick a pest, or describe it below</option>
          {SERVICES.map((s) => (
            <option key={s.slug} value={s.slug}>{s.name}</option>
          ))}
          <option value="other">Other / Not sure</option>
        </select>
        <label htmlFor="cb-short-notes" className="sr-only">Describe the problem</label>
        <input
          id="cb-short-notes"
          name="notes"
          type="text"
          maxLength={300}
          value={short.notes}
          onChange={(e) => setShortField("notes", e.target.value)}
          placeholder="e.g. scratching in the attic at night"
          aria-invalid={errors.pestType ? true : undefined}
          aria-describedby={errors.pestType ? "cb-pest-error" : undefined}
          className={`${inputClass} mt-3`}
        />
        {errors.pestType && <p id="cb-pest-error" className={errorClass}>{errors.pestType}</p>}
      </div>
      {status === "error" && (
        <p role="alert" className="text-sm text-red-600">
          Something went wrong sending your request. Please call us at {callLink}.
        </p>
      )}
      <button
        type="submit"
        disabled={status === "loading"}
        className="flex min-h-12 items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3.5 text-base font-semibold text-primary-dark transition-all hover:bg-accent-light hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
      >
        {status === "loading" ? (
          <><Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> Sending...</>
        ) : (
          <><Phone className="h-5 w-5" aria-hidden="true" /> Call Me Back</>
        )}
      </button>
      <p className="text-center text-xs text-muted">Free inspection. No obligation. Yobani calls you to pick a time.</p>
      <p className="text-center text-sm">
        <Link href="/es#formulario" hrefLang="es" lang="es" className="font-semibold text-primary underline hover:text-primary-light">
          Se habla español: use el formulario en español
        </Link>
      </p>
    </form>
  );
}
