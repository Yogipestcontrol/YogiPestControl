import type { CityData } from "./cities";
import type { CityContent } from "./local-seo-types";

// Laguna Woods: the Orange County city missing from the original 34-page set.
// Prices are the same ranges published on /pest-control-cost.

export const LAGUNA_WOODS_CITY: CityData = {
  slug: "laguna-woods",
  name: "Laguna Woods",
  county: "Orange County",
  state: "CA",
  priority: "low",
  metaTitle: "Pest Control in Laguna Woods, CA | Yogi's Pest Control",
  metaDescription:
    "Laguna Woods pest control for roof rats, ants, roaches and spiders in Village manors and nearby homes. Owner-operated, free inspection, open 7 days a week.",
  content:
    "Laguna Woods is a small city with one very large neighbor inside it. Laguna Woods Village, which opened in 1964 as Leisure World, covers roughly ninety percent of the city, and the city itself only incorporated in 1999. Most homes are condos and co-op manors in low buildings with shared walls, shared attics and long runs of landscaping between them. That layout shapes the pest work. Argentine ants follow irrigation lines and foundation edges into kitchens and bathrooms, especially in hot weather. German cockroaches move between units through plumbing chases, so one unit with a problem can affect the units around it. Roof rats live in the mature trees, ivy and shrubs that sixty years of landscaping have produced, and they get into attics and carports through gaps at the roofline. Spiders, including black widows, settle in carports, patio storage and garden areas. Yogi's Pest Control is owned and run by Yobani Arreola, who does every inspection and treatment himself. The inspection is free, and for rodent work the estimate includes photos of each entry point he finds. Because many residents rent or own within a mutual with its own rules, he will talk through who handles what before any work starts. Open 7 days a week, 8 AM to 8 PM.",
  faqs: [
    {
      question: "Do you service homes inside Laguna Woods Village?",
      answer:
        "Yes. We work in the Village and in the rest of Laguna Woods. Inside the Village, check your mutual's rules on pest work in your unit first; some problems are handled through the community, others are the owner's to arrange. We can arrange gate access ahead of the visit.",
    },
    {
      question: "What pests are most common in Laguna Woods?",
      answer:
        "Argentine ants, German cockroaches in shared-wall buildings, roof rats in mature trees and ivy, and spiders in carports and patio storage. Ants and roof rats are the most frequent calls.",
    },
    {
      question: "Is pest treatment safe for older residents and pets?",
      answer:
        "We use EPA-registered products applied according to label directions, and rely on traps and sealing for rodents rather than loose bait. We tell you before treatment if anyone should stay out of a room and for how long.",
    },
  ],
  lat: 33.6103,
  lng: -117.7253,
};

