import Link from "next/link";
import { Phone, MessageSquare, Mail, MapPin, Clock, ShieldCheck, Star } from "lucide-react";
import { SITE_CONFIG, SERVICES, OC_CITIES, LA_CITIES } from "@/lib/constants";
import { GOOGLE_PROFILE } from "@/data/reviews";
import { TextYobaniLink } from "@/components/TextYobaniLink";

const highPriorityCities = [
  ...OC_CITIES.filter((c) => c.priority === "high"),
  ...LA_CITIES.filter((c) => c.priority === "high"),
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-primary text-white">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Company info */}
          <div>
            <h3 className="mb-4 text-lg font-bold">
              Yogis<span className="text-accent"> Pest Control</span>
            </h3>
            <p className="mb-6 text-sm leading-relaxed text-white/70">
              Owner-operated pest control for homes and businesses in Orange County and southeast Los Angeles County, CA.
            </p>
            <div className="flex flex-col gap-3 text-sm">
              <a href={SITE_CONFIG.phoneTel} className="flex min-h-11 items-center gap-2 transition-colors hover:text-accent md:min-h-0">
                <Phone className="h-4 w-4 shrink-0" />
                {SITE_CONFIG.phone}
              </a>
              <TextYobaniLink
                location="footer"
                className="flex min-h-11 items-center gap-2 transition-colors hover:text-accent md:min-h-0"
              >
                <MessageSquare className="h-4 w-4 shrink-0" aria-hidden />
                Text Yobani a photo
              </TextYobaniLink>
              <a href={`mailto:${SITE_CONFIG.email}`} className="flex min-h-11 items-center gap-2 transition-colors hover:text-accent md:min-h-0">
                <Mail className="h-4 w-4 shrink-0" />
                {SITE_CONFIG.email}
              </a>
              <div className="flex items-center gap-2 text-white/70">
                <MapPin className="h-4 w-4 shrink-0" />
                {SITE_CONFIG.addressLine}
              </div>
              <div className="flex items-center gap-2 text-white/70">
                <ShieldCheck className="h-4 w-4 shrink-0" />
                CA SPCB License {SITE_CONFIG.license}
              </div>
              <div className="flex items-center gap-2 text-white/70">
                <ShieldCheck className="h-4 w-4 shrink-0" />
                CDFW Trapping License {SITE_CONFIG.trappingLicense}
              </div>
              <div className="text-white/70">Se habla español</div>
              <a
                href={GOOGLE_PROFILE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center gap-2 transition-colors hover:text-accent md:min-h-0"
              >
                <Star className="h-4 w-4 shrink-0 fill-accent text-accent" />
                {GOOGLE_PROFILE.rating.toFixed(1)} stars, {GOOGLE_PROFILE.reviewCount} Google reviews
              </a>
              <div className="flex items-center gap-2 text-white/70">
                <Clock className="h-4 w-4 shrink-0" />
                {SITE_CONFIG.hours}
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-accent">Services</h4>
            <ul className="grid grid-cols-2 gap-x-4 md:flex md:flex-col md:gap-2">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex min-h-11 items-center md:min-h-0 text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service areas */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-accent">Service Areas</h4>
            <ul className="grid grid-cols-2 gap-x-4 md:flex md:flex-col md:gap-2">
              {highPriorityCities.map((city) => (
                <li key={city.slug}>
                  <Link
                    href={`/areas-we-serve/${city.slug}`}
                    className="inline-flex min-h-11 items-center md:min-h-0 text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {city.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/areas-we-serve"
                  className="inline-flex min-h-11 items-center md:min-h-0 text-sm font-medium text-accent transition-colors hover:text-accent-light"
                >
                  View All Areas →
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-accent">Quick Links</h4>
            <ul className="grid grid-cols-2 gap-x-4 md:flex md:flex-col md:gap-2">
              <li><Link href="/about" className="inline-flex min-h-11 items-center md:min-h-0 text-sm text-white/70 transition-colors hover:text-white">About Us</Link></li>
              <li><Link href="/blog" className="inline-flex min-h-11 items-center md:min-h-0 text-sm text-white/70 transition-colors hover:text-white">Blog</Link></li>
              <li><Link href="/pests" className="inline-flex min-h-11 items-center md:min-h-0 text-sm text-white/70 transition-colors hover:text-white">Pest Library</Link></li>
              <li><Link href="/pest-control-cost" className="inline-flex min-h-11 items-center md:min-h-0 text-sm text-white/70 transition-colors hover:text-white">Pricing Guide</Link></li>
              <li><Link href="/pest-quiz" className="inline-flex min-h-11 items-center md:min-h-0 text-sm text-white/70 transition-colors hover:text-white">Pest Identifier Quiz</Link></li>
              <li><Link href="/faq" className="inline-flex min-h-11 items-center md:min-h-0 text-sm text-white/70 transition-colors hover:text-white">FAQ</Link></li>
              <li><Link href="/reviews" className="inline-flex min-h-11 items-center md:min-h-0 text-sm text-white/70 transition-colors hover:text-white">Reviews</Link></li>
              <li><Link href="/contact" className="inline-flex min-h-11 items-center md:min-h-0 text-sm text-white/70 transition-colors hover:text-white">Contact</Link></li>
              <li><Link href="/book" className="inline-flex min-h-11 items-center md:min-h-0 text-sm font-medium text-accent transition-colors hover:text-accent-light">Book Free Inspection →</Link></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-white/50 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. {SITE_CONFIG.licenseLabel}. {SITE_CONFIG.trappingLicenseLabel}.
          </p>
          <div className="flex gap-4">
            <Link href="/privacy" className="inline-flex min-h-11 items-center md:min-h-0 hover:text-white/70">Privacy</Link>
            <Link href="/terms" className="inline-flex min-h-11 items-center md:min-h-0 hover:text-white/70">Terms</Link>
            <Link href="/sitemap.xml" className="inline-flex min-h-11 items-center md:min-h-0 hover:text-white/70">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
