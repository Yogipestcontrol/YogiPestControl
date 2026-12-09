export const SITE_CONFIG = {
  name: "Yogi's Pest Control",
  phone: "714-323-8262",
  phoneTel: "tel:7143238262",
  email: "yobani.a@yogispestcontrol.com",
  owner: "Yobani Arreola",
  founded: "2025",
  // Business base. Service-area business: Yobani goes to the customer.
  address: {
    street: "1020 S Orange Ave",
    city: "Santa Ana",
    state: "CA",
    zip: "92701",
  },
  addressLine: "1020 S Orange Ave, Santa Ana, CA 92701",
  // Coordinates of the base address from OpenStreetMap Nominatim, rounded to 4 decimals (LocalBusiness geo).
  geo: { lat: 33.7351, lng: -117.8654 },
  serviceArea: "Orange and Los Angeles Counties, CA",
  serviceAreaShort: "Orange County and southeast Los Angeles County",
  // California Structural Pest Control Board operator license.
  license: "OPR 14866",
  licenseLabel: "CA Structural Pest Control Board License OPR 14866",
  // California Department of Fish and Wildlife trapping license (needed to trap
  // raccoons, skunks, opossums and other wildlife for hire).
  trappingLicense: "TP-10962",
  trappingLicenseLabel: "CDFW Trapping License TP-10962",
  hours: "Open 7 Days A Week 8AM-8PM",
  url: "https://yogispestcontrol.com",
  social: {
    facebook: "",
    instagram: "",
    google: "https://maps.google.com/?cid=4805882550525726242",
    googleReview: "https://g.page/r/CSKOVZC37LFCEBM/review",
    yelp: "",
  },
} as const;

export const SERVICES = [
  { slug: "rodent-control", name: "Rodent Control", shortDesc: "Rats, mice & rodent removal", icon: "rat" },
  { slug: "cockroach-control", name: "Cockroach Control", shortDesc: "Complete roach elimination", icon: "bug" },
  { slug: "ant-control", name: "Ant Control", shortDesc: "All ant species treatment", icon: "ant" },
  { slug: "wasp-control", name: "Wasp Control", shortDesc: "Safe wasp nest removal", icon: "wasp" },
  { slug: "bee-removal", name: "Bee Removal", shortDesc: "Humane bee relocation", icon: "bee" },
  { slug: "mosquito-control", name: "Mosquito Control", shortDesc: "Yard & outdoor treatment", icon: "mosquito" },
  { slug: "fly-control", name: "Fly Control", shortDesc: "Indoor & outdoor fly solutions", icon: "fly" },
  { slug: "spider-control", name: "Spider Control", shortDesc: "Common & venomous spiders", icon: "spider" },
  { slug: "tick-flea-treatment", name: "Tick & Flea Treatment", shortDesc: "Home & pet protection", icon: "tick" },
  { slug: "exclusion-repairs", name: "Exclusion Repairs", shortDesc: "Seal entry points", icon: "shield" },
  { slug: "attic-cleanout", name: "Attic Cleanouts", shortDesc: "Waste removal & sanitation", icon: "home" },
  { slug: "bed-bug-treatment", name: "Bed Bug Treatment", shortDesc: "Complete bed bug eradication", icon: "bed" },
  { slug: "wildlife-trapping", name: "Wildlife Trapping", shortDesc: "Humane wildlife capture", icon: "wildlife" },
  { slug: "dead-animal-removal", name: "Dead Animal Removal", shortDesc: "Safe removal & cleanup", icon: "cleanup" },
  { slug: "commercial-pest-control", name: "Commercial Pest Control", shortDesc: "Restaurants, HOAs, offices & warehouses", icon: "shield" },
  { slug: "gopher-control", name: "Gopher Control", shortDesc: "Gopher trapping for lawns & gardens", icon: "wildlife" },
] as const;

export type ServiceCounty = "Orange" | "Los Angeles";

