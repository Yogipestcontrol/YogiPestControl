import type { CityServicePage } from "./local-seo-types";

// City x service "money pages", batch 1: rodent control and wildlife trapping for
// Irvine, Tustin, Anaheim, Santa Ana and Long Beach.
// Prices stay inside the ranges on /pest-control-cost, services.ts and service-content.ts.
// The same ranges apply in LA County. Exact price always comes after the free inspection.
// Reviews are quoted verbatim from src/data/reviews.ts and never tied to a city they don't name.
// Wildlife copy never says "relocate": California does not allow trapped raccoons, skunks or
// opossums to be released somewhere else (14 CCR 465.5).
export const CITY_SERVICE_PAGES_MONEY_1: CityServicePage[] = [
  // ---------------------------------------------------------------
  // 1. Irvine x Rodent Control
  // ---------------------------------------------------------------
  {
    citySlug: "irvine",
    serviceSlug: "rodent-control",
    metaTitle: "Rat Removal and Rodent Control in Irvine, CA",
    metaDescription:
      "Rats in your Irvine attic? Free inspection with photos of each entry point, trapping, sealing and follow-up. Trapping typically $200 to $500. 714-323-8262.",
    h1: "Rat Removal and Rodent Control in Irvine, CA",
    heroSubtext:
      "Roof rats in tile-roof attics, mice in garages near new construction: owner-operator Yobani Arreola inspects, traps and seals Irvine homes himself.",
    summary:
      "Yogi's Pest Control removes rats from attics in Irvine. Owner-operator Yobani Arreola inspects the attic and exterior entry points for free, then quotes trapping, exclusion, and any cleanup separately. Trapping with follow-up visits typically runs $200 to $500, sealing runs $300 to $1,500 or more depending on the number of openings, and the exact price comes after the inspection. Exclusion work carries a one-year warranty.",
    sections: [
      {
        heading: "Why Irvine Gets Roof Rats, Even in Planned Villages",
        body: [
          "Irvine looks tidy from the street, but the older villages have had forty or more years to grow in. Northwood, Woodbridge, Turtle Rock, College Park and University Park have mature greenbelt trees, ivy on slopes and block walls, backyard citrus and avocado, and rows of palms. Roof rats nest in exactly that kind of dense, elevated cover and use fence tops, tree limbs and utility lines to reach the roof.",
          "The greenbelts matter more than most people expect. A shared greenbelt is a continuous strip of trees and shrubs running behind dozens of homes, and rats travel it at night the way we use a sidewalk. A rat in your attic may be feeding on fruit three yards over and nesting in a palm on HOA property.",
          "Newer areas have a different pattern. In Portola Springs, Orchard Hills and the Great Park neighborhoods the landscaping is young, but grading and construction push house mice and the occasional rat out of open land and into garages. Gaps around garage doors, AC line sets and plumbing are the usual way in on new homes.",
        ],
        link: { href: "/areas-we-serve/irvine", label: "All pest control in Irvine" },
      },
      {
        heading: "How Rats Get Into Irvine Tile Roofs",
        body: [
          "Most Irvine villages are roofed with concrete or clay tile, and tile roofs have a weak spot that comp shingle roofs don't: the open ends of the tiles along the eaves. Builders close those ends with a strip called eave closure or bird stop. When it is missing, broken or was never installed, a roof rat can walk under the first row of tiles, travel along the roof deck and find a gap at the fascia, a vent or a roof jack into the attic.",
          "During the inspection Yobani walks the roofline and the attic and photographs every opening he finds, so you see exactly where the rats are getting in and what each repair covers. These are the entry points he finds most often on Irvine homes:",
        ],
        bullets: [
          "Missing or broken bird stop under the first row of roof tiles",
          "Gaps where a garage roof meets the main roof or a second story",
          "Torn screens on gable vents, dormer vents and attic exhaust vents",
          "Openings around AC line sets, solar conduit and cable entry points",
          "Garage door corners and worn weather stripping, especially on newer homes",
          "Tree limbs and palm fronds from greenbelts touching the roof",
        ],
      },
      {
        heading: "Signs of Rats in an Irvine Home",
        body: [
          "The first sign is usually sound: scratching or running in the ceiling after dark, often in the hour or two after sunset and again before dawn. Roof rats are mostly active at night, so noise during the middle of the day points more toward a squirrel or a bird.",
          "Other signs are droppings in the garage or on top of stored boxes (rat droppings are about half an inch long), citrus or avocados hollowed out while still on the tree, chewed AC line insulation, greasy rub marks along beams, and a dog or cat staring at one spot on the ceiling. If you see one rat running along a fence or power line at dusk, there are almost always more.",
        ],
        link: { href: "/pests/roof-rats", label: "Roof rat identification guide" },
      },
      {
        heading: "Our Irvine Rodent Control Process, Step by Step",
        body: [
          "Rodent work is a short program, not a single visit. A customer described it this way in a Google review: \"He was very thorough with his inspection and identified all the areas where rats could get into my attic. He sealed up all the holes to prevent them from getting back in, then set traps and successfully got rid of the rats that were already inside.\"",
          "Whether the main openings get sealed before or during trapping depends on the house. If rats are only using one or two holes, sealing early keeps new ones out while the traps catch the rest. If there is a nest of young inside, the last opening stays open until trapping is done so nothing gets sealed in to die in the wall.",
        ],
        bullets: [
          "Free inspection of the attic, garage and roofline, with a photo of each entry point",
          "Written quote with trapping, sealing and any cleanup priced as separate lines",
          "Snap traps set in the attic and garage where kids and pets can't reach them",
          "Sealing with galvanized steel mesh, hardware cloth and sheet metal, which rats can't chew through",
          "Follow-up visits to check and reset traps until they stay empty",
          "Cleanup, sanitizing and insulation replacement if the attic needs it",
        ],
        link: { href: "/services/rodent-control", label: "How our rodent control service works" },
      },
      {
        heading: "HOAs, Rat Poison Rules and the Vector Control District",
        body: [
          "Many Irvine homes are in associations that control exterior changes, and on attached homes the HOA often owns the roof. Check your CC&Rs before work starts. Yobani's photos of each entry point are useful when the HOA needs to approve repairs or trim common-area trees and palms that are feeding rats onto the roof.",
          "California has sharply limited rat poison. AB 1788, signed in 2020, banned most uses of second-generation anticoagulant rodenticides, and later laws restricted diphacinone and first-generation baits near wildlife habitat. That is one reason the work here is trapping and sealing rather than putting poison in the attic, where rats die inside walls and cause odor problems.",
          "Homes that back onto Bommer Canyon, Quail Hill or the open space above Orchard Hills can also see deer mice, which the Orange County Mosquito and Vector Control District reports carry hantavirus at a rate of roughly 10 to 12 percent in the county, most often from November to April. Do not sweep or vacuum dry droppings. The district (ocvector.org, 714-971-2421) also offers free advice on rats in the yard and neighborhood.",
        ],
        link: { href: "/book?pest=rodent-control&city=irvine", label: "Book a free rodent inspection in Irvine" },
      },
    ],
    pricing: [
      { item: "Rodent inspection with entry point photos", range: "Free", note: "Attic, garage, roofline and exterior." },
      { item: "Trapping program with follow-up visits", range: "$200 to $500", note: "Most Irvine single-family homes fall here." },
      { item: "Exclusion (sealing entry points)", range: "$300 to $1,500+", note: "Tile eave closures and multiple roof levels push toward the high end. One-year warranty." },
      { item: "Attic cleanout, sanitizing and insulation", range: "$500 to $3,000+", note: "Spot cleanup to full insulation replacement." },
      { item: "Ongoing rodent monitoring (optional)", range: "$100 to $200/mo", note: "For homes on greenbelts with repeat pressure." },
    ],
    faqs: [
      {
        question: "Who removes rats from attics in Irvine?",
        answer:
          "Yogi's Pest Control does. Owner-operator Yobani Arreola (CA Structural Pest Control Board license OPR 14866) inspects the attic and roofline for free, photographs each entry point, then traps, seals and follows up until activity stops. Call 714-323-8262.",
      },
      {
        question: "How much does rat removal cost in Irvine?",
        answer:
          "Trapping with follow-up visits typically costs $200 to $500. Sealing entry points typically runs $300 to $1,500 or more, depending on how many openings there are and how hard the roof is to work on. Attic cleanup, if needed, is quoted separately. The exact price comes after the free inspection.",
      },
      {
        question: "Can rats get in under a tile roof?",
        answer:
          "Yes. If the bird stop along the eaves is missing or broken, roof rats can walk under the first row of tiles and find a gap into the attic. Closing those ends with a rodent-proof material is a common part of exclusion work on Irvine homes.",
      },
      {
        question: "My HOA owns the roof. Can you still help?",
        answer:
          "Yes. We can inspect, document each entry point with photos and give you a written quote to share with the association. Trapping inside your attic or garage can usually start right away while the HOA approves exterior repairs.",
      },
      {
        question: "Is there a warranty on the sealing work?",
        answer:
          "Yes. Exclusion work comes with a one-year warranty.",
      },
      {
        question: "Do you use rat poison in the attic?",
        answer:
          "No. California restricts most anticoagulant rat poisons, and poison in an attic often leads to rats dying inside walls. Irvine attic jobs use snap traps placed out of reach of kids and pets, plus sealing.",
      },
    ],
    updated: "2026-12-08",
  },

  // ---------------------------------------------------------------
  // 2. Irvine x Wildlife Trapping
  // ---------------------------------------------------------------
  {
    citySlug: "irvine",
    serviceSlug: "wildlife-trapping",
    metaTitle: "Raccoon, Skunk and Opossum Removal in Irvine, CA",
    metaDescription:
      "Raccoons on the roof, a skunk under the deck, squirrels in the attic? Licensed wildlife trapping in Irvine, typically $250 to $600. Free inspection.",
    h1: "Wildlife Trapping and Removal in Irvine, CA",
    heroSubtext:
      "Raccoons from the lakes and greenbelts, skunks and opossums from the canyons: humane wildlife removal and sealing by a CDFW-licensed trapper.",
    summary:
      "Yogi's Pest Control traps and removes raccoons, skunks, opossums and tree squirrels from Irvine attics, crawl spaces, decks and sheds, then seals the opening so another animal can't move in. Owner-operator Yobani Arreola holds a CDFW trapping license (TP-10962) and a Structural Pest Control Board license (OPR 14866). Wildlife trapping typically runs $250 to $600, sealing is quoted separately, and the exact price comes after a free inspection.",
    sections: [
      {
        heading: "Where Irvine's Wildlife Comes From",
        body: [
          "Irvine was planned around open space, and the animals use it. Turtle Rock and Shady Canyon sit against Bommer Canyon. Quail Hill and the homes along the 405 back onto preserved hills. Orchard Hills and Portola Springs are on the edge of the Loma Ridge foothills. The San Joaquin Marsh, Mason Regional Park and the Woodbridge lakes hold water all year, which draws raccoons.",
          "Between those patches run the greenbelts, which work as wildlife corridors. Raccoons, opossums and skunks follow them at night, find a pet bowl, a koi pond or a lawn full of grubs, and then look for a dry place to den under a deck, in a crawl space or on a roof.",
        ],
        link: { href: "/areas-we-serve/irvine", label: "All pest control in Irvine" },
      },
      {
        heading: "Which Animal Is It? Raccoons, Skunks, Opossums and Squirrels",
        body: [
          "The sounds and damage usually tell you which animal you have before anyone sees it. These are the patterns Yobani sees most often in Irvine:",
        ],
        bullets: [
          "Raccoons: heavy thumping on the roof or in the attic at night, lifted or broken roof tiles, torn vent screens, pulled-up sod near lakes and greenbelts",
          "Skunks: a strong smell under the house or deck, small cone-shaped holes in the lawn where they dig for grubs, fresh dirt at a slab edge",
          "Opossums: denning under decks, sheds and stairs, raiding pet food and fallen fruit, usually quiet but leaving droppings and a musky odor",
          "Tree squirrels: scratching and running in the attic in the morning and late afternoon, chewed fascia or vent corners, activity on solar panels",
        ],
        link: { href: "/pests/raccoons", label: "Raccoons in Orange County" },
      },
      {
        heading: "How Irvine Wildlife Removal Works",
        body: [
          "Every job starts with a free inspection. Yobani identifies the animal, finds the den and every opening it could use, and photographs each one so the quote shows exactly what needs to be closed. Traps are set where the animal travels, checked on a schedule, and the animal is removed humanely. Once the den is empty, the openings are sealed with steel mesh, hardware cloth or sheet metal, and under decks and sheds that usually means mesh buried along the edge so the next skunk can't dig back in.",
          "Raccoons on tile roofs are a common Irvine problem. They lift loose tiles and tear into attic vents, and the repair often includes securing vents and the eave openings they used. If an attic has been used as a raccoon latrine, the droppings can carry raccoon roundworm and should be cleaned out professionally, not swept up.",
        ],
        link: { href: "/services/wildlife-trapping", label: "How our wildlife trapping service works" },
      },
      {
        heading: "Baby Season and California's Wildlife Rules",
        body: [
          "Most raccoons, skunks and opossums in Orange County have young between late winter and early summer. A mother under the deck in April almost always has babies with her. Sealing the hole while she is out traps the young inside, and trapping her alone leaves them behind. The inspection checks for young first, and the plan is built around them, so the final opening is not closed until nothing is left inside.",
          "California law does not allow trapped raccoons, skunks or opossums to be moved and released somewhere else (14 CCR 465.5). Anyone trapping these animals for hire also needs a trapping license from the California Department of Fish and Wildlife. Yobani holds one, license TP-10962. If a company promises to relocate a raccoon to the hills, that's a red flag.",
          "Wildlife on public open space and in the marsh is not something a private company traps. For mosquitoes, rats and other public health pests in the neighborhood, Irvine residents can contact the Orange County Mosquito and Vector Control District (ocvector.org, 714-971-2421).",
        ],
      },
      {
        heading: "Wildlife Removal Costs in Irvine",
        body: [
          "Wildlife trapping and removal typically costs $250 to $600, depending on the animal, where it is denning and how many visits it takes. Sealing the entry points is a separate line, typically $300 to $1,500 or more depending on the number of openings and whether a deck or shed needs a buried mesh barrier. Exclusion work carries a one-year warranty.",
          "If the animal has left a mess, attic cleanout and sanitizing is quoted on its own, and dead animal removal typically runs $150 to $400. You see each line before any work starts.",
        ],
        link: { href: "/book?pest=wildlife-trapping&city=irvine", label: "Book a free wildlife inspection in Irvine" },
      },
    ],
    pricing: [
      { item: "Wildlife inspection with entry point photos", range: "Free", note: "Identifies the animal, the den and any young." },
      { item: "Wildlife trapping and removal", range: "$250 to $600", note: "Raccoons, skunks, opossums and tree squirrels." },
      { item: "Exclusion (sealing dens and openings)", range: "$300 to $1,500+", note: "Includes buried mesh at decks and sheds when needed. One-year warranty." },
      { item: "Dead animal removal", range: "$150 to $400" },
      { item: "Attic cleanout and sanitizing", range: "$500 to $3,000+", note: "For raccoon latrines and contaminated insulation." },
    ],
    faqs: [
      {
        question: "Who removes raccoons from attics in Irvine?",
        answer:
          "Yogi's Pest Control. Owner-operator Yobani Arreola holds a California Department of Fish and Wildlife trapping license (TP-10962), traps and removes the raccoon humanely, and seals the openings it used. The inspection is free. Call 714-323-8262.",
      },
      {
        question: "How much does raccoon or skunk removal cost in Irvine?",
        answer:
          "Trapping and removal typically costs $250 to $600. Sealing the den or attic openings is quoted separately, typically $300 to $1,500 or more. The exact price comes after a free inspection.",
      },
      {
        question: "Can you move the raccoon to Bommer Canyon or the hills?",
        answer:
          "No. California does not allow trapped raccoons, skunks or opossums to be relocated. We remove the animal humanely in line with Department of Fish and Wildlife rules and then seal the opening so the problem doesn't repeat.",
      },
      {
        question: "There's a skunk under my deck and it might have babies. What should I do?",
        answer:
          "Keep pets away and don't block the hole. If young are inside, sealing it now would trap them. Call for an inspection, and the plan will be timed so the mother and young are out before the opening is closed.",
      },
      {
        question: "Something is in my attic in the morning, not at night. What is it?",
        answer:
          "Daytime activity in the morning and late afternoon usually points to tree squirrels. Raccoons and roof rats are mostly active at night. The inspection confirms which animal it is and how it is getting in.",
      },
    ],
    updated: "2026-12-08",
  },

  // ---------------------------------------------------------------
  // 3. Tustin x Rodent Control
  // ---------------------------------------------------------------
  {
    citySlug: "tustin",
    serviceSlug: "rodent-control",
    metaTitle: "Rat and Mouse Control in Tustin, CA",
    metaDescription:
      "Roof rats in Old Town Tustin attics, mice in Tustin Legacy garages. Free inspection with entry point photos, trapping and sealing. Call 714-323-8262.",
    h1: "Rat and Mouse Control in Tustin, CA",
    heroSubtext:
      "Citrus-grove roof rats in Old Town, rats over Tustin Ranch tile roofs and mice in new Tustin Legacy homes, handled start to finish by the owner.",
    summary:
      "Yogi's Pest Control removes rats and mice from Tustin homes. Owner-operator Yobani Arreola inspects the attic, crawl space, garage and roofline for free, photographs each entry point, then quotes trapping, sealing and any cleanup separately. Trapping with follow-up visits typically runs $200 to $500 and sealing typically $300 to $1,500 or more, with the exact price set after the inspection and a one-year warranty on exclusion work.",
    sections: [
      {
        heading: "Tustin's Citrus History Still Feeds Its Roof Rats",
        body: [
          "Tustin grew up among orange and lemon groves, and many yards in Old Town and the streets around it still have citrus, avocado and loquat trees. Roof rats eat that fruit, nest in the dense canopy and step from a branch to the roof. Hollowed-out oranges still hanging on the tree are one of the clearest signs that roof rats are working a yard.",
          "Tustin Ranch, built mostly in the late 1980s and 1990s, has had over thirty years for its trees and slope plantings to grow, and many of those trees now hang over tile roofs. Tustin Legacy, on the former Marine Corps Air Station, is the opposite: new homes and ongoing construction that push house mice out of open land and into garages.",
        ],
        link: { href: "/areas-we-serve/tustin", label: "All pest control in Tustin" },
      },
      {
        heading: "Crawl Spaces, Garages and Attics in Tustin Homes",
        body: [
          "Older houses in Old Town Tustin often sit on raised foundations with crawl space vents. When a vent screen rusts through, rats use the crawl space as a hidden route under the house, and Norway rats will burrow along the foundation. One customer wrote in a Google review: \"Highly recommended! Took care of rodents in the crawl space. Set up a schedule for return service/inspection, was professional and punctual.\"",
          "In Tustin Ranch and Tustin Meadows the usual way in is the roof or the attached garage. In Tustin Legacy and Columbus Square it is often the gaps builders leave around garage doors, AC line sets and plumbing under sinks. These are the entry points that come up most in Tustin:",
        ],
        bullets: [
          "Rusted or torn crawl space vent screens on raised-floor homes",
          "Missing bird stop under the first row of tiles on Tustin Ranch roofs",
          "Gaps at the eaves and where a garage roof joins the house",
          "Openings around AC lines, plumbing and cable on newer homes",
          "Garage door corners and worn bottom seals",
          "Citrus and avocado limbs touching the roof",
        ],
      },
      {
        heading: "How a Tustin Rodent Job Runs",
        body: [
          "The free inspection covers the attic, the crawl space if there is one, the garage and the roofline. Yobani photographs each entry point and gives you a written quote with trapping, sealing and cleanup as separate lines.",
          "Traps go in the attic, crawl space or garage where kids and pets can't reach them. Openings are closed with galvanized steel mesh, hardware cloth and sheet metal. Foam alone is not a rodent barrier. Whether sealing happens before or during trapping depends on the house and whether young are inside, and follow-up visits continue until the traps stay empty. If insulation or the crawl space is contaminated, cleanup, sanitizing and insulation replacement are quoted once the rodents are out.",
        ],
        link: { href: "/services/rodent-control", label: "How our rodent control service works" },
      },
      {
        heading: "Rat Poison Rules and Hantavirus in Tustin",
        body: [
          "California restricts most anticoagulant rat poisons. AB 1788 (2020) banned most uses of second-generation products, and later laws added limits on diphacinone and on first-generation baits near wildlife habitat. Homes near Peters Canyon Regional Park sit right next to that kind of habitat, and owls and hawks that eat poisoned rats are the reason the rules exist. Trapping and sealing work without those risks.",
          "Homes near the Peters Canyon open space can also get deer mice. The Orange County Mosquito and Vector Control District reports that roughly 10 to 12 percent of deer mice in the county carry hantavirus, most often between November and April. If you find droppings, don't sweep or vacuum them dry. The district (ocvector.org, 714-971-2421) also answers questions about rats in the neighborhood.",
        ],
        link: { href: "/blog/health-risks-of-rodent-infestations-in-southern-california", label: "Health risks of rodent infestations" },
      },
      {
        heading: "Keeping Rats Out of a Tustin Home",
        body: [
          "Once the house is sealed, the yard is what decides whether rats keep trying. Pick up fallen citrus and avocados, trim limbs back from the roof, have palms cleaned of dead fronds, and store pet food and bird seed in sealed containers. In Old Town, keep crawl space vent screens intact and check them every year.",
          "Exclusion work comes with a one-year warranty. For homes that keep seeing pressure from neighboring yards or open space, ongoing monitoring is available, but most Tustin homes only need the one-time job and good yard habits.",
        ],
        link: { href: "/book?pest=rodent-control&city=tustin", label: "Book a free rodent inspection in Tustin" },
      },
    ],
    pricing: [
      { item: "Rodent inspection with entry point photos", range: "Free", note: "Attic, crawl space, garage and roofline." },
      { item: "Trapping program with follow-up visits", range: "$200 to $500" },
      { item: "Exclusion (sealing entry points)", range: "$300 to $1,500+", note: "Crawl space vents, eaves, tile closures. One-year warranty." },
      { item: "Attic or crawl space cleanup and insulation", range: "$500 to $3,000+", note: "Quoted after the rodents are out." },
      { item: "Ongoing rodent monitoring (optional)", range: "$100 to $200/mo" },
    ],
    faqs: [
      {
        question: "Who does rat removal in Tustin?",
        answer:
          "Yogi's Pest Control. Owner-operator Yobani Arreola, license OPR 14866, does the inspection, trapping, sealing and follow-up himself. Inspections are free. Call 714-323-8262, 7 days a week, 8 AM to 8 PM.",
      },
      {
        question: "How much does rodent control cost in Tustin?",
        answer:
          "Trapping with follow-up visits typically runs $200 to $500. Sealing entry points typically runs $300 to $1,500 or more. Cleanup is quoted separately if needed, and the exact price comes after the free inspection.",
      },
      {
        question: "My orange tree fruit is hollowed out. Is that rats?",
        answer:
          "Very likely roof rats. They eat citrus on the branch and leave the peel hanging. It usually means rats are nesting nearby and may already be using your roof or attic.",
      },
      {
        question: "Do you check crawl spaces in Old Town Tustin?",
        answer:
          "Yes. Raised-floor homes are common in Old Town, and the crawl space is part of every inspection on those houses. Vent screens and foundation gaps are sealed as part of the exclusion work.",
      },
      {
        question: "Is there a warranty?",
        answer:
          "Yes. Exclusion work carries a one-year warranty.",
      },
    ],
    updated: "2026-12-08",
  },

  // ---------------------------------------------------------------
  // 4. Tustin x Wildlife Trapping
  // ---------------------------------------------------------------
  {
    citySlug: "tustin",
    serviceSlug: "wildlife-trapping",
    metaTitle: "Skunk, Raccoon and Opossum Removal in Tustin, CA",
    metaDescription:
      "Skunk smell under your Tustin house or raccoons near Peters Canyon? Licensed wildlife trapping, $250 to $600 typical, plus sealing. Free inspection.",
    h1: "Wildlife Trapping and Removal in Tustin, CA",
    heroSubtext:
      "Skunks under Old Town raised floors, raccoons and opossums from Peters Canyon: trapping, removal and sealing by a CDFW-licensed trapper.",
    summary:
      "Yogi's Pest Control traps and removes skunks, raccoons, opossums and tree squirrels from Tustin crawl spaces, attics, decks and sheds, then seals the opening so another animal can't move in. Owner-operator Yobani Arreola holds CDFW trapping license TP-10962. Wildlife trapping typically costs $250 to $600, sealing is quoted separately, and the exact price comes after a free inspection.",
    sections: [
      {
        heading: "Skunks and Opossums Under Tustin Houses",
        body: [
          "The most common wildlife call from Tustin is a smell. A skunk or opossum finds a torn crawl space vent on an older Old Town house, or a gap under a slab-edge porch or shed, and moves in. Skunk odor drifts up through the floor, and a dog that won't stop sniffing one corner of the yard is often the second clue.",
          "One customer described it simply in a Google review: \"Disgusting smell from a crawlspace skunk. Yobani responded same day and identified the cause and location for no cost.\"",
          "Raccoons are more common near Peters Canyon Regional Park and Lower Peters Canyon, and in Tustin Ranch where mature trees give them a way onto tile roofs. Tree squirrels get into attics through chewed vent corners and gaps at the eaves.",
        ],
        link: { href: "/blog/skunk-smell-under-house-orange-county", label: "Skunk smell under the house" },
      },
      {
        heading: "Signs of Wildlife in a Tustin Home",
        body: [
          "Most wildlife problems announce themselves before anyone sees the animal. Watch for these:",
        ],
        bullets: [
          "Skunk odor inside the house, strongest at night or early morning",
          "A crawl space vent screen pushed in or torn open",
          "Fresh dirt pushed out from under a slab edge, porch, deck or shed",
          "Heavy thumping on the roof or in the attic after dark (raccoons)",
          "Scratching in the attic in the morning (tree squirrels)",
          "Small cone-shaped holes in the lawn from skunks digging for grubs",
        ],
      },
      {
        heading: "How Tustin Wildlife Removal Works",
        body: [
          "The free inspection identifies the animal, the den and every opening it could be using, with a photo of each one. Traps are set where the animal travels and checked on a schedule, and the animal is removed humanely. Then the openings are sealed: new heavy-gauge screens on crawl space vents, steel mesh or sheet metal at the roofline, and mesh buried along the edge of decks and sheds so the next skunk can't dig under.",
          "When an animal has been living under the floor, fleas and odor often stay behind. Sanitizing, deodorizing and flea treatment can be added, and if the animal died under the house, dead animal removal typically runs $150 to $400.",
        ],
        link: { href: "/services/wildlife-trapping", label: "How our wildlife trapping service works" },
      },
      {
        heading: "Baby Season and the Law on Trapped Wildlife",
        body: [
          "Skunks, raccoons and opossums in Orange County mostly have young between late winter and early summer. Don't block a hole under the house in spring unless you know nothing is inside, because babies sealed in will die there and the smell will be far worse. The inspection checks for young, and the final opening is closed only when the den is empty.",
          "California does not allow trapped skunks, raccoons or opossums to be moved and released somewhere else (14 CCR 465.5). Trapping these animals for hire also requires a Department of Fish and Wildlife trapping license, which Yobani holds (TP-10962), along with his Structural Pest Control Board license (OPR 14866).",
          "For neighborhood mosquito, rat and flea-borne disease concerns, Tustin residents can contact the Orange County Mosquito and Vector Control District (ocvector.org, 714-971-2421).",
        ],
      },
      {
        heading: "What Wildlife Removal Costs in Tustin",
        body: [
          "Trapping and removal typically costs $250 to $600, depending on the animal, the den location and how many visits it takes. Sealing is a separate line, typically $300 to $1,500 or more depending on how many openings there are and whether a deck or shed needs a buried barrier. Exclusion work carries a one-year warranty.",
        ],
        link: { href: "/book?pest=wildlife-trapping&city=tustin", label: "Book a free wildlife inspection in Tustin" },
      },
    ],
    pricing: [
      { item: "Wildlife inspection with entry point photos", range: "Free" },
      { item: "Wildlife trapping and removal", range: "$250 to $600", note: "Skunks, raccoons, opossums, tree squirrels." },
      { item: "Exclusion (vent screens, buried mesh, roofline)", range: "$300 to $1,500+", note: "One-year warranty." },
      { item: "Dead animal removal", range: "$150 to $400" },
      { item: "Attic or crawl space cleanout and sanitizing", range: "$500 to $3,000+" },
    ],
    faqs: [
      {
        question: "Who removes skunks from under houses in Tustin?",
        answer:
          "Yogi's Pest Control. Owner-operator Yobani Arreola holds CDFW trapping license TP-10962. He finds the den, traps and removes the skunk humanely, and seals the opening. The inspection is free. Call 714-323-8262.",
      },
      {
        question: "How much does skunk removal cost in Tustin?",
        answer:
          "Trapping and removal typically costs $250 to $600. Sealing the crawl space or deck opening is quoted separately, typically $300 to $1,500 or more. The exact price comes after the free inspection.",
      },
      {
        question: "Can I just block the hole the skunk is using?",
        answer:
          "Not until you know nothing is inside. In spring there may be young in the den, and sealing them in creates a much worse odor problem. Have it inspected first.",
      },
      {
        question: "Will you release the animal at Peters Canyon?",
        answer:
          "No. California does not allow trapped skunks, raccoons or opossums to be relocated. Removal is done humanely and in line with Department of Fish and Wildlife rules.",
      },
      {
        question: "Is there a warranty on the sealing?",
        answer:
          "Yes. Exclusion work comes with a one-year warranty.",
      },
    ],
    updated: "2026-12-08",
  },

  // ---------------------------------------------------------------
  // 5. Anaheim x Rodent Control
  // ---------------------------------------------------------------
  {
    citySlug: "anaheim",
    serviceSlug: "rodent-control",
    metaTitle: "Rat Removal and Rodent Control in Anaheim, CA",
    metaDescription:
      "Rats in your Anaheim attic or garage? Locally based on West Ball Road. Free inspection with photos, trapping $200 to $500, sealing quoted. 714-323-8262.",
    h1: "Rat Removal and Rodent Control in Anaheim, CA",
    heroSubtext:
      "Based on West Ball Road in Anaheim. Roof rats in West Anaheim tract homes and Colony bungalows, and rats on tile roofs in Anaheim Hills.",
    summary:
      "Yogi's Pest Control removes rats and mice from Anaheim homes and businesses. Owner-operator Yobani Arreola, based on West Ball Road in Anaheim, inspects the attic, garage and roofline for free, photographs each entry point, then quotes trapping, sealing and cleanup separately. Trapping with follow-up typically runs $200 to $500, sealing typically $300 to $1,500 or more, and the exact price comes after the inspection.",
    sections: [
      {
        heading: "Anaheim's Rodent Problem Changes Across the City",
        body: [
          "Yogi's Pest Control is based at 2626 W Ball Rd in West Anaheim, so the flat mid-century neighborhoods along Ball, Brookhurst, Magnolia and Lincoln are home turf. Those 1950s and 1960s tract homes mostly have comp shingle roofs, gable vents and attached or detached garages. Roof rats get in through worn gable and eave vent screens and gaps where the garage roof meets the house, and mice slip under garage doors.",
          "In the Anaheim Colony Historic District and around Downtown, older homes on raised foundations add crawl spaces and older vent screens to the list. Anaheim Hills is different again: tile roofs, ivy-covered slopes, and canyons like Santa Ana Canyon, Weir Canyon and Deer Canyon right behind the backyards.",
        ],
        link: { href: "/areas-we-serve/anaheim", label: "All pest control in Anaheim" },
      },
      {
        heading: "Signs of Rats in an Anaheim Home",
        body: [
          "A customer described a typical case in a Google review: \"I was having problems with roof rats in the attic that would go down into the garage at night.\" That pattern, attic at night and garage after dark, is common in Anaheim homes where the garage and attic connect through gaps around pipes and wiring.",
        ],
        bullets: [
          "Running or scratching in the ceiling after dark",
          "Droppings in the garage, on stored boxes or along the attic floor",
          "Chewed fruit on backyard citrus, avocado or loquat trees",
          "Gnawed AC line insulation, irrigation lines or garage storage",
          "Rats running along block walls, fences or power lines at dusk",
          "Pets staring or pawing at a wall or ceiling",
        ],
        link: { href: "/pests/roof-rats", label: "Roof rat identification guide" },
      },
      {
        heading: "Our Anaheim Rodent Control Process",
        body: [
          "The free inspection covers the attic, garage, crawl space where there is one, and the roofline. Every entry point gets photographed, and the written quote lists trapping, sealing and cleanup as separate lines so you can see what each costs.",
          "Snap traps go in the attic and garage out of reach of kids and pets, and follow-up visits check and reset them until they stay empty. The same reviewer wrote: \"He would come back whenever any rats were caught to dispose of them, refresh the traps and move them if needed. He came several times to complete this routine. We killed 16 rats in all and the problem is gone!\"",
          "Entry points are sealed with galvanized steel mesh, hardware cloth and sheet metal. On tile roofs in Anaheim Hills that often includes closing open tile ends at the eaves. Whether sealing comes before or during trapping depends on the house and whether young are inside. If the attic insulation is soaked or full of droppings, cleanup, sanitizing and insulation replacement are quoted once the rats are out.",
        ],
        link: { href: "/services/rodent-control", label: "How our rodent control service works" },
      },
      {
        heading: "Restaurants and Businesses Along Harbor and Katella",
        body: [
          "Anaheim has a lot of commercial kitchens, hotels and shops around the Resort District, the Platinum Triangle and along Harbor Boulevard, Katella Avenue and Lincoln Avenue. Rodents in a food business are a health inspection problem as well as a pest problem. Commercial rodent work follows the same idea, finding and sealing entry points and trapping inside, with ongoing monitoring that typically runs $100 to $200 a month.",
        ],
        link: { href: "/services/commercial-pest-control", label: "Commercial pest control" },
      },
      {
        heading: "Rat Poison Rules, Vector Control and Booking",
        body: [
          "California restricts most anticoagulant rat poisons. AB 1788, signed in 2020, banned most uses of second-generation products, and later laws added limits on diphacinone and first-generation baits near wildlife habitat, which includes the canyon edges in Anaheim Hills. Poison in an attic also leaves rats dying in walls. Traps and sealing avoid both problems.",
          "The Orange County Mosquito and Vector Control District (ocvector.org, 714-971-2421) serves Anaheim and offers free advice on rats in yards and neighborhoods. Exclusion work done by Yogi's comes with a one-year warranty.",
        ],
        link: { href: "/book?pest=rodent-control&city=anaheim", label: "Book a free rodent inspection in Anaheim" },
      },
    ],
    pricing: [
      { item: "Rodent inspection with entry point photos", range: "Free" },
      { item: "Trapping program with follow-up visits", range: "$200 to $500", note: "Typical West Anaheim and Colony homes." },
      { item: "Exclusion (sealing entry points)", range: "$300 to $1,500+", note: "Tile roofs and multi-level homes in Anaheim Hills run higher. One-year warranty." },
      { item: "Attic cleanout, sanitizing and insulation", range: "$500 to $3,000+" },
      { item: "Ongoing rodent monitoring, home or business", range: "$100 to $200/mo" },
    ],
    faqs: [
      {
        question: "Who removes rats from attics in Anaheim?",
        answer:
          "Yogi's Pest Control, based at 2626 W Ball Rd in Anaheim. Owner-operator Yobani Arreola (license OPR 14866) does the free inspection, trapping, sealing and follow-up himself. Call 714-323-8262, 7 days a week, 8 AM to 8 PM.",
      },
      {
        question: "How much does rat removal cost in Anaheim?",
        answer:
          "Trapping with follow-up visits typically costs $200 to $500. Sealing entry points typically runs $300 to $1,500 or more. Cleanup is quoted separately when needed. The exact price comes after the free inspection.",
      },
      {
        question: "Rats are going between my attic and garage. How?",
        answer:
          "Usually through gaps where pipes, wiring and ducts pass between the garage ceiling and the attic, or where the garage roof meets the house. The inspection finds those gaps and they are sealed as part of the job.",
      },
      {
        question: "Do you service restaurants in Anaheim?",
        answer:
          "Yes. Commercial rodent work includes sealing, trapping and ongoing monitoring, which typically runs $100 to $200 a month. Larger sites are quoted after a free walkthrough.",
      },
      {
        question: "Is there a warranty?",
        answer:
          "Yes. Exclusion work comes with a one-year warranty.",
      },
    ],
    updated: "2026-12-08",
  },

  // ---------------------------------------------------------------
  // 6. Anaheim x Wildlife Trapping
  // ---------------------------------------------------------------
  {
    citySlug: "anaheim",
    serviceSlug: "wildlife-trapping",
    metaTitle: "Raccoon and Wildlife Removal in Anaheim, CA",
    metaDescription:
      "Raccoons, skunks, opossums or squirrels in Anaheim? CDFW-licensed trapping and sealing, typically $250 to $600 for removal. Free inspection: 714-323-8262.",
    h1: "Wildlife Trapping and Removal in Anaheim, CA",
    heroSubtext:
      "Raccoons from the Anaheim Hills canyons and the Santa Ana River, skunks and opossums under West Anaheim homes: humane removal and sealing.",
    summary:
      "Yogi's Pest Control traps and removes raccoons, skunks, opossums and tree squirrels from Anaheim attics, crawl spaces, decks and sheds, then seals the openings so another animal can't move in. Owner-operator Yobani Arreola is based in Anaheim and holds CDFW trapping license TP-10962. Removal typically costs $250 to $600, sealing is quoted separately, and the exact price comes after a free inspection.",
    sections: [
      {
        heading: "Anaheim Hills Backs Onto Wildlife Country",
        body: [
          "Anaheim Hills was built into the hills above Santa Ana Canyon, with Weir Canyon, Deer Canyon Park and the Oak Canyon Nature Center close by and Chino Hills State Park beyond. Raccoons, opossums and skunks come down the slopes at night for pet food, fallen fruit, koi ponds and lawn grubs, then look for a dry den under a deck, in a crawl space or in an attic.",
          "Tile roofs are standard in the Hills, and raccoons lift loose tiles and tear at attic vents to get in. Tree squirrels use the oaks and pines along the slopes and chew into eaves and vent corners.",
        ],
        link: { href: "/areas-we-serve/anaheim", label: "All pest control in Anaheim" },
      },
      {
        heading: "Flatland Anaheim: Opossums and Skunks Under the House",
        body: [
          "West Anaheim and the neighborhoods along the Santa Ana River see a different mix. Opossums and skunks travel the river trail and flood channels, then den under sheds, porches and the raised floors of older homes in the Colony district. Raccoons show up wherever there is water and food, including pools, ponds and outdoor pet bowls.",
        ],
        bullets: [
          "Skunk odor coming up through the floor at night",
          "Torn crawl space vent screens or dirt pushed out from under a porch or shed",
          "Heavy thumps on the roof or in the attic after dark (raccoons)",
          "Morning scratching in the attic (tree squirrels)",
          "Overturned trash, emptied pet bowls and dug-up lawn",
        ],
        link: { href: "/pests/opossums", label: "Opossums in Orange County" },
      },
      {
        heading: "How Anaheim Wildlife Removal Works",
        body: [
          "The free inspection identifies the animal, the den and every opening it could use, and each opening is photographed for the quote. Traps are placed where the animal travels and checked on a schedule, and the animal is removed humanely. Once the den is confirmed empty, openings are sealed with steel mesh, hardware cloth or sheet metal, including mesh buried along deck and shed edges where animals dig.",
          "If a raccoon has been using an attic as a latrine, the droppings can carry raccoon roundworm and should be removed professionally. Attic cleanout, sanitizing and insulation replacement are quoted separately, and dead animal removal typically runs $150 to $400.",
        ],
        link: { href: "/services/wildlife-trapping", label: "How our wildlife trapping service works" },
      },
      {
        heading: "Baby Season and California Wildlife Law",
        body: [
          "Raccoons, skunks and opossums in Orange County mostly raise young between late winter and early summer. A den under a deck in spring usually has babies in it. The inspection checks for young, and the last opening isn't sealed until the den is empty, so no animals are trapped inside to die.",
          "California does not allow trapped raccoons, skunks or opossums to be moved and released elsewhere (14 CCR 465.5), and trapping them for hire requires a Department of Fish and Wildlife trapping license. Yobani holds trapping license TP-10962 and Structural Pest Control Board license OPR 14866.",
          "The Orange County Mosquito and Vector Control District (ocvector.org, 714-971-2421) handles public health concerns like flea-borne typhus, which in Orange County is linked to fleas carried by opossums and feral cats.",
        ],
      },
      {
        heading: "Wildlife Removal Costs in Anaheim",
        body: [
          "Trapping and removal typically costs $250 to $600, depending on the animal, the den location and the number of visits. Sealing runs separately, typically $300 to $1,500 or more, and comes with a one-year warranty. Larger Anaheim Hills homes with decks over slopes or multiple roof levels tend toward the higher end of the sealing range.",
        ],
        link: { href: "/book?pest=wildlife-trapping&city=anaheim", label: "Book a free wildlife inspection in Anaheim" },
      },
    ],
    pricing: [
      { item: "Wildlife inspection with entry point photos", range: "Free" },
      { item: "Wildlife trapping and removal", range: "$250 to $600", note: "Raccoons, skunks, opossums, tree squirrels." },
      { item: "Exclusion (sealing dens and openings)", range: "$300 to $1,500+", note: "One-year warranty." },
      { item: "Dead animal removal", range: "$150 to $400" },
      { item: "Attic cleanout and sanitizing", range: "$500 to $3,000+" },
    ],
    faqs: [
      {
        question: "Who removes raccoons in Anaheim Hills?",
        answer:
          "Yogi's Pest Control, based in Anaheim. Owner-operator Yobani Arreola holds CDFW trapping license TP-10962, removes the raccoon humanely and seals the roof or vent openings it used. The inspection is free. Call 714-323-8262.",
      },
      {
        question: "How much does wildlife removal cost in Anaheim?",
        answer:
          "Trapping and removal typically runs $250 to $600. Sealing is quoted separately, typically $300 to $1,500 or more. The exact price comes after the free inspection.",
      },
      {
        question: "Can you release the raccoon in Santa Ana Canyon?",
        answer:
          "No. California does not allow trapped raccoons, skunks or opossums to be relocated. Removal follows Department of Fish and Wildlife rules.",
      },
      {
        question: "There's an opossum under my shed. Is it dangerous?",
        answer:
          "Opossums rarely attack people, but they carry fleas, and in Orange County fleas from opossums are linked to flea-borne typhus. Keep pets away and have the den inspected before blocking it, in case there are young inside.",
      },
      {
        question: "Do you seal the opening after the animal is removed?",
        answer:
          "Yes. Sealing is what keeps the next animal out. It is quoted as its own line and carries a one-year warranty.",
      },
    ],
    updated: "2026-12-08",
  },

  // ---------------------------------------------------------------
  // 7. Santa Ana x Rodent Control
  // ---------------------------------------------------------------
  {
    citySlug: "santa-ana",
    serviceSlug: "rodent-control",
    metaTitle: "Rat and Mouse Control in Santa Ana, CA",
    metaDescription:
      "Rats in a Santa Ana attic, crawl space or rental? Free inspection with entry point photos, trapping $200 to $500, sealing quoted. Call 714-323-8262.",
    h1: "Rat and Mouse Control in Santa Ana, CA",
    heroSubtext:
      "Raised-floor homes in Floral Park and French Park, duplexes and fourplexes, and storefronts downtown: trapping and sealing that covers the whole building.",
    summary:
      "Yogi's Pest Control removes rats and mice from Santa Ana homes, rentals and businesses. Owner-operator Yobani Arreola inspects the attic, crawl space, garage and exterior for free, photographs each entry point, then quotes trapping, sealing and cleanup separately. Trapping with follow-up typically runs $200 to $500, sealing typically $300 to $1,500 or more, and the exact price comes after the inspection.",
    sections: [
      {
        heading: "Why Santa Ana's Older Neighborhoods Have Rats",
        body: [
          "Santa Ana has some of the oldest housing in Orange County. In the historic districts of Floral Park, French Park, Washington Square and Wilshire Square, many homes date to the 1910s through the 1930s, with raised wood floors, crawl space vents, detached garages on alleys and big mature trees and palms. Every one of those features gives rats a way in or a place to live.",
          "Water and cover run through the city too. Santiago Creek winds past Santiago Park, and the Santa Ana River runs along the west side. Roof rats nest in palms and fruit trees and climb onto roofs. Norway rats burrow along foundations, under sheds and near alleys and drains, and they are the more common rat in Santa Ana crawl spaces than in newer cities.",
        ],
        link: { href: "/areas-we-serve/santa-ana", label: "All pest control in Santa Ana" },
      },
      {
        heading: "Where Rats Get Into Santa Ana Homes",
        body: [
          "On older homes the gaps are usually low and high at the same time: rusted crawl space screens at the foundation, and open eaves, worn gable vents and loose fascia at the roof. Duplexes, fourplexes and courtyard apartments add shared attics and shared walls, so one open vent can feed rats into several units.",
        ],
        bullets: [
          "Rusted or missing crawl space vent screens",
          "Burrows along the foundation and under sheds or slab porches",
          "Open eaves and worn gable vent screens on older roofs",
          "Gaps around old plumbing and gas lines entering the house",
          "Detached garages on alleys with gaps under doors and at the roof",
          "Palms with dead fronds and fruit trees touching the roof",
        ],
        link: { href: "/pests/norway-rats", label: "Norway rat identification" },
      },
      {
        heading: "How a Santa Ana Rodent Job Works",
        body: [
          "The free inspection covers the attic, crawl space, garage and exterior. Yobani photographs each entry point, and the written quote lists trapping, sealing and cleanup separately. Traps are set in the attic, crawl space and garage out of reach of kids and pets, and follow-up visits continue until they stay empty.",
          "Openings are closed with galvanized steel mesh, hardware cloth and sheet metal, never foam alone. On raised-floor homes that means new heavy-gauge vent screens and closing gaps at the foundation. When young are inside, the last opening stays open until trapping is done so nothing dies in the wall. If the crawl space or attic is contaminated, cleanup, sanitizing and insulation replacement are quoted once the rats are out.",
        ],
        link: { href: "/services/rodent-control", label: "How our rodent control service works" },
      },
      {
        heading: "Rentals: Landlords, Tenants and Whole-Building Sealing",
        body: [
          "California's habitability rules (Civil Code 1941.1 and Health and Safety Code 17920.3) treat a rodent infestation as a condition the landlord is responsible for in most rentals. Tenants should report rats to the landlord in writing. This is general information, not legal advice.",
          "For landlords, sealing one unit in a fourplex rarely works, because rats move through the shared attic and crawl space. Inspecting and sealing the whole building at once costs less over time than treating one unit after another. California also requires advance notice to occupants before pesticide applications, so trapping-based work is often simpler in occupied rentals.",
        ],
      },
      {
        heading: "Rat Poison Rules, Vector Control and Booking",
        body: [
          "California restricts most anticoagulant rat poisons. AB 1788 (2020) banned most uses of second-generation products, and later laws limited diphacinone and first-generation baits near wildlife habitat. Inside homes, traps and sealing are the safer approach anyway, and they don't leave rats dying in walls.",
          "Santa Ana is served by the Orange County Mosquito and Vector Control District (ocvector.org, 714-971-2421), which gives free advice on rats in yards and neighborhoods. Exclusion work done by Yogi's comes with a one-year warranty.",
        ],
        link: { href: "/book?pest=rodent-control&city=santa-ana", label: "Book a free rodent inspection in Santa Ana" },
      },
    ],
    pricing: [
      { item: "Rodent inspection with entry point photos", range: "Free", note: "Attic, crawl space, garage and exterior." },
      { item: "Trapping program with follow-up visits", range: "$200 to $500", note: "Typical single-family home." },
      { item: "Exclusion (sealing entry points)", range: "$300 to $1,500+", note: "Vent screens, foundation gaps, roofline. One-year warranty." },
      { item: "Crawl space or attic cleanup and insulation", range: "$500 to $3,000+" },
      { item: "Duplex, fourplex or commercial building", range: "Quoted on inspection", note: "Priced by units and shared spaces." },
    ],
    faqs: [
      {
        question: "Who gets rid of rats in Santa Ana?",
        answer:
          "Yogi's Pest Control. Owner-operator Yobani Arreola (license OPR 14866) does the free inspection, trapping, sealing and follow-up himself. Call 714-323-8262, 7 days a week, 8 AM to 8 PM.",
      },
      {
        question: "How much does rat control cost in Santa Ana?",
        answer:
          "Trapping with follow-up visits typically runs $200 to $500. Sealing entry points typically runs $300 to $1,500 or more. Multi-unit buildings are quoted after the free inspection.",
      },
      {
        question: "Is my landlord responsible for rats in Santa Ana?",
        answer:
          "In most California rentals, yes. Civil Code 1941.1 and Health and Safety Code 17920.3 treat rodent infestations as a habitability issue. Report it to your landlord in writing. This is general information, not legal advice.",
      },
      {
        question: "Why do I have Norway rats and not roof rats?",
        answer:
          "Older homes with crawl spaces, sheds and alley garages give Norway rats places to burrow. Many Santa Ana homes have both kinds: Norway rats low around the foundation and roof rats up in the palms and attic.",
      },
      {
        question: "Is there a warranty?",
        answer:
          "Yes. Exclusion work comes with a one-year warranty.",
      },
    ],
    updated: "2026-12-08",
  },

  // ---------------------------------------------------------------
  // 8. Santa Ana x Wildlife Trapping
  // ---------------------------------------------------------------
  {
    citySlug: "santa-ana",
    serviceSlug: "wildlife-trapping",
    metaTitle: "Opossum, Skunk and Raccoon Removal in Santa Ana",
    metaDescription:
      "Opossum under the house or skunk smell in Santa Ana? CDFW-licensed trapping, typically $250 to $600, plus crawl space sealing. Free inspection.",
    h1: "Wildlife Trapping and Removal in Santa Ana, CA",
    heroSubtext:
      "Opossums and skunks under raised-floor homes, raccoons along Santiago Creek: humane removal, then vent screens and sealing so the next one can't move in.",
    summary:
      "Yogi's Pest Control traps and removes opossums, skunks, raccoons and tree squirrels from Santa Ana crawl spaces, attics, sheds and porches, then seals the openings. Owner-operator Yobani Arreola holds CDFW trapping license TP-10962. Removal typically costs $250 to $600, sealing is quoted separately, and the exact price comes after a free inspection.",
    sections: [
      {
        heading: "Opossums Are Santa Ana's Most Common Wildlife Call",
        body: [
          "Santa Ana's older raised-floor homes are ideal opossum dens. A rusted crawl space vent, a gap under a porch or a loose access door is all an opossum needs, and they share the space with skunks just as often. In the historic districts like Floral Park, French Park and Washington Square, mature trees, fruit and outdoor pet food keep them fed.",
          "Raccoons travel Santiago Creek past Santiago Park and the Santa Ana River corridor on the west side, and they show up in yards with ponds, pools and pet bowls. Tree squirrels get into attics in neighborhoods with big trees.",
        ],
        link: { href: "/areas-we-serve/santa-ana", label: "All pest control in Santa Ana" },
      },
      {
        heading: "Opossums, Fleas and Flea-Borne Typhus",
        body: [
          "Opossums aren't aggressive, but they carry fleas. The Orange County Mosquito and Vector Control District links flea-borne typhus in the county to a cycle of fleas, opossums and feral cats. An opossum living under a house can leave fleas behind after it's gone, and those fleas move to pets and people.",
          "That's why removal alone isn't the end of the job. Once the den is empty and sealed, flea treatment under and around the house is often worth adding. The district (ocvector.org, 714-971-2421) also has free information on typhus prevention.",
        ],
        link: { href: "/pests/opossums", label: "Opossums in Orange County" },
      },
      {
        heading: "How Santa Ana Wildlife Removal Works",
        body: [
          "The free inspection identifies the animal, the den and every opening, with a photo of each. Traps are placed where the animal travels and checked on a schedule, and the animal is removed humanely. Then the openings are sealed: heavy-gauge screens on crawl space vents, sheet metal or hardware cloth over gaps, and mesh buried along porches and sheds where animals dig.",
        ],
        bullets: [
          "Signs to watch for: skunk odor through the floor, especially at night",
          "Crawl space vent screens pushed in or torn",
          "Dirt pushed out from under porches, sheds or slab edges",
          "Fleas on pets that started suddenly",
          "Thumping on the roof at night or scratching in the attic in the morning",
        ],
        link: { href: "/services/wildlife-trapping", label: "How our wildlife trapping service works" },
      },
      {
        heading: "Baby Season and California Wildlife Law",
        body: [
          "Opossums, skunks and raccoons in Orange County mostly have young between late winter and early summer. Opossum babies ride in the pouch and then on the mother's back, and skunk and raccoon kits stay in the den. Sealing a hole in spring without checking can trap young inside. The inspection checks first, and the last opening is closed only when the den is empty.",
          "California does not allow trapped opossums, skunks or raccoons to be moved and released somewhere else (14 CCR 465.5). Trapping these animals for hire requires a Department of Fish and Wildlife trapping license, and Yobani holds license TP-10962 along with Structural Pest Control Board license OPR 14866.",
        ],
      },
      {
        heading: "Wildlife Removal Costs in Santa Ana",
        body: [
          "Trapping and removal typically costs $250 to $600. Sealing crawl space vents, porches and sheds is a separate line, typically $300 to $1,500 or more, with a one-year warranty on the work. If an animal died under the house, dead animal removal typically runs $150 to $400. For rentals, sealing the whole building's crawl space at once is usually the better buy.",
        ],
        link: { href: "/book?pest=wildlife-trapping&city=santa-ana", label: "Book a free wildlife inspection in Santa Ana" },
      },
    ],
    pricing: [
      { item: "Wildlife inspection with entry point photos", range: "Free" },
      { item: "Wildlife trapping and removal", range: "$250 to $600", note: "Opossums, skunks, raccoons, tree squirrels." },
      { item: "Exclusion (crawl space vents, porches, sheds)", range: "$300 to $1,500+", note: "One-year warranty." },
      { item: "Dead animal removal", range: "$150 to $400" },
      { item: "Crawl space or attic cleanout and sanitizing", range: "$500 to $3,000+" },
    ],
    faqs: [
      {
        question: "Who removes opossums from under houses in Santa Ana?",
        answer:
          "Yogi's Pest Control. Owner-operator Yobani Arreola holds CDFW trapping license TP-10962, removes the opossum humanely and seals the crawl space so another can't move in. The inspection is free. Call 714-323-8262.",
      },
      {
        question: "How much does opossum or skunk removal cost in Santa Ana?",
        answer:
          "Trapping and removal typically runs $250 to $600. Sealing is quoted separately, typically $300 to $1,500 or more. The exact price comes after the free inspection.",
      },
      {
        question: "Can opossums give my family typhus?",
        answer:
          "Opossums carry fleas, and the Orange County Mosquito and Vector Control District links flea-borne typhus in the county to fleas on opossums and feral cats. Removing the animal, sealing the den and treating for fleas lowers the risk.",
      },
      {
        question: "Can I trap the opossum and let it go at the park?",
        answer:
          "No. California does not allow trapped opossums, skunks or raccoons to be relocated, and trapping them for hire needs a CDFW license.",
      },
      {
        question: "Is the sealing work guaranteed?",
        answer:
          "Exclusion work comes with a one-year warranty.",
      },
    ],
    updated: "2026-12-08",
  },

  // ---------------------------------------------------------------
  // 9. Long Beach x Rodent Control
  // ---------------------------------------------------------------
  {
    citySlug: "long-beach",
    serviceSlug: "rodent-control",
    metaTitle: "Rat Removal and Rodent Exclusion in Long Beach, CA",
    metaDescription:
      "Rats in a Long Beach attic or crawl space? Free inspection with entry point photos, trapping $200 to $500, sealing $300 to $1,500+. Call 714-323-8262.",
    h1: "Rat Removal and Rodent Exclusion in Long Beach, CA",
    heroSubtext:
      "Craftsman bungalows in California Heights, post-war homes in Los Altos and alley garages in Belmont Shore: trapping, sealing and follow-up by the owner.",
    summary:
      "Yogi's Pest Control removes rats and mice from Long Beach homes and seals the entry points they use. Owner-operator Yobani Arreola inspects the attic, crawl space, garage and roofline for free, photographs each entry point, then quotes trapping, exclusion and any cleanup separately. Trapping with follow-up typically runs $200 to $500 and sealing typically $300 to $1,500 or more, with the exact price set after the inspection and a one-year warranty on exclusion work.",
    sections: [
      {
        heading: "Long Beach Housing and Why Rats Like It",
        body: [
          "Long Beach has a lot of older housing. California Heights, Bluff Heights, Belmont Heights and parts of Bixby Knolls are full of 1920s and 1930s Craftsman and Spanish bungalows on raised foundations, with crawl spaces, older vent screens and open eaves. Belmont Shore and the streets near the beach have narrow lots with detached garages on alleys. Los Altos and the Lakewood Village area are mostly post-war tract homes with attached garages and comp roofs.",
          "Palms line streets and yards across the city, and roof rats nest in the dead fronds. Fruit trees, ivy and bougainvillea on fences give them food and cover, and power lines and fence tops connect it all to the roof. Norway rats are common too, especially in crawl spaces, alleys and near commercial areas and the port.",
        ],
        link: { href: "/areas-we-serve/long-beach", label: "All pest control in Long Beach" },
      },
      {
        heading: "Where Rats Get Into Long Beach Homes",
        body: [
          "On raised-floor bungalows, rats tend to come in low through crawl space vents and up through gaps around plumbing into the walls, or high through open eaves into the attic. On tract homes it is usually the roof vents, the eaves and the attached garage. These are the openings Yobani photographs most often:",
        ],
        bullets: [
          "Rusted or torn crawl space vent screens on raised foundations",
          "Open rafter tails and gaps at the eaves on older bungalows",
          "Torn gable and attic vent screens",
          "Gaps around plumbing, gas lines and AC lines",
          "Alley garage doors with worn bottom seals and gaps at the roof",
          "Palm fronds, ivy and bougainvillea touching the roof or walls",
        ],
        link: { href: "/pests/roof-rats", label: "Roof rat identification guide" },
      },
      {
        heading: "Our Long Beach Rodent Control and Exclusion Process",
        body: [
          "Every job starts with a free inspection of the attic, crawl space, garage and roofline, with photos of each entry point. The written quote separates trapping, exclusion and any cleanup so you can see what each part costs. Prices are the same in Long Beach as in Orange County.",
          "Snap traps are set in the attic, crawl space and garage out of reach of kids and pets, and follow-up visits continue until they stay empty. Entry points are sealed with galvanized steel mesh, hardware cloth and sheet metal. Foam is not a rodent barrier. When young are inside, the last opening isn't closed until trapping is done. If insulation or the crawl space is contaminated, cleanup, sanitizing and insulation replacement are quoted once the rats are gone. Exclusion work carries a one-year warranty.",
        ],
        link: { href: "/services/exclusion-repairs", label: "Rodent exclusion and sealing" },
      },
      {
        heading: "Long Beach Vector Control and Flea-Borne Typhus",
        body: [
          "Long Beach is one of the few California cities with its own health department, and its Vector Control Program handles rats and other vectors for most of the city (562-570-4132). Areas east of Lakewood Boulevard are served by the Greater Los Angeles County Vector Control District instead.",
          "The Long Beach Health Department has reported rising flea-borne typhus cases in recent years and lists rats, opossums and community cats as carriers of the infected fleas. Its prevention advice includes sealing crawl spaces and openings under homes and removing outdoor food sources, which is the same work a rodent exclusion job does.",
        ],
      },
      {
        heading: "Rat Poison Rules and Nearby Cities",
        body: [
          "California restricts most anticoagulant rat poisons. AB 1788 (2020) banned most uses of second-generation products, and later laws limited diphacinone and first-generation baits near wildlife habitat, which includes the El Dorado Park area and the Los Cerritos Wetlands. Traps and sealing avoid those restrictions and keep rats from dying in walls.",
          "Yogi's Pest Control also serves nearby Signal Hill, Lakewood, Bellflower, Paramount and Hawaiian Gardens, and the rest of its selected southeast Los Angeles County cities.",
        ],
        link: { href: "/book?pest=rodent-control&city=long-beach", label: "Book a free rodent inspection in Long Beach" },
      },
    ],
    pricing: [
      { item: "Rodent inspection with entry point photos", range: "Free", note: "Attic, crawl space, garage and roofline." },
      { item: "Trapping program with follow-up visits", range: "$200 to $500" },
      { item: "Exclusion (sealing entry points)", range: "$300 to $1,500+", note: "Crawl space vents and open eaves on bungalows add to the count. One-year warranty." },
      { item: "Attic or crawl space cleanout, sanitizing and insulation", range: "$500 to $3,000+" },
      { item: "Ongoing rodent monitoring (optional)", range: "$100 to $200/mo" },
    ],
    faqs: [
      {
        question: "Who does rodent exclusion in Long Beach?",
        answer:
          "Yogi's Pest Control. Owner-operator Yobani Arreola (license OPR 14866) inspects for free, photographs each entry point, traps the rats inside and seals the openings with steel mesh, hardware cloth and sheet metal. Call 714-323-8262.",
      },
      {
        question: "How much does rodent exclusion cost in Long Beach?",
        answer:
          "Sealing entry points typically runs $300 to $1,500 or more, depending on how many openings there are and how hard they are to reach. Trapping with follow-up visits is a separate line, typically $200 to $500. The exact price comes after the free inspection.",
      },
      {
        question: "Are your prices different in Long Beach than in Orange County?",
        answer:
          "No. The same price ranges apply in Long Beach and the other southeast LA County cities we serve.",
      },
      {
        question: "Who handles rats in Long Beach, the city or a private company?",
        answer:
          "The Long Beach Health Department's Vector Control Program (562-570-4132) handles public health concerns and neighborhood rat complaints for most of the city. Rats inside your home or attic are the property owner's job, and that's where a private company comes in.",
      },
      {
        question: "Is there a warranty?",
        answer:
          "Yes. Exclusion work comes with a one-year warranty.",
      },
    ],
    updated: "2026-12-08",
  },

  // ---------------------------------------------------------------
  // 10. Long Beach x Wildlife Trapping
  // ---------------------------------------------------------------
  {
    citySlug: "long-beach",
    serviceSlug: "wildlife-trapping",
    metaTitle: "Opossum, Raccoon and Skunk Removal in Long Beach",
    metaDescription:
      "Opossums under the house or raccoons on the roof in Long Beach? CDFW-licensed trapping, typically $250 to $600, plus sealing. Free inspection.",
    h1: "Wildlife Trapping and Removal in Long Beach, CA",
    heroSubtext:
      "Opossums and skunks under raised-floor bungalows, raccoons near El Dorado Park and the wetlands: humane removal and sealing by a CDFW-licensed trapper.",
    summary:
      "Yogi's Pest Control traps and removes opossums, raccoons, skunks and tree squirrels from Long Beach crawl spaces, attics, decks and garages, then seals the openings so another animal can't move in. Owner-operator Yobani Arreola holds CDFW trapping license TP-10962. Removal typically costs $250 to $600, sealing is quoted separately, and the exact price comes after a free inspection.",
    sections: [
      {
        heading: "Long Beach Wildlife: From the Wetlands to the Bungalows",
        body: [
          "Long Beach has more open space and water than people expect. El Dorado Park and its nature center, the San Gabriel River, the Los Cerritos Wetlands and Colorado Lagoon all support raccoons, opossums and skunks, and the animals spread out into the neighborhoods around them at night.",
          "The older raised-floor homes in California Heights, Bluff Heights, Belmont Heights and Bixby Knolls are where they den. A torn crawl space vent or a loose access door is enough for an opossum or skunk. Raccoons climb palms and trees onto roofs and tear at vents, and tree squirrels chew into eaves in neighborhoods with large trees.",
        ],
        link: { href: "/areas-we-serve/long-beach", label: "All pest control in Long Beach" },
      },
      {
        heading: "Opossums and Flea-Borne Typhus in Long Beach",
        body: [
          "Long Beach takes flea-borne typhus seriously. The city's Health Department has reported increased cases in recent years and lists opossums, rats, raccoons and community cats among the animals that carry infected fleas. Its prevention advice includes not feeding wildlife, covering trash and sealing crawl spaces and openings under homes.",
          "So an opossum under the house is more than a nuisance. After it's removed and the den is sealed, flea treatment under and around the house is often worth adding. The Long Beach Vector Control Program (562-570-4132) covers most of the city, and areas east of Lakewood Boulevard are served by the Greater Los Angeles County Vector Control District.",
        ],
        link: { href: "/pests/opossums", label: "Opossum facts and prevention" },
      },
      {
        heading: "How Long Beach Wildlife Removal Works",
        body: [
          "The free inspection identifies the animal, the den and every opening it could use, with a photo of each. Traps are set where the animal travels and checked on a schedule, and the animal is removed humanely. Then the openings are sealed with heavy-gauge vent screens, hardware cloth, steel mesh or sheet metal, and mesh buried along decks, porches and sheds where animals dig.",
        ],
        bullets: [
          "Signs to watch for: skunk odor coming through the floor",
          "Torn crawl space vents or a pushed-open access door",
          "Thumping on the roof or in the attic at night (raccoons)",
          "Morning scratching in the attic (tree squirrels)",
          "Sudden fleas on pets with no other explanation",
          "Overturned trash and emptied pet bowls",
        ],
        link: { href: "/services/wildlife-trapping", label: "How our wildlife trapping service works" },
      },
      {
        heading: "Baby Season and California Wildlife Law",
        body: [
          "Opossums, skunks and raccoons in Southern California mostly have young between late winter and early summer. Sealing a crawl space in spring without checking can trap babies inside. The inspection checks for young first, and the last opening is closed only when the den is empty.",
          "California does not allow trapped opossums, raccoons or skunks to be moved and released somewhere else (14 CCR 465.5), and trapping them for hire requires a Department of Fish and Wildlife trapping license. Yobani holds trapping license TP-10962 and Structural Pest Control Board license OPR 14866.",
        ],
      },
      {
        heading: "Wildlife Removal Costs in Long Beach",
        body: [
          "Trapping and removal typically costs $250 to $600, the same range as in Orange County. Sealing is a separate line, typically $300 to $1,500 or more, with a one-year warranty. Dead animal removal typically runs $150 to $400, and crawl space or attic cleanup is quoted on its own.",
          "Yogi's Pest Control also handles wildlife in nearby Signal Hill, Lakewood, Bellflower, Paramount and Hawaiian Gardens.",
        ],
        link: { href: "/book?pest=wildlife-trapping&city=long-beach", label: "Book a free wildlife inspection in Long Beach" },
      },
    ],
    pricing: [
      { item: "Wildlife inspection with entry point photos", range: "Free" },
      { item: "Wildlife trapping and removal", range: "$250 to $600", note: "Opossums, raccoons, skunks, tree squirrels." },
      { item: "Exclusion (crawl space vents, decks, roofline)", range: "$300 to $1,500+", note: "One-year warranty." },
      { item: "Dead animal removal", range: "$150 to $400" },
      { item: "Crawl space or attic cleanout and sanitizing", range: "$500 to $3,000+" },
    ],
    faqs: [
      {
        question: "Who removes opossums and raccoons in Long Beach?",
        answer:
          "Yogi's Pest Control. Owner-operator Yobani Arreola holds CDFW trapping license TP-10962, removes the animal humanely and seals the openings it used. The inspection is free. Call 714-323-8262.",
      },
      {
        question: "How much does wildlife removal cost in Long Beach?",
        answer:
          "Trapping and removal typically runs $250 to $600. Sealing is quoted separately, typically $300 to $1,500 or more. The exact price comes after the free inspection.",
      },
      {
        question: "Will the city remove an opossum from under my house?",
        answer:
          "Generally no. Animals living on private property are the owner's responsibility. The Long Beach Vector Control Program can advise on flea-borne typhus and neighborhood concerns, and a licensed trapper handles the removal and sealing.",
      },
      {
        question: "Can a trapped raccoon be released at El Dorado Park?",
        answer:
          "No. California does not allow trapped raccoons, opossums or skunks to be relocated. Removal follows Department of Fish and Wildlife rules.",
      },
      {
        question: "Is the sealing guaranteed?",
        answer:
          "Exclusion work comes with a one-year warranty.",
      },
    ],
    updated: "2026-12-08",
  },
];
