import type { CityContent } from "./local-seo-types";

// Upgraded content for Los Angeles County city pages, batch 4 (Puente Hills and Walnut Valley).
// Prices must stay consistent with /pest-control-cost. Same ranges apply in LA County.
export const CITY_CONTENT_LA_4: CityContent[] = [
  // ---------------------------------------------------------------- HACIENDA HEIGHTS
  {
    slug: "hacienda-heights",
    metaTitle: "Hacienda Heights Pest Control: Roof Rats & Raccoons",
    metaDescription:
      "Hacienda Heights rat and wildlife control: attic trapping, raccoon and skunk removal, sealing with a 1-year warranty. Free inspection. Call 714-323-8262.",
    heroSubtext:
      "Yogi's Pest Control removes roof rats from attics and raccoons, skunks and opossums from under homes in Hacienda Heights. Owner Yobani Arreola inspects for free, photographs each entry point, and quotes trapping and sealing separately.",
    sections: [
      {
        heading: "Roof Rats in Hacienda Heights Attics",
        body: [
          "Hacienda Heights grew up in stages. The flatter streets near Hacienda Boulevard and the 60 filled in from the 1950s, and the northern slopes of the Puente Hills were built out later. Either way, a lot of these lots now have 50 or 60 years of tree growth: avocados, lemons, loquats and palms that hang over the roof. Roof rats live in that canopy and use it, along with the utility lines over back fences, to reach the attic.",
          "Inside, you'll usually hear them first, a scratching or running sound above the ceiling at night. Droppings in the garage and chewed fruit on the tree are the other common signs. We trap inside the attic and garage, come back on a schedule to check and reset, and seal the gaps at eaves, vents, roof returns and pipe openings with steel mesh, hardware cloth or sheet metal. Trimming limbs back from the roof is the part we ask homeowners to handle, and it makes the sealing hold up much better.",
        ],
        bullets: [
          "Keep tree limbs at least a few feet off the roof",
          "Pick up fallen fruit, especially avocados and citrus, every few days",
          "Don't sweep or vacuum droppings; wet them down with disinfectant first, as the CDC recommends",
        ],
        link: { href: "/services/rodent-control", label: "Rodent control and attic trapping" },
      },
      {
        heading: "Raccoons, Skunks and Opossums Coming Down From the Puente Hills",
        body: [
          "The Puente Hills Preserve runs along the south side of Hacienda Heights, with the Hacienda Hills trailhead at Seventh Avenue and Orange Grove Avenue and Turnbull Canyon farther west. Homes that back onto that open land see wildlife almost every night. Raccoons go for pet food and koi ponds, opossums eat fallen fruit, and skunks dig lawns for grubs. The real trouble starts when one of them finds a way under the house, a deck or a shed and decides to stay.",
          "Yogi's holds a California Department of Fish and Wildlife trapping license, TP-10962, which a pest control company needs before it can trap raccoons, skunks or opossums for hire. We find the opening, set traps, remove the animal humanely, and then close the space with heavy mesh. In spring we check for young before sealing anything, because closing a mother out and her babies in creates a much worse problem.",
        ],
        link: { href: "/services/wildlife-trapping", label: "Wildlife trapping and removal" },
      },
      {
        heading: "Norway Rats, Ants and Black Widows in Hacienda Heights Yards",
        body: [
          "Norway rats are the ground-level rat. In Hacienda Heights they burrow under sheds, behind block walls and along the bottom of terraced slopes, and they get into garages under worn door seals. They're bigger than roof rats and leave larger, blunt droppings. Trapping along the walls they travel and sealing the garage door and foundation gaps usually takes care of them.",
          "Argentine ants nest in the irrigated planters and ivy on sloped lots and run up into kitchens during hot spells. Black widows like the same retaining walls, meter boxes and stacked pots. A quarterly perimeter service with ant baits at the source and web removal at the eaves keeps both down. California has largely banned the strongest rat poisons around homes (AB 1788), so our rodent work is built on traps and exclusion, which is also safer for pets and the hawks and owls that hunt these hills.",
        ],
        link: { href: "/services/ant-control", label: "Ant control services" },
      },
      {
        heading: "Mosquitoes and Who to Call in Hacienda Heights",
        body: [
          "Hacienda Heights is in the San Gabriel Valley Mosquito and Vector Control District. That public agency monitors mosquitoes, tracks invasive daytime-biting Aedes mosquitoes, and inspects reported breeding sources like a neglected pool down the street. For your own yard, we walk the property, dump or treat standing water in drains, saucers and fountains, and treat the shady plants where adults rest.",
        ],
        link: { href: "/services/mosquito-control", label: "Mosquito control" },
      },
    ],
    neighborhoods: [
      "Hacienda Boulevard corridor",
      "Colima Road corridor",
      "Hacienda Hills (Seventh Avenue and Orange Grove Avenue)",
      "Hsi Lai Temple hillside",
      "Turnbull Canyon Road area",
      "Puente Hills slopes south of Colima Road",
      "Flats near the 60 freeway",
    ],
    topServices: [
      { href: "/services/rodent-control", anchor: "roof rat trapping in Hacienda Heights attics" },
      { href: "/services/wildlife-trapping", anchor: "raccoon, skunk and opossum removal near the Puente Hills" },
      { href: "/services/exclusion-repairs", anchor: "sealing attic vents and eaves with a one-year warranty" },
      { href: "/services/attic-cleanout", anchor: "attic cleanup and insulation replacement after rats" },
      { href: "/book?pest=rodent-control&city=hacienda-heights", anchor: "book a free rodent inspection in Hacienda Heights" },
    ],
    pricing: [
      { item: "Rodent control (one-time)", range: "$200 to $500", note: "Includes return visits to check traps" },
      { item: "Wildlife trapping", range: "$250 to $600", note: "Trap and remove; sealing quoted separately" },
      { item: "Exclusion repairs", range: "$300 to $1,500+", note: "One-year warranty on sealing work" },
      { item: "Attic cleanout", range: "$500 to $3,000+", note: "Depends on attic size and contamination" },
      { item: "General pest control (recurring)", range: "$80 to $150/mo" },
    ],
    extraFaqs: [
      {
        question: "How much does rat removal cost in Hacienda Heights?",
        answer:
          "Trapping and follow-up visits usually run $200 to $500. Sealing the entry points is quoted separately, typically $300 to $1,500 or more depending on how many gaps the roofline has. If the insulation needs cleanup, that's a separate quote too. The exact price comes after the free inspection.",
      },
      {
        question: "Can I trap a raccoon myself and let it go in the hills?",
        answer:
          "No. California law doesn't allow trapped raccoons, skunks or opossums to be moved and released somewhere else. Be careful with any company that promises to relocate them. A licensed trapper removes the animal in line with Fish and Wildlife rules, and sealing the opening is what keeps the next one out.",
      },
      {
        question: "Do you work in Hacienda Heights on weekends?",
        answer:
          "Yes. We're open seven days a week, 8 AM to 8 PM. Call 714-323-8262 or book online and we'll set a time for the free inspection.",
      },
    ],
    nearby: ["rowland-heights", "la-puente", "whittier", "la-habra-heights"],
    updated: "2026-12-08",
  },

  // ---------------------------------------------------------------- ROWLAND HEIGHTS
  {
    slug: "rowland-heights",
    metaTitle: "Rowland Heights Pest Control: Rats, Wildlife & Roaches",
    metaDescription:
      "Rowland Heights pest control: roof rats and raccoons near the Puente Hills, restaurant roach service on Colima Road. Licensed owner-operator. 714-323-8262.",
    heroSubtext:
      "Yogi's Pest Control handles attic rats and wildlife in Rowland Heights homes, and recurring roach and rodent service for restaurants along Colima Road. Free inspection, photos of every entry point, open 7 days.",
    sections: [
      {
        heading: "Roof Rats and Wildlife in Rowland Heights Hillside Homes",
        body: [
          "The south side of Rowland Heights climbs into the Puente Hills, and the streets off Pathfinder Road and around Schabarum Regional Park sit against hundreds of acres of brush, oak and grassland. Schabarum alone is about 575 acres, most of it left wild, and the Schabarum Extension Trail connects it to Pathfinder Park. That much cover means raccoons, opossums, skunks and roof rats are part of daily life for the homes along its edge.",
          "Roof rats move from the hillside into pines, palms and fruit trees and then onto the roof. Raccoons pull up loose roof vents and tear into attic spaces, especially in spring when females are looking for a place to have young. Skunks and opossums prefer the dark space under decks and raised floors, which sloped lots here have plenty of. We trap and remove what's inside, check for young before sealing, and close the openings with steel mesh and sheet metal. Yogi's holds California wildlife trapping license TP-10962.",
        ],
        link: { href: "/services/wildlife-trapping", label: "Wildlife trapping and removal" },
      },
      {
        heading: "Restaurant Pest Control Along Colima Road",
        body: [
          "Colima Road between Nogales Street and Fullerton Road is one of the busiest restaurant strips in the San Gabriel Valley, with noodle shops, bakeries, tea shops, hot pot places and Asian markets packed into shared-wall plazas. German cockroaches and mice are the constant problem. They arrive in cardboard and produce cases, live in the warm motor housings of refrigeration and tea equipment, and move between units through shared walls and plumbing chases.",
          "We set up recurring service around business hours and focus on floor drains, equipment bases, dry storage and the back door where deliveries come in. German roaches get gel baits and crack-and-crevice treatment, with follow-ups timed to catch the next hatch. Every visit gets a written service record you can show the Los Angeles County health inspector.",
        ],
        bullets: [
          "Break down delivery boxes outside and get them out the same day",
          "Keep floor drains clean and covered at night",
          "Seal gaps where plumbing and conduit pass through shared walls",
        ],
        link: { href: "/services/commercial-pest-control", label: "Commercial pest control" },
      },
      {
        heading: "Sealing Rowland Heights Homes After Trapping",
        body: [
          "Trapping only removes the animals that are already inside. The work that lasts is sealing. On Rowland Heights homes, the usual entry points are the gaps where the roof meets a second-story wall, foundation vents with rusted or pushed-in screens, the open ends of tile at the eaves, and the space around AC lines and plumbing. We photograph each one during the free inspection so you can see exactly what we're quoting.",
          "Repairs use steel mesh, hardware cloth and sheet metal, not foam or steel wool that rats chew through. Sealing work comes with a one-year warranty. If rats have been in the attic for a while, we can also sanitize and replace soiled insulation.",
        ],
        link: { href: "/services/exclusion-repairs", label: "Exclusion repairs" },
      },
      {
        heading: "Ants, Spiders and Mosquitoes in Rowland Heights",
        body: [
          "Argentine ants trail up from irrigated slopes into kitchens and bathrooms, especially in hot, dry weeks. Black widows settle into block walls, garages and outdoor storage. A quarterly perimeter service handles both. For mosquitoes, Rowland Heights is covered by the San Gabriel Valley Mosquito and Vector Control District, which you can contact about public breeding sources. In your yard, we find and treat the standing water and the shady spots adults rest in.",
        ],
        link: { href: "/services/spider-control", label: "Spider control services" },
      },
    ],
    neighborhoods: [
      "Colima Road corridor",
      "Nogales Street corridor",
      "Pathfinder Road hillside",
      "Schabarum Regional Park area",
      "Pathfinder Park area",
      "Fullerton Road corridor",
    ],
    topServices: [
      { href: "/services/wildlife-trapping", anchor: "raccoon and skunk removal in Rowland Heights" },
      { href: "/services/rodent-control", anchor: "roof rat trapping near Schabarum Park" },
      { href: "/services/commercial-pest-control", anchor: "restaurant pest control on Colima Road" },
      { href: "/services/cockroach-control", anchor: "German cockroach treatment for kitchens" },
      { href: "/book?pest=wildlife-trapping&city=rowland-heights", anchor: "book a free wildlife inspection in Rowland Heights" },
    ],
    pricing: [
      { item: "Rodent control (one-time)", range: "$200 to $500", note: "Several trapping visits on most attic jobs" },
      { item: "Wildlife trapping", range: "$250 to $600", note: "Skunks, opossums and raccoons under the house" },
      { item: "Exclusion repairs", range: "$300 to $1,500+", note: "One-year warranty on sealing work" },
      { item: "Cockroach control (one-time)", range: "$150 to $300", note: "German roaches usually need a follow-up visit" },
      { item: "Cockroach control (recurring)", range: "$80 to $150/mo", note: "Commercial kitchens quoted after inspection" },
    ],
    extraFaqs: [
      {
        question: "How much does raccoon or skunk removal cost in Rowland Heights?",
        answer:
          "Wildlife trapping usually runs $250 to $600. Sealing the opening afterward is quoted separately, typically $300 to $1,500 or more depending on the size of the space. You get the exact price after a free inspection.",
      },
      {
        question: "What do Los Angeles County health inspectors look for with pests?",
        answer:
          "California's food code requires restaurants to keep the premises free of vermin. Inspectors look for live roaches or rodents, droppings, and openings that let pests in. Keeping written service records and fixing the issues the technician notes are the best ways to stay ahead of an inspection.",
      },
      {
        question: "Do you use poison for rats in Rowland Heights?",
        answer:
          "Our rodent work relies on traps and sealing. California has banned second-generation anticoagulant rodenticides for most uses around structures (AB 1788), and poisoned rats can die inside walls or get eaten by owls, hawks and pets. Traps let us confirm the catch and remove it.",
      },
    ],
    nearby: ["hacienda-heights", "diamond-bar", "walnut", "la-puente"],
    updated: "2026-12-08",
  },

  // ---------------------------------------------------------------- DIAMOND BAR
  {
    slug: "diamond-bar",
    metaTitle: "Diamond Bar Pest Control: Attic Rats & Wildlife",
    metaDescription:
      "Diamond Bar pest control for roof rats in tile roofs, raccoons, skunks and gophers on hillside lots. Free inspection with photos: 714-323-8262.",
    heroSubtext:
      "Yogi's Pest Control traps roof rats and removes raccoons, skunks and opossums from Diamond Bar homes, then seals the tile eaves, vents and crawl spaces they used. Free inspection with photos, one-year warranty on sealing.",
    sections: [
      {
        heading: "Roof Rats in Diamond Bar Tile Roofs",
        body: [
          "A big share of Diamond Bar homes have concrete or clay tile roofs, and that's the most common way roof rats get in here. The rounded ends of the tiles at the eaves leave an open gap, and if no one ever installed bird stops or eave closures, a rat can walk straight from the gutter line into the attic. Add pine and palm trees on the slopes behind most lots and older vent screens that have rusted or torn, and the attic is easy to reach.",
          "Signs are usually scratching above the bedroom ceiling at night, droppings along the garage walls, or insulation that looks flattened in trails. We trap inside over several visits, then close the tile ends with bird stops or metal closures and replace damaged vent screens with heavy mesh. Every entry point is photographed during the free inspection, and the sealing comes with a one-year warranty.",
        ],
        link: { href: "/services/exclusion-repairs", label: "Exclusion repairs and bird stops" },
      },
      {
        heading: "Raccoons, Skunks and Opossums From Diamond Bar's Canyons",
        body: [
          "Diamond Bar is threaded with open space: Sycamore Canyon Park along Golden Springs Drive, the Summitridge and Pantera trail systems, the slopes around the Diamond Bar Golf Course next to the 57, and the open land toward Tonner Canyon south of town. Wildlife uses all of it as a highway into residential streets.",
          "Raccoons tear up roof vents and get into attics, often to have their young in spring. Skunks and opossums move under decks, into gaps under slab additions and into crawl spaces. Homes in The Country Estates and along the ridge streets tend to have larger rooflines and decks over steep slopes, which means more places to check. Yogi's holds California wildlife trapping license TP-10962. We trap and humanely remove the animal, check for young, and then seal the opening so the next one can't use it.",
        ],
        link: { href: "/services/wildlife-trapping", label: "Wildlife trapping and removal" },
      },
      {
        heading: "Gophers on Diamond Bar Slopes and Lawns",
        body: [
          "Irrigated slopes are everywhere in Diamond Bar, and they're ideal gopher ground: soft soil, steady water and plenty of roots. Gophers can undermine slope plantings, chew drip lines and turn a lawn into mounds in a few weeks. Homes that back onto open hillside get reinfested from the land behind them, so control is an ongoing job there.",
          "We trap in the active tunnels over several visits and point out where wire baskets or underground mesh make sense for new plantings. Trapping avoids the poison baits that can kill the hawks and owls hunting the same slopes.",
        ],
        link: { href: "/services/gopher-control", label: "Gopher control" },
      },
      {
        heading: "Ants, Spiders and Mosquitoes in Diamond Bar",
        body: [
          "Argentine ants follow sprinkler lines across slopes and up to the slab, then come inside in summer heat. Black widows are common in retaining walls, garages and the pool equipment area. Quarterly perimeter service with baits at the source handles both. Diamond Bar is in the San Gabriel Valley Mosquito and Vector Control District, which monitors mosquitoes and responds to reports of neglected pools. For your yard, we treat standing water and resting areas.",
        ],
        link: { href: "/services/ant-control", label: "Ant control services" },
      },
    ],
    neighborhoods: [
      "The Country Estates",
      "Sycamore Canyon",
      "Pantera Park area",
      "Summitridge",
      "Diamond Bar Golf Course area",
      "Grand Avenue and Diamond Bar Boulevard",
      "Golden Springs Drive corridor",
    ],
    topServices: [
      { href: "/services/rodent-control", anchor: "roof rat trapping in Diamond Bar attics" },
      { href: "/services/exclusion-repairs", anchor: "bird stops and tile eave closures in Diamond Bar" },
      { href: "/services/wildlife-trapping", anchor: "raccoon and skunk removal near Sycamore Canyon" },
      { href: "/services/gopher-control", anchor: "gopher trapping on hillside lots" },
      { href: "/book?pest=rodent-control&city=diamond-bar", anchor: "book a free rodent inspection in Diamond Bar" },
    ],
    pricing: [
      { item: "Rodent control (one-time)", range: "$200 to $500", note: "Several trapping visits on most attic jobs" },
      { item: "Exclusion repairs", range: "$300 to $1,500+", note: "Includes tile-roof eave closures" },
      { item: "Wildlife trapping", range: "$250 to $600", note: "Trap and remove; sealing quoted separately" },
      { item: "Gopher control", range: "$250 to $600", note: "Usually several trapping visits" },
      { item: "Attic cleanout", range: "$500 to $3,000+", note: "Depends on attic size and contamination" },
    ],
    extraFaqs: [
      {
        question: "How much does it cost to rat-proof a tile roof in Diamond Bar?",
        answer:
          "Exclusion repairs typically run $300 to $1,500 or more. The main factors are how many open tile ends need closures, how many vents need new screens, and how steep or high the roof is. Trapping the rats inside is a separate $200 to $500. The exact price comes after a free inspection with photos of each entry point.",
      },
      {
        question: "There's a skunk smell under my house. What should I do?",
        answer:
          "Keep pets away from the crawl-space vents and call us. A strong smell under the floor usually means a skunk has denned there or sprayed near an opening. We find the entry, set traps, remove the skunk humanely, and seal the gap. If one has died under the house, we can remove it and deodorize the area.",
      },
      {
        question: "Can you remove a raccoon and take it to the hills?",
        answer:
          "No. California doesn't allow trapped raccoons, skunks or opossums to be relocated, so be wary of anyone who offers that. We remove the animal humanely in line with Fish and Wildlife rules, and then seal the opening so another one doesn't move in.",
      },
    ],
    nearby: ["walnut", "rowland-heights", "brea", "yorba-linda"],
    updated: "2026-12-08",
  },

  // ---------------------------------------------------------------- WALNUT
  {
    slug: "walnut",
    metaTitle: "Walnut, CA Pest Control: Rats, Wildlife & Gophers",
    metaDescription:
      "Walnut, CA pest control for roof rats, raccoons, skunks and gophers on larger and horse-property lots. Licensed owner-operator. Call 714-323-8262.",
    heroSubtext:
      "Yogi's Pest Control traps rats and wildlife on Walnut properties, from tract homes near Valley Boulevard to larger lots on the trail system. Free inspection, photos of each entry point, one-year warranty on sealing.",
    sections: [
      {
        heading: "Rats on Larger Lots and Horse Properties in Walnut",
        body: [
          "Walnut has kept a lot of its country layout, with a citywide network of equestrian and hiking trails and some lots big enough for horses. Suzanne Park even has an equestrian area. That's good for residents and good for rats. Feed rooms, hay storage, chicken coops and barns give both roof rats and Norway rats food and shelter, and from there they move into garages and the house.",
          "On these properties we trap around the feed and storage areas as well as the attic, seal feed rooms and outbuildings with hardware cloth and sheet metal, and recommend metal bins with tight lids for grain. Because California has banned the strongest rat poisons around structures (AB 1788), and poison is a risk around horses and dogs anyway, the work relies on traps and exclusion.",
        ],
        bullets: [
          "Store grain and pet food in metal cans with tight lids",
          "Keep hay off the ground and away from building walls",
          "Clean up spilled feed every day",
        ],
        link: { href: "/services/rodent-control", label: "Rodent control services" },
      },
      {
        heading: "Raccoons, Skunks and Opossums Along Walnut's Trails and Creeks",
        body: [
          "The trails, greenbelts and creek corridors that run between Walnut neighborhoods, past places like Lemon Creek Park, Snow Creek Park and Creekside Park, work as travel routes for wildlife. Raccoons, skunks and opossums can cross much of town without leaving cover, and they find the crawl spaces, deck voids and loose attic vents of the homes along the way.",
          "We trace the entry, trap and humanely remove the animal, and close the opening with heavy mesh or a one-way door that we check before the final seal. Yogi's holds California wildlife trapping license TP-10962, which is required for a company to trap raccoons, skunks and opossums for hire.",
        ],
        link: { href: "/services/wildlife-trapping", label: "Wildlife trapping and removal" },
      },
      {
        heading: "Gophers and Flies on Walnut Properties",
        body: [
          "Gophers are a steady problem on Walnut lawns, pastures and slopes that border open land. They chew irrigation lines, kill young trees and leave mounds that can trip a horse. We trap in the active tunnel systems over several visits and recheck once the mounds stop.",
          "Horse and livestock properties also deal with flies through the warm months. Manure, wet bedding and feed spills are where they breed, so the most effective step is regular cleanup, with targeted treatment around stalls and the house to cut down what's left.",
        ],
        link: { href: "/services/gopher-control", label: "Gopher control" },
      },
      {
        heading: "Ants, Spiders and Mosquitoes in Walnut",
        body: [
          "Argentine ants come in from irrigated beds and slopes. Black widows like barns, block walls and stored tack and equipment. A quarterly perimeter service with ant baits and web removal keeps both under control. Walnut is in the San Gabriel Valley Mosquito and Vector Control District for public mosquito issues. On your property, water troughs and buckets are the main breeding sites to watch, and we treat what can't be drained.",
        ],
        link: { href: "/services/mosquito-control", label: "Mosquito control" },
      },
    ],
    neighborhoods: [
      "Valley Boulevard corridor",
      "Mt. San Antonio College area",
      "Lemon Creek",
      "Snow Creek",
      "Suzanne Park area",
      "Creekside Park area",
      "Southern Walnut hills",
    ],
    topServices: [
      { href: "/services/rodent-control", anchor: "rat control for Walnut horse and larger properties" },
      { href: "/services/wildlife-trapping", anchor: "raccoon, skunk and opossum removal in Walnut" },
      { href: "/services/gopher-control", anchor: "gopher trapping in Walnut lawns and pastures" },
      { href: "/services/exclusion-repairs", anchor: "sealing feed rooms, crawl spaces and attics" },
      { href: "/book?pest=wildlife-trapping&city=walnut", anchor: "book a free wildlife inspection in Walnut" },
    ],
    pricing: [
      { item: "Rodent control (one-time)", range: "$200 to $500", note: "Larger lots with outbuildings run higher" },
      { item: "Wildlife trapping", range: "$250 to $600", note: "Trap and remove; sealing quoted separately" },
      { item: "Gopher control", range: "$250 to $600", note: "Usually several trapping visits" },
      { item: "Exclusion repairs", range: "$300 to $1,500+", note: "One-year warranty on sealing work" },
      { item: "General pest control (recurring)", range: "$80 to $150/mo" },
    ],
    extraFaqs: [
      {
        question: "How much does rodent control cost for a Walnut property with outbuildings?",
        answer:
          "One-time rodent control runs $200 to $500, and properties with barns, feed rooms or several outbuildings tend toward the higher end. Sealing is a separate quote, typically $300 to $1,500 or more. The exact price comes after a free inspection of every building.",
      },
      {
        question: "Is it safe to use rat poison around horses?",
        answer:
          "It's a real risk. Horses, dogs and barn cats can get into bait, and poisoned rats are eaten by owls and hawks. California has also banned second-generation anticoagulants for most uses around structures. We use traps placed where animals can't reach them, plus sealing.",
      },
      {
        question: "Do you come out to Walnut on weekends?",
        answer:
          "Yes. We're open seven days a week, 8 AM to 8 PM. Call 714-323-8262 or book online to set up a free inspection.",
      },
    ],
    nearby: ["diamond-bar", "rowland-heights", "la-puente", "hacienda-heights"],
    updated: "2026-12-08",
  },

  // ---------------------------------------------------------------- LA HABRA HEIGHTS
  {
    slug: "la-habra-heights",
    metaTitle: "La Habra Heights Pest Control: Roof Rats & Gophers",
    metaDescription:
      "La Habra Heights rodent, gopher and wildlife control for acre lots, avocado groves and outbuildings. Licensed owner-operator. Call 714-323-8262.",
    heroSubtext:
      "Yogi's Pest Control traps roof rats, gophers and wildlife on La Habra Heights acre lots and groves. Yobani Arreola walks the whole property on a free inspection and photographs each entry point on every building.",
    sections: [
      {
        heading: "Roof Rats in La Habra Heights Avocado and Citrus Groves",
        body: [
          "La Habra Heights has a one-acre minimum lot size, and a lot of that acreage is still planted in avocado and citrus. The original Hass avocado tree grew on West Road. For roof rats, a grove is close to perfect: dense shade, nesting cover in the canopy, and a steady supply of fallen fruit. They travel through the trees to the roof of the house, the garage, the guest house and the pump shed.",
          "Because a single property can have four or five structures, we inspect each one, set traps where the activity is, and seal the openings building by building with steel mesh, hardware cloth and sheet metal. Picking up dropped fruit and keeping limbs back from rooflines makes a big difference here. When rats have been in an attic for a while, we can also sanitize it and replace the soiled insulation.",
        ],
        bullets: [
          "Pick up fallen avocados and citrus at least twice a week",
          "Trim limbs back from every roofline, not just the house",
          "Keep the doors to sheds and pump houses closed and their gaps sealed",
        ],
        link: { href: "/services/rodent-control", label: "Rodent control services" },
      },
      {
        heading: "Gophers in La Habra Heights Lawns, Orchards and Slopes",
        body: [
          "With this much open ground, gophers never really go away in La Habra Heights. They chew roots of young trees, cut drip irrigation and leave mound fields across lawns and orchard rows. On hillside lots, their tunnels can also loosen soil on slopes.",
          "We trap in the active tunnel systems and come back to check and reset over several visits. On larger properties the work focuses on the areas you care about most, such as the lawn, the garden and young plantings, because the land around them will keep sending new gophers in.",
        ],
        link: { href: "/services/gopher-control", label: "Gopher control" },
      },
      {
        heading: "Raccoons, Skunks and Opossums From Powder Canyon and the Puente Hills",
        body: [
          "La Habra Heights sits in the Puente Hills, and the Puente Hills Preserve, including Powder Canyon, is right next door. Raccoons, skunks and opossums move freely between the preserve, the groves and the houses. Hillside homes here often have decks over slopes and raised floors with crawl-space vents, and those are the spaces animals den in.",
          "Yogi's holds California wildlife trapping license TP-10962. We locate the entry, trap and humanely remove the animal, check for young in spring, and then close the opening with heavy mesh. California doesn't allow trapped raccoons, skunks or opossums to be relocated, so we never promise that.",
        ],
        link: { href: "/services/wildlife-trapping", label: "Wildlife trapping and removal" },
      },
      {
        heading: "Ants, Spiders and Mosquitoes in La Habra Heights",
        body: [
          "Argentine ants follow irrigation lines through the groves and into the house in hot weather. Black widows are common in woodpiles, block walls, barns and pump houses. A quarterly perimeter service with ant baits and spider treatment handles both. La Habra Heights is in the Greater Los Angeles County Vector Control District for mosquito issues. On a property this size, water troughs, fountains, irrigation boxes and unused pools are the places to check.",
        ],
        link: { href: "/services/ant-control", label: "Ant control services" },
      },
    ],
    neighborhoods: [
      "West Road",
      "East Road",
      "Hacienda Road",
      "Powder Canyon area",
      "Hacienda Golf Club area",
      "Hillside grove properties",
    ],
    topServices: [
      { href: "/services/rodent-control", anchor: "roof rat control for La Habra Heights groves" },
      { href: "/services/gopher-control", anchor: "gopher trapping on La Habra Heights acre lots" },
      { href: "/services/wildlife-trapping", anchor: "raccoon and skunk removal near Powder Canyon" },
      { href: "/services/exclusion-repairs", anchor: "sealing houses and outbuildings against rats" },
      { href: "/book?pest=rodent-control&city=la-habra-heights", anchor: "book a free rodent inspection in La Habra Heights" },
    ],
    pricing: [
      { item: "Rodent control (one-time)", range: "$200 to $500", note: "Larger lots with outbuildings run higher" },
      { item: "Gopher control", range: "$250 to $600", note: "Usually several trapping visits" },
      { item: "Wildlife trapping", range: "$250 to $600", note: "Trap and remove; sealing quoted separately" },
      { item: "Exclusion repairs", range: "$300 to $1,500+", note: "Quoted per building; one-year warranty" },
      { item: "Attic cleanout", range: "$500 to $3,000+", note: "Depends on attic size and contamination" },
    ],
    extraFaqs: [
      {
        question: "How much does rodent control cost on a La Habra Heights acre lot?",
        answer:
          "One-time rodent control runs $200 to $500, with properties that have several outbuildings toward the higher end. Sealing is a separate quote, typically $300 to $1,500 or more, and is priced building by building. The exact price comes after a free inspection.",
      },
      {
        question: "Will getting rid of the rats in my house fix the problem if I have a grove?",
        answer:
          "Only if the house is sealed. The grove will always have some rats, so trapping alone just makes room for the next ones. Sealing the house and outbuildings, trimming limbs back from the roofs and picking up fallen fruit is what keeps them outside. The sealing carries a one-year warranty.",
      },
      {
        question: "Do you work on weekends in La Habra Heights?",
        answer:
          "Yes. We're open seven days a week, 8 AM to 8 PM. Call 714-323-8262 or book online for a free inspection.",
      },
    ],
    nearby: ["la-habra", "whittier", "hacienda-heights", "brea"],
    updated: "2026-12-08",
  },
];