export type ServiceCity = {
  slug: string;
  name: string;
  county: ServiceCounty;
  population: number;
  priority: "high" | "medium" | "low";
};

/**
 * Every city with a page and a spot in the booking dropdown: Orange County plus the
 * southeast Los Angeles County cities Yobani serves. One list for the site, booking,
 * the ChatGPT action (public/openapi.json, regenerate with scripts/gen-openapi-cities.mjs)
 * and the MCP server.
 */
export const SERVICE_CITIES: readonly ServiceCity[] = [
  { slug: "anaheim", name: "Anaheim", population: 350000, county: "Orange", priority: "high" },
  { slug: "santa-ana", name: "Santa Ana", population: 310000, county: "Orange", priority: "high" },
  { slug: "irvine", name: "Irvine", population: 310000, county: "Orange", priority: "high" },
  { slug: "huntington-beach", name: "Huntington Beach", population: 198000, county: "Orange", priority: "high" },
  { slug: "garden-grove", name: "Garden Grove", population: 172000, county: "Orange", priority: "high" },
  { slug: "orange", name: "Orange", population: 139000, county: "Orange", priority: "high" },
  { slug: "fullerton", name: "Fullerton", population: 139000, county: "Orange", priority: "high" },
  { slug: "costa-mesa", name: "Costa Mesa", population: 113000, county: "Orange", priority: "high" },
  { slug: "mission-viejo", name: "Mission Viejo", population: 96000, county: "Orange", priority: "medium" },
  { slug: "westminster", name: "Westminster", population: 91000, county: "Orange", priority: "medium" },
  { slug: "newport-beach", name: "Newport Beach", population: 85000, county: "Orange", priority: "high" },
  { slug: "buena-park", name: "Buena Park", population: 82000, county: "Orange", priority: "high" },
  { slug: "lake-forest", name: "Lake Forest", population: 85000, county: "Orange", priority: "medium" },
  { slug: "tustin", name: "Tustin", population: 80000, county: "Orange", priority: "high" },
  { slug: "yorba-linda", name: "Yorba Linda", population: 68000, county: "Orange", priority: "medium" },
  { slug: "san-clemente", name: "San Clemente", population: 65000, county: "Orange", priority: "medium" },
  { slug: "laguna-niguel", name: "Laguna Niguel", population: 65000, county: "Orange", priority: "medium" },
  { slug: "la-habra", name: "La Habra", population: 63000, county: "Orange", priority: "medium" },
  { slug: "fountain-valley", name: "Fountain Valley", population: 57000, county: "Orange", priority: "medium" },
  { slug: "placentia", name: "Placentia", population: 52000, county: "Orange", priority: "low" },
  { slug: "rancho-santa-margarita", name: "Rancho Santa Margarita", population: 48000, county: "Orange", priority: "low" },
  { slug: "aliso-viejo", name: "Aliso Viejo", population: 51000, county: "Orange", priority: "low" },
  { slug: "cypress", name: "Cypress", population: 49000, county: "Orange", priority: "low" },
  { slug: "brea", name: "Brea", population: 47000, county: "Orange", priority: "low" },
  { slug: "dana-point", name: "Dana Point", population: 34000, county: "Orange", priority: "low" },
  { slug: "san-juan-capistrano", name: "San Juan Capistrano", population: 36000, county: "Orange", priority: "low" },
  { slug: "laguna-beach", name: "Laguna Beach", population: 23000, county: "Orange", priority: "low" },
  { slug: "laguna-hills", name: "Laguna Hills", population: 31000, county: "Orange", priority: "low" },
  { slug: "seal-beach", name: "Seal Beach", population: 25000, county: "Orange", priority: "low" },
  { slug: "los-alamitos", name: "Los Alamitos", population: 12000, county: "Orange", priority: "low" },
  { slug: "stanton", name: "Stanton", population: 39000, county: "Orange", priority: "high" },
  { slug: "la-palma", name: "La Palma", population: 15000, county: "Orange", priority: "low" },
  { slug: "villa-park", name: "Villa Park", population: 6000, county: "Orange", priority: "low" },
  { slug: "ladera-ranch", name: "Ladera Ranch", population: 30000, county: "Orange", priority: "low" },
  { slug: "laguna-woods", name: "Laguna Woods", county: "Orange", population: 17000, priority: "low" },
  { slug: "long-beach", name: "Long Beach", county: "Los Angeles", population: 451000, priority: "high" },
  { slug: "lakewood", name: "Lakewood", county: "Los Angeles", population: 82000, priority: "medium" },
  { slug: "cerritos", name: "Cerritos", county: "Los Angeles", population: 49000, priority: "medium" },
  { slug: "whittier", name: "Whittier", county: "Los Angeles", population: 87000, priority: "medium" },
  { slug: "norwalk", name: "Norwalk", county: "Los Angeles", population: 101000, priority: "medium" },
  { slug: "downey", name: "Downey", county: "Los Angeles", population: 111000, priority: "medium" },
  { slug: "la-mirada", name: "La Mirada", county: "Los Angeles", population: 48000, priority: "low" },
  { slug: "bellflower", name: "Bellflower", county: "Los Angeles", population: 77000, priority: "low" },
  { slug: "hawaiian-gardens", name: "Hawaiian Gardens", county: "Los Angeles", population: 14000, priority: "low" },
  { slug: "signal-hill", name: "Signal Hill", county: "Los Angeles", population: 11000, priority: "low" },
  { slug: "artesia", name: "Artesia", county: "Los Angeles", population: 16000, priority: "medium" },
  { slug: "paramount", name: "Paramount", county: "Los Angeles", population: 53000, priority: "medium" },
  { slug: "pico-rivera", name: "Pico Rivera", county: "Los Angeles", population: 61000, priority: "medium" },
  { slug: "santa-fe-springs", name: "Santa Fe Springs", county: "Los Angeles", population: 19000, priority: "medium" },
  { slug: "la-puente", name: "La Puente", county: "Los Angeles", population: 38000, priority: "medium" },
  { slug: "hacienda-heights", name: "Hacienda Heights", county: "Los Angeles", population: 54000, priority: "medium" },
  { slug: "rowland-heights", name: "Rowland Heights", county: "Los Angeles", population: 48000, priority: "medium" },
  { slug: "diamond-bar", name: "Diamond Bar", county: "Los Angeles", population: 55000, priority: "medium" },
  { slug: "walnut", name: "Walnut", county: "Los Angeles", population: 28000, priority: "low" },
  { slug: "la-habra-heights", name: "La Habra Heights", county: "Los Angeles", population: 5500, priority: "low" },
];

export const COUNTY_LABEL: Record<ServiceCounty, string> = {
  Orange: "Orange County",
  "Los Angeles": "Los Angeles County",
};

export const OC_CITIES = SERVICE_CITIES.filter((c) => c.county === "Orange");
export const LA_CITIES = SERVICE_CITIES.filter((c) => c.county === "Los Angeles");

/** /book link with the service and city prefilled (both optional). */
export function bookHref(opts: { pest?: string | null; city?: string | null } = {}): string {
  const params = new URLSearchParams();
  if (opts.pest) params.set("pest", opts.pest);
  if (opts.city) params.set("city", opts.city);
  const query = params.toString();
  return query ? `/book?${query}` : "/book";
}

// Only confirmed facts: no response-time promises, satisfaction guarantees or insurance claims.
export const GUARANTEE_BADGES = [
  { label: "Owner-Operated", icon: "heart" },
  { label: "Free Inspections", icon: "search" },
  { label: "1-Year Warranty on Sealing Work", icon: "check-circle" },
  { label: "CA Licensed OPR 14866", icon: "shield-check" },
  { label: "CDFW Trapping License TP-10962", icon: "shield-check" },
  { label: "Open 7 Days, 8 AM to 8 PM", icon: "clock" },
] as const;
