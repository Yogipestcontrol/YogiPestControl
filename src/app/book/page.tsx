"use client";

import Image from "next/image";
import { Phone } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { FreeInspectionForm } from "@/components/FreeInspectionForm";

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
        <div className="mx-auto max-w-2xl px-4">
          <div className="relative rounded-2xl border border-border bg-surface p-8 sm:p-10">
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
      </section>
    </>
  );
}
