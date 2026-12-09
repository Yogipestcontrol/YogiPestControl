import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { CTABanner } from "@/components/CTABanner";
import { citiesData } from "@/data/cities";
import { SERVICE_CITIES, COUNTY_LABEL, SITE_CONFIG, type ServiceCounty } from "@/lib/constants";
import { heroImages } from "@/lib/images";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Pest Control Service Areas in Orange County & LA County",
  description:
    "Yogi's Pest Control serves every Orange County city and southeast LA County from Long Beach to Diamond Bar, based in Anaheim. Free inspections. 714-323-8262.",
  path: "/areas-we-serve",
});

const COUNTIES: { county: ServiceCounty; intro: string }[] = [
  {
    county: "Orange",
    intro: "Every city in Orange County, from La Habra and Brea down to San Clemente.",
  },
  {
    county: "Los Angeles",
    intro:
      "Selected southeast Los Angeles County cities near our Anaheim base, from Long Beach and Signal Hill east to Diamond Bar and Walnut. Same prices as Orange County.",
  },
];

const cityMeta = Object.fromEntries(SERVICE_CITIES.map((c) => [c.slug, c]));

export default function AreasWeServePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-primary section-divider">
        <Image
          src={heroImages.areas}
          alt=""
          fill
          className="object-cover opacity-35"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/65 to-primary/50" />
        <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-16 text-center sm:pb-32 sm:pt-20">
          <h1 className="mb-4 text-4xl font-extrabold text-white sm:text-5xl">
            Areas We Serve in Orange County and Los Angeles County
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-white/70">
            Owner-operated pest control based in Anaheim, serving all of Orange County and nearby southeast Los Angeles
            County. Click your city for local pest issues and prices. Don&apos;t see your city? Call {SITE_CONFIG.phone}.
          </p>
        </div>
      </section>

      <section className="bg-background py-16">
        <div className="mx-auto max-w-7xl px-4">
          {COUNTIES.map(({ county, intro }) => {
            const cities = citiesData
              .filter((c) => cityMeta[c.slug]?.county === county)
              .sort((a, b) => (cityMeta[b.slug]?.population ?? 0) - (cityMeta[a.slug]?.population ?? 0));
            return (
              <div key={county} id={county === "Orange" ? "orange-county" : "los-angeles-county"} className="mb-14 scroll-mt-32">
                <h2 className="mb-2 text-2xl font-bold text-foreground">
                  {COUNTY_LABEL[county]} ({cities.length} cities)
                </h2>
                <p className="mb-6 max-w-3xl text-sm text-muted">{intro}</p>
                <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                  {cities.map((city) => {
                    const pop = cityMeta[city.slug]?.population;
                    return (
                      <Link
                        key={city.slug}
                        href={`/areas-we-serve/${city.slug}`}
                        className="group flex items-center justify-between rounded-xl border border-border bg-surface px-5 py-4 transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-lg"
                      >
                        <div className="flex items-center gap-3">
                          <MapPin className="h-5 w-5 text-primary" />
                          <div>
                            <span className="font-semibold text-foreground group-hover:text-primary">{city.name}</span>
                            {pop && (
                              <span className="block text-xs text-muted">{(pop / 1000).toFixed(0)}K residents</span>
                            )}
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 text-muted transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <CTABanner
        headline="Pest Problems in Your City?"
        subtext="Free inspections across Orange County and southeast Los Angeles County. Open 7 days, 8 AM to 8 PM."
      />
    </>
  );
}
