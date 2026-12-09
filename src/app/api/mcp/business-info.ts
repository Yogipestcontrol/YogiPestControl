import { SITE_CONFIG, SERVICES, SERVICE_CITIES, COUNTY_LABEL } from "@/lib/constants";
import { TIME_SLOTS } from "@/lib/inspection-request";

/**
 * Price ranges shown on /pest-control-cost. Keep in sync with
 * src/app/pest-control-cost/page.tsx (`priceRanges`).
 */
const PRICE_RANGES = [
  { service: "General Pest Control", oneTime: "$150 – $250", recurring: "$80 – $150/mo" },
  { service: "Rodent Control", oneTime: "$200 – $500", recurring: "$100 – $200/mo" },
  { service: "Cockroach Control", oneTime: "$150 – $300", recurring: "$80 – $150/mo" },
  { service: "Ant Control", oneTime: "$150 – $250", recurring: "$75 – $125/mo" },
  { service: "Bed Bug Treatment", oneTime: "$500 – $1,500", recurring: "N/A" },
  { service: "Wasp / Bee Removal", oneTime: "$150 – $500", recurring: "N/A" },
  { service: "Bee Hive Removal from Walls", oneTime: "$500 – $800+", recurring: "N/A" },
  { service: "Spider Control", oneTime: "$150 – $250", recurring: "$75 – $125/mo" },
  { service: "Mosquito Control", oneTime: "$150 – $300", recurring: "$100 – $175/mo" },
  { service: "Tick & Flea Treatment", oneTime: "$200 – $400", recurring: "$100 – $150/mo" },
  { service: "Wildlife Trapping", oneTime: "$250 – $600", recurring: "N/A" },
  { service: "Gopher Control", oneTime: "$250 – $600", recurring: "N/A" },
  { service: "Dead Animal Removal", oneTime: "$150 – $400", recurring: "N/A" },
  { service: "Exclusion Repairs", oneTime: "$300 – $1,500+", recurring: "N/A" },
  { service: "Attic Cleanout", oneTime: "$500 – $3,000+", recurring: "N/A" },
];

/** Long-form guides for the highest-value jobs. */
export const HUB_GUIDES = [
  { title: "Rat removal cost in Orange County and LA County", url: `${SITE_CONFIG.url}/blog/rat-removal-cost-orange-county-la-county` },
  { title: "Noises in the attic at night: rats, squirrels or raccoons?", url: `${SITE_CONFIG.url}/blog/rats-in-attic-noises-at-night` },
  { title: "Wildlife removal in Orange County and LA County", url: `${SITE_CONFIG.url}/blog/wildlife-removal-orange-county-la-county` },
  { title: "Attic cleanout and insulation replacement after rodents", url: `${SITE_CONFIG.url}/blog/attic-cleanout-insulation-replacement-after-rodents` },
] as const;

export function getBusinessInfo() {
  return {
    name: SITE_CONFIG.name,
    owner: `${SITE_CONFIG.owner} (owner-operator; does every inspection and job himself)`,
    specialties: [
      {
        name: "Rodent exclusion (sealing rat and mouse entry points)",
        page: `${SITE_CONFIG.url}/services/exclusion-repairs`,
        notes: "Estimate includes a photo of each entry point. Steel mesh, hardware cloth and sheet metal. One-year warranty on exclusion work.",
      },
      {
        name: "Attic cleanout and insulation replacement after rodents",
        page: `${SITE_CONFIG.url}/services/attic-cleanout`,
        notes: "Droppings and nesting removal, sanitizing, and insulation replacement, quoted as separate scopes.",
      },
      {
        name: "Wildlife trapping (raccoons, opossums, skunks, squirrels)",
        page: `${SITE_CONFIG.url}/services/wildlife-trapping`,
        notes: `Humane removal under CDFW trapping license ${SITE_CONFIG.trappingLicense}. California does not allow trapped raccoons, skunks or opossums to be relocated.`,
      },
      {
        name: "Rodent control (rats and mice, including roof rats in attics)",
        page: `${SITE_CONFIG.url}/services/rodent-control`,
        notes: "Trapping, sealing and follow-up visits. Relies on traps and exclusion; California restricts strong rat poisons.",
      },
    ],
    guides: HUB_GUIDES,
    license: SITE_CONFIG.licenseLabel,
    licenseNumber: SITE_CONFIG.license,
    languages: "English and Spanish (Yobani speaks Spanish with customers)",
    trappingLicense: SITE_CONFIG.trappingLicenseLabel,
    trappingLicenseNumber: SITE_CONFIG.trappingLicense,
    basedIn: SITE_CONFIG.addressLine,
    serviceArea: "Orange County and selected southeast Los Angeles County cities, California. Only the cities in citiesServed; for any other city, ask the customer to call.",
    hours: "Open 7 days a week, 8 AM to 8 PM",
    phone: SITE_CONFIG.phone,
    website: SITE_CONFIG.url,
    bookingPage: `${SITE_CONFIG.url}/book`,
    pricingPage: `${SITE_CONFIG.url}/pest-control-cost`,
    googleBusinessProfile: SITE_CONFIG.social.google,
    inspections: "Free, no-obligation inspections. Estimates for rodent, wildlife and attic work include photos of each entry point or problem found.",
    warranty: "One-year warranty on exclusion (sealing) work. No other guarantees.",
    commercialService: "Yes: restaurants, HOAs, offices and warehouses.",
    products: "EPA-registered products applied according to the label, with re-entry guidance given at the visit.",
    wildlife: `Wildlife is trapped and removed humanely (CDFW trapping license ${SITE_CONFIG.trappingLicense}); entry points are sealed (exclusion repairs). Trapped raccoons, skunks and opossums cannot be relocated under California law.`,
    services: SERVICES.map((s) => ({ name: s.name, page: `${SITE_CONFIG.url}/services/${s.slug}` })),
    citiesServed: SERVICE_CITIES.map((c) => ({ name: c.name, county: COUNTY_LABEL[c.county], page: `${SITE_CONFIG.url}/areas-we-serve/${c.slug}` })),
    inspectionTimeWindows: [...TIME_SLOTS],
    priceRanges: {
      note: "Typical ranges from the website; the same ranges apply in Orange County and Los Angeles County. The exact price is quoted after the free inspection and depends on the pest, property size and severity.",
      services: PRICE_RANGES,
    },
  };
}
