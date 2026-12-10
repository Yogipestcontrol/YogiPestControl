"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, MessageSquare } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { heroImages } from "@/lib/images";
import { trackPhoneClick, trackBookClick } from "@/lib/analytics";
import { TextYobaniLink } from "@/components/TextYobaniLink";

/**
 * Progressive reveal that never hides content: the band is fully visible in the server
 * HTML, with no JS, in full-page captures and with reduced motion. When JS runs, motion
 * is allowed and the block starts below the fold, it gets a small upward slide (transform
 * only, never opacity) as it scrolls into view.
 */
function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Already on screen (or above it): leave it alone.
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    el.style.transform = "translateY(24px)";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        el.style.transition = `transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`;
        el.style.transform = "";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -60px 0px" }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      el.style.transform = "";
      el.style.transition = "";
    };
  }, [delay]);

  return <div ref={ref}>{children}</div>;
}

export function CTABanner({
  headline = "Ready to Get Rid of Pests?",
  subtext = "Schedule your free inspection. Open 7 days a week, 8 AM to 8 PM.",
  bookHref = "/book",
  textCity,
  textService,
}: {
  headline?: string;
  subtext?: string;
  /** Booking link, ideally prefilled: /book?pest=<service>&city=<city>. */
  bookHref?: string;
  /** City name for the prefilled "Text Yobani" message. */
  textCity?: string;
  /** Service slug for the prefilled "Text Yobani" message. */
  textService?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-primary py-20 sm:py-24">
      <Image
        src={heroImages.services}
        alt=""
        fill
        className="object-cover opacity-25"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-primary/70 via-primary/80 to-primary/90" />
      <div className="relative mx-auto max-w-7xl px-4 text-center">
        <Reveal delay={0.1}>
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            {headline}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">{subtext}</p>
        </Reveal>
        <Reveal delay={0.25}>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href={bookHref}
              onClick={() => trackBookClick("cta_banner")}
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-8 py-4 text-base font-bold text-primary-dark shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-light hover:shadow-[0_8px_25px_rgba(212,168,67,0.4)]"
            >
              Book Free Inspection
            </Link>
            <a
              href={SITE_CONFIG.phoneTel}
              onClick={() => trackPhoneClick("cta_banner")}
              className="inline-flex items-center gap-2 rounded-xl border-2 border-white/30 px-8 py-4 text-base font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white/10"
            >
              <Phone className="h-5 w-5" />
              Call {SITE_CONFIG.phone}
            </a>
          </div>
          <TextYobaniLink
            city={textCity}
            service={textService}
            location="cta_banner"
            className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-white/80 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white"
          >
            <MessageSquare className="h-4 w-4 shrink-0" aria-hidden /> Or text Yobani a photo of the problem
          </TextYobaniLink>
        </Reveal>
      </div>
    </section>
  );
}
