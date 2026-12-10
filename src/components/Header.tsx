"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Phone, MessageSquare, Moon, Sun, ChevronDown, ArrowRight } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { SITE_CONFIG, SERVICES } from "@/lib/constants";
import { trackPhoneClick, trackBookClick } from "@/lib/analytics";
import { TextYobaniLink } from "@/components/TextYobaniLink";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/areas-we-serve", label: "Areas We Serve" },
  { href: "/pests", label: "Pest Library" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const SERVICE_ICONS: Record<string, string> = {
  rat: "\uD83D\uDC00",
  bug: "\uD83E\uDEB3",
  ant: "\uD83D\uDC1C",
  wasp: "\uD83D\uDC1D",
  bee: "\uD83D\uDC1D",
  mosquito: "\uD83E\uDD9F",
  fly: "\uD83E\uDEB0",
  spider: "\uD83D\uDD77\uFE0F",
  tick: "\uD83E\uDEB2",
  shield: "\uD83D\uDEE1\uFE0F",
  home: "\uD83C\uDFE0",
  bed: "\uD83D\uDECF\uFE0F",
  wildlife: "\uD83E\uDD9D",
  cleanup: "\u2697\uFE0F",
};

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrollPosition, setScrollPosition] = useState(0);
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname() ?? "/";
  const isSpanish = pathname === "/es" || pathname.startsWith("/es/");

  useEffect(() => {
    const handleScroll = () => setScrollPosition(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Close the mobile menu with Escape
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const isScrolled = scrollPosition > 50;

  const linkClass = "relative text-sm font-medium text-foreground transition-colors hover:text-primary after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-accent after:transition-all after:duration-300 hover:after:w-full";

  return (
    <header className="sticky top-0 z-50 w-full">
      <nav
        className={`transition-all duration-300 ${
          "bg-surface/95 backdrop-blur-xl border-b border-border shadow-sm"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          {/* Logo */}
          <Link href="/" className="flex min-h-11 items-center gap-2.5">
            <Image
              src="/images/logo-icon.png"
              alt="Yogis Pest Control"
              width={56}
              height={56}
              className="h-10 w-10 sm:h-12 sm:w-12 object-contain"
              priority
            />
            <div className="leading-tight">
              <span className="font-[family-name:var(--font-display)] text-base sm:text-lg font-extrabold text-foreground tracking-tight">
                YOGIS
              </span>
              <span className="block font-[family-name:var(--font-display)] text-[11px] sm:text-xs font-bold text-muted tracking-widest">
                PEST CONTROL
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.slice(0, 1).map((link) => (
              <Link key={link.href} href={link.href} className={linkClass}>
                {link.label}
              </Link>
            ))}

            {/* Services mega menu trigger */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                className={`flex items-center gap-1 ${linkClass}`}
              >
                Services
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-1/2 top-full z-50 mt-4 w-[700px] -translate-x-1/2 rounded-xl border border-border bg-surface p-6 shadow-2xl"
                  >
                    {/* Header row */}
                    <div className="mb-4 flex items-center justify-between">
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">
                        Our Services
                      </h3>
                      <Link
                        href="/services"
                        className="flex items-center gap-1 text-sm font-semibold text-primary transition-colors hover:text-accent"
                      >
                        View All
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                    <div className="my-3 h-px bg-border" />

                    {/* 3-column grid */}
                    <div className="grid grid-cols-3 gap-1">
                      {SERVICES.map((service) => (
                        <Link
                          key={service.slug}
                          href={`/services/${service.slug}`}
                          className="group flex items-start gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-surface-alt"
                        >
                          <span className="mt-0.5 text-lg leading-none">
                            {SERVICE_ICONS[service.icon] || "\uD83D\uDC1B"}
                          </span>
                          <div>
                            <p className="text-sm font-medium text-foreground group-hover:text-primary">
                              {service.name}
                            </p>
                            <p className="text-xs text-muted">
                              {service.shortDesc}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {NAV_LINKS.slice(1).map((link) => (
              <Link key={link.href} href={link.href} className={linkClass}>
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {/* Phone link - desktop only */}
            <a
              href={SITE_CONFIG.phoneTel}
              onClick={() => trackPhoneClick("header")}
              className="hidden items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-primary xl:flex"
            >
              <Phone className="h-3.5 w-3.5" />
              {SITE_CONFIG.phone}
            </a>
            <TextYobaniLink
              location="header"
              className="hidden items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-primary xl:flex"
            >
              <MessageSquare className="h-3.5 w-3.5" aria-hidden />
              Text
            </TextYobaniLink>

            {/* Divider */}
            <div className="hidden h-5 w-px bg-border xl:block" />

            {/* Tap-to-call: phones and tablets (the full number shows at xl) */}
            <a
              href={SITE_CONFIG.phoneTel}
              onClick={() => trackPhoneClick("header_mobile")}
              className="inline-flex h-11 items-center gap-1.5 rounded-full bg-accent px-4 text-sm font-bold text-primary-dark transition-colors hover:bg-accent-light xl:hidden"
              aria-label={
                isSpanish
                  ? `Llamar a Yobani al ${SITE_CONFIG.phone}`
                  : `Call Yobani at ${SITE_CONFIG.phone}`
              }
            >
              <Phone className="h-4 w-4" aria-hidden />
              {isSpanish ? "Llamar" : "Call"}
            </a>

            {/* Dark mode toggle - desktop (on phones it lives in the menu) */}
            <button
              onClick={toggleTheme}
              className="hidden lg:inline-flex h-11 w-11 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface-alt hover:text-foreground"
              aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            >
              {theme === "light" ? (
                <Moon className="h-5 w-5" />
              ) : (
                <Sun className="h-5 w-5" />
              )}
            </button>

            {/* Language toggle */}
            <div className="hidden items-center gap-1 text-sm text-muted sm:flex">
              {isSpanish ? (
                <>
                  <Link href="/" hrefLang="en" className="transition-colors hover:text-primary">
                    EN
                  </Link>
                  <span aria-hidden>|</span>
                  <span className="font-semibold text-foreground" aria-current="page">ES</span>
                </>
              ) : (
                <>
                  <span className="font-semibold text-foreground" aria-current="page">EN</span>
                  <span aria-hidden>|</span>
                  <Link href="/es" hrefLang="es" lang="es" className="transition-colors hover:text-primary">
                    ES
                  </Link>
                </>
              )}
            </div>

            {/* CTA button */}
            <Link
              href="/book"
              onClick={() => trackBookClick("header")}
              className="hidden rounded-xl bg-accent px-5 py-2.5 text-sm font-bold text-primary-dark transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-light hover:shadow-lg sm:block"
            >
              Book Free Inspection
            </Link>

            {/* Animated hamburger - mobile only */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="relative flex h-11 w-11 flex-col items-center justify-center gap-1.5 lg:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
            >
              <span
                className={`block h-0.5 w-6 rounded-full transition-all duration-300 ${
                  "bg-foreground"
                } ${mobileOpen ? "translate-y-2 rotate-45" : ""}`}
              />
              <span
                className={`block h-0.5 w-6 rounded-full transition-all duration-300 ${
                  "bg-foreground"
                } ${mobileOpen ? "scale-x-0 opacity-0" : ""}`}
              />
              <span
                className={`block h-0.5 w-6 rounded-full transition-all duration-300 ${
                  "bg-foreground"
                } ${mobileOpen ? "-translate-y-2 -rotate-45" : ""}`}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu - full-screen overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-primary-dark/95 backdrop-blur-md lg:hidden"
          >
            {/* Top row: language, theme, close */}
            <div className="flex items-center justify-between gap-2 px-4 py-4">
              {isSpanish ? (
                <Link
                  href="/"
                  hrefLang="en"
                  lang="en"
                  className="flex min-h-11 items-center rounded-full border border-white/25 px-4 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                  onClick={() => setMobileOpen(false)}
                >
                  English
                </Link>
              ) : (
                <Link
                  href="/es"
                  hrefLang="es"
                  lang="es"
                  className="flex min-h-11 items-center rounded-full border border-white/25 px-4 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                  onClick={() => setMobileOpen(false)}
                >
                  Español
                </Link>
              )}
              <button
                onClick={toggleTheme}
                className="ml-auto flex min-h-11 items-center gap-2 rounded-full px-3 text-sm text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
              >
                {theme === "light" ? (
                  <Moon className="h-5 w-5" aria-hidden />
                ) : (
                  <Sun className="h-5 w-5" aria-hidden />
                )}
                {theme === "light" ? "Dark mode" : "Light mode"}
              </button>
              <button
                onClick={() => setMobileOpen(false)}
                className="relative flex h-11 w-11 flex-col items-center justify-center"
                aria-label="Close menu"
              >
                <span className="block h-0.5 w-6 translate-y-0.5 rotate-45 rounded-full bg-white transition-all" />
                <span className="block h-0.5 w-6 -translate-y-0 -rotate-45 rounded-full bg-white transition-all" />
              </button>
            </div>

            {/* Mobile nav links */}
            <div className="flex flex-col items-center justify-center gap-2 px-8 pt-4">
              {[
                { href: "/", label: "Home" },
                { href: "/services", label: "Services" },
                ...NAV_LINKS.slice(1),
              ].map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.3 }}
                >
                  <Link
                    href={link.href}
                    className="block py-3 text-center text-2xl font-semibold text-white transition-colors hover:text-accent"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              {/* Divider */}
              <motion.div
                initial={{ opacity: 0, scaleX: 0 }}
                animate={{ opacity: 1, scaleX: 1 }}
                transition={{ delay: 0.35, duration: 0.3 }}
                className="my-4 h-px w-48 bg-white/20"
              />

              {/* Phone link */}
              <motion.a
                href={SITE_CONFIG.phoneTel}
                onClick={() => trackPhoneClick("mobile_menu")}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.3 }}
                className="flex min-h-11 items-center gap-2 text-lg text-white/80 transition-colors hover:text-white"
              >
                <Phone className="h-5 w-5" aria-hidden />
                {SITE_CONFIG.phone}
              </motion.a>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.42, duration: 0.3 }}
              >
                <TextYobaniLink
                  location="mobile_menu"
                  className="mt-2 flex min-h-11 items-center gap-2 text-base text-white/70 transition-colors hover:text-white"
                >
                  <MessageSquare className="h-5 w-5" aria-hidden />
                  Text Yobani a photo
                </TextYobaniLink>
              </motion.div>

              {/* CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.3 }}
                className="mt-4 w-full max-w-xs"
              >
                <Link
                  href="/book"
                  className="btn-primary block w-full py-4 text-center text-lg"
                  onClick={() => setMobileOpen(false)}
                >
                  Book Free Inspection
                </Link>
              </motion.div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
