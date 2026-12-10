"use client";

import { useEffect } from "react";

/**
 * Sets <html lang> for one route without a second root layout. The root layout
 * hard-codes lang="en"; this switches it once the page hydrates and puts it back
 * when the visitor navigates away (client-side navigation keeps the same <html>).
 *
 * Google renders with JS, and screen readers pick up the change after hydration.
 * The server HTML still says "en", so the full fix is for src/app/layout.tsx to
 * read the locale (for example from a header set in middleware for /es paths).
 */
export function HtmlLang({ lang }: { lang: string }) {
  useEffect(() => {
    const root = document.documentElement;
    const previous = root.lang;
    root.lang = lang;
    return () => {
      root.lang = previous || "en";
    };
  }, [lang]);

  return null;
}
