"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Phone, MessageSquare } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { smsNumber } from "@/lib/sms";
import { trackPhoneClick } from "@/lib/analytics";
import { TextYobaniLink } from "@/components/TextYobaniLink";

/**
 * Phone-only bottom bar with two equal actions: call Yobani or text him a photo.
 * Desktop shows nothing because the header always has the phone number there.
 *
 * It steps out of the way when the page already shows a call or text button on
 * screen (hero CTAs, the Spanish form), while a form field has focus (keyboard
 * open), and on /book. A spacer after the footer gives the page room so the bar
 * never covers the last content.
 *
 * File name kept so layout.tsx does not need to change.
 */

const ES_SMS_BODY =
  "Hola Yobani, tengo un problema de plagas. ¿Puede revisarlo? Le puedo mandar fotos.";

const BAR_HEIGHT = "calc(4rem + env(safe-area-inset-bottom))";

export function EmergencyButton() {
  const pathname = usePathname() ?? "/";
  const isSpanish = pathname === "/es" || pathname.startsWith("/es/");
  const isBook = pathname === "/book" || pathname.startsWith("/book/");

  // Keyed by path so a result from the previous page never leaks into the next one.
  const [ctaState, setCtaState] = useState({ path: "", onScreen: false });
  const ctaOnScreen = ctaState.path === pathname && ctaState.onScreen;
  const [fieldFocused, setFieldFocused] = useState(false);

  // Hide while a call/text link or the Spanish form is already on screen.
  useEffect(() => {
    if (isBook) return;
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>(
        'main a[href^="tel:"], main a[href^="sms:"], #formulario',
      ),
    );
    if (targets.length === 0 || typeof IntersectionObserver === "undefined") return;
    const onScreen = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) onScreen.add(entry.target);
          else onScreen.delete(entry.target);
        }
        setCtaState({ path: pathname, onScreen: onScreen.size > 0 });
      },
      // Only count the lower part of the screen, where the bar would sit on top of it.
      { rootMargin: "-30% 0px 0px 0px" },
    );
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, [pathname, isBook]);

  // Hide while typing so the bar does not ride up on the keyboard.
  useEffect(() => {
    const isField = (el: EventTarget | null) =>
      el instanceof HTMLElement && el.matches("input, textarea, select, [contenteditable='true']");
    const onIn = (e: FocusEvent) => isField(e.target) && setFieldFocused(true);
    const onOut = (e: FocusEvent) => isField(e.target) && setFieldFocused(false);
    document.addEventListener("focusin", onIn);
    document.addEventListener("focusout", onOut);
    return () => {
      document.removeEventListener("focusin", onIn);
      document.removeEventListener("focusout", onOut);
    };
  }, []);

  if (isBook) return null;

  const hidden = ctaOnScreen || fieldFocused;
  const callLabel = isSpanish ? "Llamar a Yobani" : "Call Yobani";
  const textLabel = isSpanish ? "Enviar foto por texto" : "Text a photo";

  return (
    <>
      {/* Room at the end of the page so the bar never covers the footer's last line. */}
      <div aria-hidden className="bg-primary md:hidden" style={{ height: BAR_HEIGHT }} />

      <div
        lang={isSpanish ? "es" : undefined}
        inert={hidden}
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-primary-dark shadow-[0_-8px_24px_rgba(0,0,0,0.18)] transition-[transform,visibility] duration-300 ease-out motion-reduce:transition-none md:hidden ${
          hidden ? "invisible translate-y-full" : "visible translate-y-0"
        }`}
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="grid h-16 grid-cols-2 gap-2 px-3 py-2">
          <a
            href={SITE_CONFIG.phoneTel}
            onClick={() => trackPhoneClick("bottom_bar")}
            className="flex items-center justify-center gap-2 rounded-xl bg-accent text-sm font-bold text-primary-dark transition-colors hover:bg-accent-light active:bg-accent-dark"
            aria-label={
              isSpanish
                ? `Llamar a Yobani al ${SITE_CONFIG.phone}`
                : `Call Yobani at ${SITE_CONFIG.phone}`
            }
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden />
            {callLabel}
          </a>
          <TextYobaniLink
            location="bottom_bar"
            href={isSpanish ? `sms:${smsNumber()}?&body=${encodeURIComponent(ES_SMS_BODY)}` : undefined}
            ariaLabel={
              isSpanish
                ? `Enviar un texto con foto a Yobani al ${SITE_CONFIG.phone}`
                : undefined
            }
            className="flex items-center justify-center gap-2 rounded-xl border border-white/25 text-sm font-semibold text-white transition-colors hover:bg-white/10 active:bg-white/15"
          >
            <MessageSquare className="h-4 w-4 shrink-0" aria-hidden />
            {textLabel}
          </TextYobaniLink>
        </div>
      </div>
    </>
  );
}
