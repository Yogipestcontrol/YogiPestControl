"use client";

import { useEffect, useState } from "react";
import { Phone, MessageSquare } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { trackPhoneClick } from "@/lib/analytics";
import { TextYobaniLink } from "@/components/TextYobaniLink";

export function EmergencyButton() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const footer = document.querySelector("footer");
      if (!footer) return;
      const footerRect = footer.getBoundingClientRect();
      setVisible(footerRect.top > window.innerHeight);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center gap-2">
      <TextYobaniLink
        location="floating_bar"
        className="flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-3 text-sm font-semibold text-primary shadow-xl transition-transform hover:scale-105"
      >
        <MessageSquare className="h-5 w-5" aria-hidden />
        <span className="hidden sm:inline">Text a photo</span>
        <span className="sm:hidden">Text</span>
      </TextYobaniLink>
      <a
        href={SITE_CONFIG.phoneTel}
        onClick={() => trackPhoneClick("emergency_button")}
        className="pulse-emergency flex items-center gap-2 rounded-full bg-red-600 px-4 py-3 text-sm font-semibold text-white shadow-2xl transition-transform hover:scale-105 sm:px-5"
        aria-label="Emergency: Call Now"
      >
        <Phone className="h-5 w-5" />
        <span className="hidden sm:inline">Emergency? Call Now</span>
        <span className="sm:hidden">Call Now</span>
      </a>
    </div>
  );
}
