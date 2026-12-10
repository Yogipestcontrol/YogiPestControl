"use client";

import Image from "next/image";
import { Clock, Phone, ShieldCheck, Star } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { GOOGLE_PROFILE } from "@/data/reviews";
import { FreeInspectionForm } from "@/components/FreeInspectionForm";

const reviewsLabel = `${GOOGLE_PROFILE.rating.toFixed(1)} from ${GOOGLE_PROFILE.reviewCount} Google reviews`;

/** Compact trust strip shown under the form heading on phones and tablets. */
function TrustStrip() {
  return (
    <div className="mt-5 flex items-center gap-3 rounded-xl border border-border bg-background p-3 lg:hidden">
      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-border">
        <Image
          src="/images/heroes/real-photo-3.jpg"
          alt="Yobani Arreola, owner of Yogis Pest Control"
          fill
          sizes="200px"
          className="origin-[72%_26%] scale-[3.2] object-cover object-[72%_26%]"
        />
      </div>
      <ul className="min-w-0 space-y-0.5 text-sm text-foreground">
        <li>
          <a
            href={GOOGLE_PROFILE.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold underline decoration-border underline-offset-4 hover:text-primary"
          >
            <Star className="h-3.5 w-3.5 shrink-0 fill-accent text-accent" aria-hidden="true" />
            {reviewsLabel}
          </a>
        </li>
        <li className="text-muted">CA license {SITE_CONFIG.license}</li>
        <li className="text-muted">Yobani calls back 8 AM to 8 PM, 7 days</li>
      </ul>
    </div>
  );
}

/** Desktop trust column beside the form. */
function TrustColumn() {
  return (
    <aside aria-label="About Yobani" className="hidden lg:block">
      <div className="sticky top-28 overflow-hidden rounded-2xl border border-border bg-surface">
        <div className="relative aspect-[4/5]">
          <Image
            src="/images/heroes/real-photo-3.jpg"
            alt="Yobani Arreola, owner of Yogis Pest Control, treating around a home"
            fill
            sizes="340px"
            className="object-cover object-[60%_20%]"
          />
        </div>
        <div className="p-6">
          <p className="text-lg font-bold text-foreground">{SITE_CONFIG.owner}</p>
          <p className="mb-5 text-sm text-muted">Owner. He comes out to your place himself.</p>
          <ul className="space-y-3 text-sm text-foreground">
            <li>
              <a
                href={GOOGLE_PROFILE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-6 items-center gap-2 font-semibold underline decoration-border underline-offset-4 hover:text-primary"
              >
                <Star className="h-4 w-4 shrink-0 fill-accent text-accent" aria-hidden="true" />
                {reviewsLabel}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              CA license {SITE_CONFIG.license}
            </li>
            <li className="flex items-center gap-2">
              <Clock className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              Yobani calls back 8 AM to 8 PM, 7 days
            </li>
          </ul>
        </div>
      </div>
    </aside>
  );
}

/**
 * /book: a short callback request (name, phone, city, what's going on) that is sent on
 * the first screen. Address, ZIP, a preferred day and time and email are optional extras
 * on the success screen. Links can prefill ?city= and ?service= (or ?pest=).
 */
export default function BookPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-primary section-divider">
        <Image src="/images/heroes/hero-book.jpg" alt="" fill priority sizes="100vw" className="object-cover opacity-35" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/65 to-primary/50" />
        <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-16 text-center sm:pb-32 sm:pt-20">
          <h1 className="mb-4 text-4xl font-extrabold text-white sm:text-5xl">
            Book a Free Pest Inspection
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-white/70">
            Leave your name and number and Yobani will call you to set up a time. Serving Orange
            County and southeast Los Angeles County. City not listed? Call {SITE_CONFIG.phone}.
          </p>
        </div>
      </section>

      {/* Callback form */}
      <section className="bg-background py-20">
        <div className="mx-auto grid max-w-2xl gap-10 px-4 lg:max-w-5xl lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
          <div>
            <div className="relative rounded-2xl border border-border bg-surface p-6 sm:p-10">
              <FreeInspectionForm
                form="book"
                prefillFromUrl
                intro={
                  <div className="mb-3">
                    <h2 className="mb-2 text-2xl font-bold text-foreground">Ask for a call back</h2>
                    <p className="text-muted">
                      Four quick questions. No address or time needed yet, you can sort that out
                      with Yobani on the phone.
                    </p>
                    <TrustStrip />
                  </div>
                }
              />
            </div>

            {/* Phone CTA */}
            <div className="mt-8 text-center">
              <p className="mb-2 text-sm text-muted">Rather talk now? Call us directly:</p>
              <a
                href={SITE_CONFIG.phoneTel}
                className="inline-flex min-h-11 items-center gap-2 text-lg font-bold text-primary hover:text-primary-light"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                {SITE_CONFIG.phone}
              </a>
            </div>
          </div>

          <TrustColumn />
        </div>
      </section>
    </>
  );
}