export const LAGUNA_WOODS_CONTENT: CityContent = {
  slug: "laguna-woods",
  metaTitle: "Laguna Woods Pest Control: Ants, Roof Rats & Roaches",
  metaDescription:
    "Pest control in Laguna Woods and Laguna Woods Village: ants, roof rats in attics and carports, cockroaches in shared-wall manors. Free inspection, 7 days.",
  heroSubtext:
    "Most of Laguna Woods is the Village: low buildings, shared walls and decades of mature landscaping. Ants, roof rats and roaches use all three. Yobani inspects for free and explains who handles what before work starts.",
  sections: [
    {
      heading: "Ants in Laguna Woods Kitchens and Bathrooms",
      body: [
        "Argentine ants are the most common call in Laguna Woods. They nest in irrigated planter beds and along foundation edges, then trail inside to the kitchen sink, the dishwasher and bathroom counters. They get worse when the weather turns hot and dry, and again after heavy rain floods their nests.",
        "Spraying the trail on the counter kills the ants you can see and leaves the colony alone. We bait the trails so the workers carry it back, and treat the outside line where they come in. In a building with shared walls, it helps when the units next door are treated at the same time, so we tell you if the trails look like they are coming from a neighbor.",
      ],
      link: { href: "/services/ant-control", label: "Ant control services" },
    },
    {
      heading: "Roof Rats in Attics, Carports and Mature Landscaping",
      body: [
        "Sixty years of growth in the Village means tall trees, thick ivy and dense shrubs close to rooflines. Roof rats nest in that cover and travel along branches, fences and utility lines to the roof. Scratching overhead at night, droppings in a carport storage cabinet or chewed fruit on a patio are the usual first signs.",
        "Yobani inspects the roofline, vents and carport framing, photographs each entry point and quotes trapping and sealing separately. Openings are closed with steel mesh, hardware cloth or sheet metal, and sealing work carries a one-year warranty. In shared-attic buildings he will explain which openings serve your unit and which belong to the building.",
      ],
      link: { href: "/services/rodent-control", label: "Rodent control and roof rat removal" },
    },
    {
      heading: "Cockroaches in Shared-Wall Buildings",
      body: [
        "German cockroaches spread between units through plumbing walls, under-sink openings and shared utility spaces. A single treatment in one unit often fails because the roaches keep coming from next door. We treat with baits and growth regulators in the kitchen and bathrooms, seal the gaps around pipes where we can, and come back to check.",
        "If the problem is in several units, the best result comes from treating them together. We are happy to work with a mutual or property manager on a building-wide plan.",
      ],
      link: { href: "/services/cockroach-control", label: "Cockroach control services" },
    },
    {
      heading: "Spiders, Patios and Who to Call About Mosquitoes",
      body: [
        "Black widows and other spiders settle in carports, patio storage, garden walls and the corners of covered entries. We clear webs, treat harborage and point out storage habits that keep them coming back.",
        "For mosquitoes breeding in public areas or standing water you cannot reach, the Orange County Mosquito and Vector Control District is the public agency to contact. Inside your own patio and garden, we handle the treatment.",
      ],
      link: { href: "/book?pest=spider-control&city=laguna-woods", label: "Book a free inspection in Laguna Woods" },
    },
  ],
  neighborhoods: [
    "Laguna Woods Village",
    "El Toro Road corridor",
    "Moulton Parkway corridor",
    "Santa Maria Avenue area",
    "Ridge Route Drive area",
  ],
  topServices: [
    { href: "/services/ant-control", anchor: "ant control in Laguna Woods" },
    { href: "/services/rodent-control", anchor: "roof rat removal in Laguna Woods" },
    { href: "/services/cockroach-control", anchor: "cockroach control for Laguna Woods manors" },
    { href: "/services/exclusion-repairs", anchor: "sealing rat entry points in Laguna Woods" },
    { href: "/services/spider-control", anchor: "spider control in Laguna Woods" },
  ],
  pricing: [
    { item: "Ant control (one-time)", range: "$150 – $250" },
    { item: "Cockroach control (one-time)", range: "$150 – $300" },
    { item: "Rodent control (trapping and follow-up)", range: "$200 – $500" },
    { item: "Exclusion repairs (sealing entry points)", range: "$300 – $1,500+" },
    { item: "Spider control (one-time)", range: "$150 – $250" },
  ],
  extraFaqs: [
    {
      question: "How much does pest control cost in Laguna Woods?",
      answer:
        "The same ranges as the rest of Orange County: ant or spider treatment usually $150 to $250, cockroach treatment $150 to $300, rodent trapping $200 to $500 and sealing $300 to $1,500 or more. The exact price comes after the free inspection.",
    },
    {
      question: "Where are you based?",
      answer:
        "Yogi's Pest Control is based at 2626 W Ball Rd in Anaheim and serves all of Orange County, including Laguna Woods. We are open 7 days a week, 8 AM to 8 PM. Call 714-323-8262.",
    },
    {
      question: "Do you use rat poison inside the Village?",
      answer:
        "We rely on traps and sealing entry points. California restricts the strongest rat poisons, and loose bait is a risk around pets. Where an exterior bait station makes sense, it is tamper-resistant and placed out of reach.",
    },
  ],
  nearby: ["laguna-hills", "aliso-viejo", "irvine", "lake-forest", "laguna-beach"],
  updated: "2026-12-08",
};
