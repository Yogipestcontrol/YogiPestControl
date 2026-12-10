"use client";

import { useEffect } from "react";
import { captureLeadSource } from "@/lib/lead-source-client";

/** Records where this visit came from (landing page, referrer, utm tags) on first load. Renders nothing. */
export function LeadSourceCapture() {
  useEffect(() => {
    captureLeadSource();
  }, []);
  return null;
}
