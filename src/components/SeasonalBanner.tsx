"use client";

import { useSyncExternalStore } from "react";
import { AlertTriangle } from "lucide-react";
import Link from "next/link";
import { bookHref } from "@/lib/constants";
import { trackBookClick } from "@/lib/analytics";

type SeasonalAlert = {
  headline: string;
  description: string;
  link: string;
  linkText: string;
  /** Optional second action, shown as a button. */
  secondary?: { link: string; linkText: string };
};

const noopSubscribe = () => () => {};

/** Month is 0-indexed (0 = January). Exported for tests. */
export function getSeasonalAlert(month: number): SeasonalAlert {
  // December through February: roof rat season.
  if (month === 11 || month <= 1) {
    return {
      headline: "Scratching in the attic at night? It's roof rat season.",
      description: "Free inspection in Orange County and southeast LA County.",
      link: "/blog/rats-in-attic-noises-at-night",
      linkText: "What's that noise?",
      secondary: { link: bookHref({ pest: "rodent-control" }), linkText: "Book a Free Inspection" },
    };
  }
  if (month >= 2 && month <= 4) {
    return {
      headline: "Spring Alert: Ant Season Has Arrived in Orange County and LA County",
      description: "Warmer weather means ant colonies are on the move. Protect your home before they settle in.",
      link: "/services/ant-control",
      linkText: "Learn About Ant Control",
    };
  }
  if (month >= 5 && month <= 7) {
    return {
      headline: "Summer Warning: Mosquito & Wasp Activity at Peak Levels",
      description: "Breeding season is active across Orange and LA Counties. Keep your yard safe for your family.",
      link: "/services/mosquito-control",
      linkText: "Mosquito Control Services",
    };
  }
  return {
    headline: "Fall Alert: Rodents Are Seeking Indoor Shelter",
    description: "As temperatures drop, rats and mice move indoors. Seal your home before they settle in.",
    link: "/services/rodent-control",
    linkText: "Rodent Control Services",
  };
}

export function SeasonalBanner({ initialMonth }: { initialMonth?: number } = {}) {
  // Pages are pre-rendered. Hydrate with the month the server rendered with,
  // then React re-renders with the visitor's current month.
  const month = useSyncExternalStore(
    noopSubscribe,
    () => new Date().getMonth(),
    () => initialMonth ?? new Date().getMonth()
  );
  const alert = getSeasonalAlert(month);

  return (
    <div className="bg-accent/10 border-b border-accent/20">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3">
        <AlertTriangle className="h-5 w-5 shrink-0 text-accent" aria-hidden />
        <div className="flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:items-center sm:gap-2">
          <span className="text-sm font-semibold text-foreground">{alert.headline}</span>
          <span className="hidden text-sm text-muted sm:inline">{alert.description}</span>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          {alert.secondary ? (
            <>
              <Link
                href={alert.link}
                className="inline-flex min-h-11 items-center text-xs font-semibold text-primary underline underline-offset-4 hover:text-primary-light md:min-h-0"
              >
                {alert.linkText}
              </Link>
              <Link
                href={alert.secondary.link}
                onClick={() => trackBookClick("seasonal_banner")}
                className="rounded-md bg-accent px-3 py-1.5 text-xs font-semibold text-primary-dark transition-colors hover:bg-accent-light"
              >
                {alert.secondary.linkText}
              </Link>
            </>
          ) : (
            <Link
              href={alert.link}
              className="rounded-md bg-accent px-3 py-1.5 text-xs font-semibold text-primary-dark transition-colors hover:bg-accent-light"
            >
              {alert.linkText}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
