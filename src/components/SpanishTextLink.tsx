"use client";

import type { ReactNode } from "react";
import { MessageSquare } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { smsNumber } from "@/lib/sms";
import { trackTextClick } from "@/lib/analytics";

/** Prefilled text in Spanish, so the customer doesn't start the chat in English. */
const BODY_ES = "Hola Yobani, tengo un problema de plagas. ¿Me puede ayudar? Le puedo mandar fotos.";

/** Spanish "text Yobani" link for /es. Same analytics event as TextYobaniLink. */
export function SpanishTextLink({
  location,
  className,
  children,
}: {
  location: string;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <a
      href={`sms:${smsNumber()}?&body=${encodeURIComponent(BODY_ES)}`}
      onClick={() => trackTextClick(location)}
      className={className}
      aria-label={`Mándele un mensaje de texto a Yobani al ${SITE_CONFIG.phone}. Puede mandar una foto del problema.`}
    >
      {children ?? (
        <>
          <MessageSquare className="h-5 w-5 shrink-0" aria-hidden />
          Mandar una foto por texto
        </>
      )}
    </a>
  );
}
