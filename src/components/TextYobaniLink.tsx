"use client";

import type { ReactNode } from "react";
import { MessageSquare } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { smsHref } from "@/lib/sms";
import { trackTextClick } from "@/lib/analytics";

/**
 * "Text Yobani" link. Opens the phone's messaging app with a prefilled note
 * (city and service when the page knows them) and fires a GA4 event.
 */
export function TextYobaniLink({
  city,
  service,
  location,
  className,
  children,
  ariaLabel,
}: {
  /** City display name, e.g. "Irvine". */
  city?: string | null;
  /** Service slug, e.g. "rodent-control". */
  service?: string | null;
  /** Analytics label for where the link sits, e.g. "header". */
  location: string;
  className?: string;
  children?: ReactNode;
  ariaLabel?: string;
}) {
  return (
    <a
      href={smsHref({ city, service })}
      onClick={() => trackTextClick(location)}
      className={className}
      aria-label={ariaLabel ?? `Text Yobani at ${SITE_CONFIG.phone}. You can send a photo of the problem.`}
    >
      {children ?? (
        <>
          <MessageSquare className="h-4 w-4 shrink-0" aria-hidden />
          Text Yobani
        </>
      )}
    </a>
  );
}
