import type { Metadata } from "next";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { Archivo, Manrope, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { EmergencyButton } from "@/components/EmergencyButton";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SmoothScroll } from "@/components/SmoothScroll";
import { LeadSourceCapture } from "@/components/LeadSourceCapture";
import { SITE_CONFIG, SERVICES, SERVICE_CITIES } from "@/lib/constants";
import { BUSINESS_ID, DEFAULT_OG_IMAGE, SERVED_COUNTIES, serviceId } from "@/lib/seo";

// Highest-value jobs first in the offer catalog.
const SPECIALTY_SLUGS = ["rodent-control", "exclusion-repairs", "attic-cleanout", "wildlife-trapping"];
const CATALOG = [
  ...SPECIALTY_SLUGS.map((slug) => SERVICES.find((s) => s.slug === slug)!),
  ...SERVICES.filter((s) => !SPECIALTY_SLUGS.includes(s.slug)),
];

const GA_ID = "G-NSXT0LW7GZ";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

// Condensed display face for the homepage headlines (echoes the lettering on the truck).
const archivo = Archivo({
  variable: "--font-condensed",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: "Pest Control in Orange County & LA County, CA | Yogis Pest Control",
    template: "%s | Yogis Pest Control",
  },
  description:
    "Owner-operated pest control in Orange County and southeast LA County, based in Santa Ana. Rats, attic cleanouts, wildlife and more. 5.0 on Google. 714-323-8262.",
  icons: {
    icon: [
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_CONFIG.name,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    images: [DEFAULT_OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${jakarta.variable} ${archivo.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        {/* Prevent flash of wrong theme */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var theme = localStorage.getItem('theme');
                if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark');
                }
              })();
            `,
          }}
        />
        {/* Google Analytics */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_ID}', {
              page_title: document.title,
              send_page_view: true
            });
          `}
        </Script>
        {/* Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "HomeAndConstructionBusiness",
              "@id": BUSINESS_ID,
              name: "Yogis Pest Control",
              url: SITE_CONFIG.url,
              knowsLanguage: ["en", "es"],
              logo: "https://yogispestcontrol.com/images/logo-transparent.png",
              image: "https://yogispestcontrol.com/images/logo-full.jpg",
              telephone: "+1-714-323-8262",
              email: SITE_CONFIG.email,
              description:
                "Owner-operated pest control based in Santa Ana, serving homes and businesses across Orange County and southeast Los Angeles County, CA. Rodent control and exclusion, attic cleanout and insulation replacement, wildlife trapping, ants, cockroaches, bed bugs and more. Licensed by the California Structural Pest Control Board (OPR 14866) and the California Department of Fish and Wildlife for trapping (TP-10962).",
              address: {
                "@type": "PostalAddress",
                streetAddress: SITE_CONFIG.address.street,
                addressLocality: SITE_CONFIG.address.city,
                addressRegion: SITE_CONFIG.address.state,
                postalCode: SITE_CONFIG.address.zip,
                addressCountry: "US",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: SITE_CONFIG.geo.lat,
                longitude: SITE_CONFIG.geo.lng,
              },
              areaServed: [
                ...SERVED_COUNTIES,
                ...SERVICE_CITIES.map((c) => ({
                  "@type": "City",
                  name: `${c.name}, CA`,
                  containedInPlace: { "@type": "AdministrativeArea", name: `${c.county} County, CA` },
                })),
              ],
              foundingDate: SITE_CONFIG.founded,
              founder: {
                "@type": "Person",
                name: SITE_CONFIG.owner,
                jobTitle: "Owner & Licensed Pest Control Operator",
              },
              hasCredential: [
                {
                  "@type": "EducationalOccupationalCredential",
                  credentialCategory: "license",
                  name: "Structural Pest Control Operator License",
                  identifier: SITE_CONFIG.license,
                  recognizedBy: {
                    "@type": "GovernmentOrganization",
                    name: "California Structural Pest Control Board",
                    url: "https://www.pestboard.ca.gov",
                  },
                },
                {
                  "@type": "EducationalOccupationalCredential",
                  credentialCategory: "license",
                  name: "Trapping License",
                  identifier: SITE_CONFIG.trappingLicense,
                  recognizedBy: {
                    "@type": "GovernmentOrganization",
                    name: "California Department of Fish and Wildlife",
                    url: "https://wildlife.ca.gov",
                  },
                },
              ],
              openingHoursSpecification: {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday",
                  "Sunday",
                ],
                opens: "08:00",
                closes: "20:00",
              },
              priceRange: "$$",
              sameAs: [SITE_CONFIG.social.google],
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Pest Control Services",
                itemListElement: CATALOG.map((s) => ({
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    "@id": serviceId(s.slug),
                    name: s.name,
                    serviceType: s.name,
                    url: `${SITE_CONFIG.url}/services/${s.slug}`,
                  },
                })),
              },
            }),
          }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <SmoothScroll />
        <LeadSourceCapture />
        <ThemeProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <EmergencyButton />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
