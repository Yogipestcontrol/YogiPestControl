import { SITE_CONFIG, SERVICE_CITIES, COUNTY_LABEL, type ServiceCounty } from "@/lib/constants";
import { servicesData } from "@/data/services";
import { blogPosts } from "@/data/blog-posts";
import { GOOGLE_PROFILE, ANGI_PROFILE } from "@/data/reviews";
import { CITY_SERVICE_PAGES } from "@/data/city-services";
import { HUB_GUIDES } from "@/app/api/mcp/business-info";

export const dynamic = "force-static";

const SPECIALTY_SERVICES = ["rodent-control", "exclusion-repairs", "attic-cleanout", "wildlife-trapping"];

// A plain-text summary for AI assistants (https://llmstxt.org), built from site data.
export function GET() {
  const url = SITE_CONFIG.url;
  const cityLink = (c: { name: string; slug: string }) => `[${c.name}](${url}/areas-we-serve/${c.slug})`;
  const counties = (["Orange", "Los Angeles"] as ServiceCounty[]).map((county) => ({
    label: COUNTY_LABEL[county],
    cities: SERVICE_CITIES.filter((c) => c.county === county),
  }));
  const specialtyPages = CITY_SERVICE_PAGES.filter((p) => SPECIALTY_SERVICES.includes(p.serviceSlug));
  const otherLocalPages = CITY_SERVICE_PAGES.filter((p) => !SPECIALTY_SERVICES.includes(p.serviceSlug));
  const specialties = SPECIALTY_SERVICES.map((slug) => servicesData.find((s) => s.slug === slug)).filter(
    (s): s is (typeof servicesData)[number] => Boolean(s)
  );

  const body = `# ${SITE_CONFIG.name}

> Owner-operated pest control company based in Santa Ana, California, serving homes and businesses in Orange County and selected southeast Los Angeles County cities. Run by ${SITE_CONFIG.owner}, who does every inspection and job himself. Licensed by the California Structural Pest Control Board (operator license ${SITE_CONFIG.license}) and the California Department of Fish and Wildlife (trapping license ${SITE_CONFIG.trappingLicense}).

## Specialties
Rodent exclusion, attic cleanout and insulation replacement, and wildlife trapping (raccoons, opossums, skunks, squirrels), along with rodent control. Estimates include a photo of each entry point. Exclusion (sealing) work carries a one-year warranty. Trapped raccoons, skunks and opossums are removed humanely; California law does not allow them to be relocated. The exact price is quoted after the free inspection.
${specialties.map((s) => `- [${s.name}](${url}/services/${s.slug}): ${s.metaDescription}`).join("\n")}

Guides:
${HUB_GUIDES.map((g) => `- [${g.title}](${g.url})`).join("\n")}

Rodent and wildlife pages by city:
${specialtyPages.map((p) => `- [${p.h1}](${url}/areas-we-serve/${p.citySlug}/${p.serviceSlug})`).join("\n")}

## Key facts
- Phone: ${SITE_CONFIG.phone}
- Email: ${SITE_CONFIG.email}
- Hours: ${SITE_CONFIG.hours}
- Established: ${SITE_CONFIG.founded}
- Based at: ${SITE_CONFIG.addressLine} (service-area business: Yobani comes to you)
- License: CA Structural Pest Control Board ${SITE_CONFIG.license} (verify at https://www.pestboard.ca.gov)
- Trapping license: California Department of Fish and Wildlife ${SITE_CONFIG.trappingLicense}
- Google rating: ${GOOGLE_PROFILE.rating.toFixed(1)} from ${GOOGLE_PROFILE.reviewCount} reviews (${GOOGLE_PROFILE.mapsUrl})
- Angi (also HomeAdvisor) rating: ${ANGI_PROFILE.rating.toFixed(1)} from ${ANGI_PROFILE.reviewCount} reviews written there (${ANGI_PROFILE.url})
- Total: ${GOOGLE_PROFILE.reviewCount + ANGI_PROFILE.reviewCount} five-star reviews on Google and Angi
- Free inspections, open 7 days a week
- Languages: English, Spanish
- Book: ${url}/book (or call). Cities not listed below: call ${SITE_CONFIG.phone} to check coverage.

## Service area
${counties
  .map((c) => `${c.label} (${c.cities.length} cities): ${c.cities.map(cityLink).join(", ")}.`)
  .join("\n\n")}

## All services
${servicesData.map((s) => `- [${s.name}](${url}/services/${s.slug}): ${s.metaDescription}`).join("\n")}
${otherLocalPages.length ? `\nOther local service guides:\n${otherLocalPages.map((p) => `- [${p.h1}](${url}/areas-we-serve/${p.citySlug}/${p.serviceSlug})`).join("\n")}\n` : ""}
## Pricing and help
- [Pest control cost guide (same ranges in Orange and Los Angeles Counties)](${url}/pest-control-cost)
- [FAQ](${url}/faq)
- [Customer reviews](${url}/reviews)
- [About the owner](${url}/about)
- [Book a free inspection](${url}/book)
- [Pest identification library](${url}/pests)

## Articles
${blogPosts.map((p) => `- [${p.title}](${url}/blog/${p.slug})`).join("\n")}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
