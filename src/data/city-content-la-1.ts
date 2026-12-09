import type { CityContent } from "./local-seo-types";

// Upgraded content for Los Angeles County city pages (batch LA-1).
// Prices must stay consistent with /pest-control-cost (same ranges as Orange County).
export const CITY_CONTENT_LA_1: CityContent[] = [
  // ---------------------------------------------------------------- LONG BEACH
  {
    slug: "long-beach",
    metaTitle: "Long Beach Rat, Raccoon & Skunk Removal, Exclusion",
    metaDescription:
      "Long Beach rodent exclusion and wildlife removal by a licensed owner-operator. Photos of every entry point, 1-year sealing warranty. Call 714-323-8262.",
    heroSubtext:
      "Yogi's Pest Control removes rats, raccoons, opossums and skunks from Long Beach homes and seals the gaps they used. Owner Yobani Arreola inspects for free, photographs each entry point, and quotes trapping, sealing and cleanup separately.",
    sections: [
      {
        heading: "Roof Rats in Long Beach Attics",
        body: [
          "Roof rats are the most common call we get from Long Beach. They nest in palms, ivy, bougainvillea and overgrown fruit trees, then travel along fence tops and the overhead utility lines that run along so many Long Beach alleys. They get into the attic through gaps at the roofline, loose gable vent screens, and openings where pipes and cables pass through the wall.",
          "The signs are scratching or running overhead at night, droppings in the garage or along attic insulation, and chewed fruit on the tree. We trap inside, check and reset the traps on return visits, and seal the entry points with steel mesh, hardware cloth or sheet metal. If the insulation is soiled, we quote sanitizing and insulation replacement as a separate item so you can decide on it.",
        ],
        bullets: [
          "Keep palms trimmed and dead fronds cleared, since roof rats nest in the skirts",
          "Cut tree limbs back so they don't touch the roof",
          "Pick up fallen fruit and store pet food and birdseed in sealed bins",
        ],
        link: { href: "/services/rodent-control", label: "Rodent control services" },
      },
      {
        heading: "Raccoons, Opossums and Skunks Near El Dorado Park and the Wetlands",
        body: [
          "The east side of Long Beach backs onto a long run of open space: El Dorado Park and the nature center along the San Gabriel River, the Los Cerritos Wetlands near the Orange County line, and Colorado Lagoon closer to Belmont Heights. Raccoons, opossums and skunks use those areas as a base and spend their nights in the surrounding neighborhoods, including Los Altos and the Plaza area.",
          "Skunks and opossums like the space under raised floors, decks and sheds. Raccoons go up, tearing at roof vents and eaves to reach the attic, often in spring when they're looking for a place to raise young. Yobani holds a California wildlife trapping license (TP-10962), so he can legally trap these animals for hire. We remove the animal humanely, check for young before closing anything off, and then seal the opening so another animal can't take its place.",
        ],
        link: { href: "/services/wildlife-trapping", label: "Wildlife trapping and removal" },
      },
      {
        heading: "What Rodent Exclusion Costs in Long Beach",
        body: [
          "Exclusion means sealing every opening a rat or animal can use, and it is quoted separately from trapping. In Long Beach it typically runs $300 to $1,500 or more. The range is wide because the houses are so different: a 1920s bungalow with a dozen crawl-space vents and an open-rafter garage takes far more work than a stucco home with a tight roofline.",
          "What moves the price is the number of entry points, how hard they are to reach (a second-story gable versus a vent at ground level), and the material each one needs. Your estimate lists each entry point with a photo, the material we'll use, and the price. Sealing work carries a one-year warranty, so if a rodent gets back in through a spot we sealed, we come back and fix it. The exact price comes after the free inspection.",
        ],
        bullets: [
          "Crawl-space vent screens replaced with heavier steel mesh or hardware cloth",
          "Roofline gaps, gable vents and roof jacks closed with sheet metal or mesh",
          "Pipe, cable and A/C line penetrations sealed",
          "Garage door corners and side doors fitted so rats can't squeeze under",
        ],
        link: { href: "/services/exclusion-repairs", label: "Exclusion and sealing services" },
      },
      {
        heading: "Older Homes, Crawl Spaces and Coastal Moisture",
        body: [
          "A lot of Long Beach housing predates World War II. The Craftsman bungalows in California Heights and Bixby Knolls, the duplexes and courtyard buildings around Alamitos Beach and Bluff Park, and the cottages in Belmont Heights often sit on raised foundations. Near the water, the marine layer keeps those crawl spaces damp and salt air rusts the vent screens until they fall apart.",
          "That combination brings in American cockroaches from sewer lines and alleys, plus silverfish and earwigs in damp areas. It's also how rats and opossums end up under the floor. We inspect the crawl space, treat for insects, replace failed screens, and point out drainage or ventilation problems that keep the space wet.",
        ],
        link: { href: "/services/cockroach-control", label: "Cockroach control services" },
      },
      {
        heading: "Who Handles What: Long Beach Vector Control vs. a Private Company",
        body: [
          "Long Beach is one of the few cities in Los Angeles County with its own health department, and its Vector Control Program takes reports about rats and mosquitoes. Areas east of Lakewood Boulevard are served by the Greater Los Angeles County Vector Control District for mosquitoes, and a small corner of northwest Long Beach falls under the Compton Creek Mosquito Abatement District.",
          "Those agencies deal with community sources. They won't trap rats in your attic or seal your house. That's the work we do. If rats are coming from a neighbor's yard or a vacant lot, it's worth reporting to the city as well as fixing the entry points on your own home.",
        ],
        link: { href: "/book?pest=rodent-control&city=long-beach", label: "Request a free inspection in Long Beach" },
      },
    ],
    neighborhoods: [
      "Belmont Shore",
      "Belmont Heights",
      "Naples",
      "Bixby Knolls",
      "California Heights",
      "Los Altos",
      "Park Estates",
      "Alamitos Beach",
      "Bluff Park",
      "Wrigley",
      "North Long Beach",
      "Lakewood Village",
    ],
    topServices: [
      { href: "/services/rodent-control", anchor: "roof rat removal in Long Beach" },
      { href: "/services/exclusion-repairs", anchor: "rodent exclusion and vent sealing in Long Beach" },
      { href: "/services/wildlife-trapping", anchor: "raccoon, opossum and skunk removal" },
      { href: "/services/attic-cleanout", anchor: "attic sanitizing and insulation replacement" },
      { href: "/services/dead-animal-removal", anchor: "dead animal and odor removal under the house" },
    ],
    pricing: [
      { item: "Rodent control (one-time)", range: "$200 to $500", note: "Trapping plus follow-up visits" },
      { item: "Exclusion repairs", range: "$300 to $1,500+", note: "Depends on number of entry points and access" },
      { item: "Wildlife trapping", range: "$250 to $600" },
      { item: "Attic cleanout", range: "$500 to $3,000+", note: "Spot cleanup up to full insulation replacement" },
      { item: "Dead animal removal", range: "$150 to $400" },
    ],
    extraFaqs: [
      {
        question: "Is it legal to relocate a raccoon or skunk I trap in Long Beach?",
        answer:
          "No. Under California rules, trapped raccoons, skunks and opossums can't be moved and released somewhere else. Trapping wildlife for hire also requires a state trapping license, which Yobani holds (TP-10962). The safer route is to have a licensed company remove the animal and seal the opening.",
      },
      {
        question: "Should I trap first or seal first?",
        answer:
          "It depends on what's inside. If rats or an animal are still living in the attic or crawl space, sealing first can trap them in. Usually we trap until activity stops, then seal, then check back. If the house only has entry points and no animals inside yet, we can seal right away.",
      },
      {
        question: "Why do you send photos of every entry point?",
        answer:
          "So you can see exactly what you're paying for. Each gap on the estimate has a photo, a material and a price, and you can approve all of it or only part. It also makes it easy to compare our quote with anyone else's.",
      },
      {
        question: "Can I use rat poison around my Long Beach house?",
        answer:
          "California has banned second-generation anticoagulant rodenticides for most uses (AB 1788), and later laws restricted more of them. Poisoned rats can also die inside walls and get eaten by owls, hawks and pets. We rely mainly on traps and sealing. Any exterior bait station we use is tamper-resistant and placed only where it's appropriate.",
      },
    ],
    nearby: ["signal-hill", "lakewood", "seal-beach", "los-alamitos", "bellflower", "paramount"],
    updated: "2026-12-08",
  },

  // ---------------------------------------------------------------- LAKEWOOD
  {
    slug: "lakewood",
    metaTitle: "Lakewood Rat Control, Skunk Removal & Attic Sealing",
    metaDescription:
      "Rat control and attic sealing for Lakewood's 1950s homes, plus skunk and opossum removal near the San Gabriel River. Free inspection: 714-323-8262.",
    heroSubtext:
      "Lakewood's 1950s tract homes all age the same way, and rats find the same gaps in house after house. We trap, seal each entry point with steel mesh or sheet metal, and remove skunks and opossums from under sheds and patios.",
    sections: [
      {
        heading: "Rats in Lakewood's 1950s Tract Homes",
        body: [
          "Lakewood was built fast. The first families moved into the Lakewood Park tracts in July 1950, and thousands more followed within a couple of years. Because so many homes were built from the same handful of plans, they tend to fail in the same places: gable and attic vents whose original screens have rusted or pulled loose, gaps around roof jacks and plumbing vents, and garage doors that no longer seal at the bottom corners.",
          "Seventy years of growth in the yards made things easier for roof rats. Mature shade trees, citrus and vines along the block walls connect one property to the next. When we find rats in one Lakewood attic, the house next door often has them too. We trap the rats inside, then seal each opening and photograph it so you can see what was done.",
        ],
        bullets: [
          "Listen for scratching above the ceiling between dusk and midnight",
          "Look for droppings along garage walls and on top of the water heater",
          "Check for chewed oranges or lemons still hanging on the tree",
        ],
        link: { href: "/services/rodent-control", label: "Rodent control services" },
      },
      {
        heading: "Skunks and Opossums Near the San Gabriel River and Rynerson Park",
        body: [
          "The San Gabriel River runs along the east side of Lakewood, with Rynerson Park and the 605 alongside it. The riverbank and the park strips are a travel route for skunks, opossums and raccoons, and the streets nearby see the most wildlife calls. Bigger parks such as Mayfair Park, Bolivar Park and Del Valle Park add more cover in the middle of town.",
          "Skunks dig under sheds, porches and patio slabs. Opossums move into garages, under decks and into crawl areas. A strong musky smell at night, a hole along the edge of a slab, or a pet that keeps barking at one corner of the yard are the usual signs. Yobani is licensed by the state to trap wildlife for hire (TP-10962). We remove the animal humanely, make sure no young are left behind, and close the space with buried mesh or a sealed skirt so nothing else moves in.",
        ],
        link: { href: "/services/wildlife-trapping", label: "Wildlife trapping and removal" },
      },
      {
        heading: "Ants, Roaches and Black Widows Around Lakewood Homes",
        body: [
          "Lakewood is flat, green and well watered, which suits Argentine ants. Their trails run along sidewalks and block walls and come in under doors in every hot spell. Spraying the trail you can see usually splits the colony. We use baits the workers carry back to the nest, plus a non-repellent treatment around the foundation.",
          "German cockroaches show up in kitchens, often brought in with grocery boxes or used appliances, and need baiting with a follow-up visit. Black widows set up in block walls, meter boxes and garage storage. A quarterly perimeter service keeps all three under control.",
        ],
        link: { href: "/services/ant-control", label: "Ant control services" },
      },
      {
        heading: "Mosquitoes and Who to Call About Them",
        body: [
          "Lakewood is served by the Greater Los Angeles County Vector Control District for mosquitoes. The district handles public sources like flood channels and neglected pools, and you can report a green pool or standing water to them.",
          "In your own yard, the daytime-biting Aedes mosquitoes that have spread across Southern California breed in plant saucers, clogged gutters, buckets and toys. We find and treat those sources and spray the shady shrubs where adults rest. Monthly service through the warm months works best.",
        ],
        link: { href: "/book?pest=rodent-control&city=lakewood", label: "Request a free inspection in Lakewood" },
      },
    ],
    neighborhoods: [
      "Lakewood Park",
      "Mayfair",
      "Lakewood Gardens",
      "Rynerson Park area",
      "Bolivar Park area",
      "Del Valle Park area",
      "Lakewood Center area",
    ],
    topServices: [
      { href: "/services/rodent-control", anchor: "rat control in Lakewood" },
      { href: "/services/exclusion-repairs", anchor: "sealing attic vents and roofline gaps" },
      { href: "/services/wildlife-trapping", anchor: "skunk and opossum removal in Lakewood" },
      { href: "/services/ant-control", anchor: "Argentine ant treatment" },
    ],
    pricing: [
      { item: "Rodent control (one-time)", range: "$200 to $500", note: "Depends on activity and number of visits" },
      { item: "Exclusion repairs", range: "$300 to $1,500+" },
      { item: "Wildlife trapping", range: "$250 to $600" },
      { item: "General pest control (one-time)", range: "$150 to $250" },
      { item: "Mosquito treatment (one-time)", range: "$150 to $300" },
    ],
    extraFaqs: [
      {
        question: "My neighbor has rats. Will sealing my house actually help?",
        answer:
          "Yes. You can't control the yard next door, but you can make your own house hard to get into. Once the vents, roofline and garage are sealed, rats in the neighborhood have no way inside. Sealing work comes with a one-year warranty.",
      },
      {
        question: "How do I know if a skunk is living under my shed?",
        answer:
          "Look for a fresh hole along the edge of the shed or slab, loose dirt pushed out, and a musky smell in the evening. Don't block the hole yourself until you know whether the animal or its young are still inside. We confirm what's there before trapping.",
      },
      {
        question: "Do you service Lakewood on weekends?",
        answer:
          "Yes. We're open 7 days a week, 8 AM to 8 PM. Call 714-323-8262 or book online.",
      },
    ],
    nearby: ["long-beach", "bellflower", "cerritos", "hawaiian-gardens", "signal-hill", "cypress"],
    updated: "2026-12-08",
  },

  // ---------------------------------------------------------------- CERRITOS
  {
    slug: "cerritos",
    metaTitle: "Cerritos Pest Control: Roof Rats, Opossums & Ants",
    metaDescription:
      "Cerritos rat control, opossum and skunk removal, and attic sealing from a licensed owner-operator. Photos of every entry point. Call 714-323-8262.",
    heroSubtext:
      "Cerritos homes from the 1960s and 1970s are now old enough that roof vents and garage seals are giving out. We trap rats and wildlife, seal the openings, and handle ants and roaches in homes and restaurants.",
    sections: [
      {
        heading: "Roof Rats in Cerritos Homes",
        body: [
          "Cerritos was dairy land until the 1960s. After voters approved residential development, the city grew so fast that it was the fastest-growing city in California in the early 1970s. Most of the housing dates from that boom, so it's newer than what we see in Long Beach or Lakewood. But fifty years is long enough for vent screens to tear, eave blocks to crack, and weather stripping on garage doors to wear through.",
          "Roof rats climb the mature trees planted when the tracts were new and reach the roof from overhanging branches. Two-story homes have more roofline and more vents to check. We trap the rats inside, then seal every opening with steel mesh, hardware cloth or sheet metal and send photos of each repair.",
        ],
        link: { href: "/services/rodent-control", label: "Rodent control services" },
      },
      {
        heading: "Opossums and Skunks Under Patios, Decks and Garages",
        body: [
          "The San Gabriel River along the west side of Cerritos, plus large green spaces like Don Knabe Regional Park, Heritage Park and Liberty Park, give opossums, skunks and raccoons room to move between neighborhoods. Opossums often walk into an open garage and stay. Skunks dig under concrete patios, sheds and decks.",
          "Opossums also carry fleas, and in Southern California the opossum and cat flea cycle is linked to flea-borne typhus, so an opossum living under the house is worth dealing with. Yobani holds a California wildlife trapping license (TP-10962). We remove the animal humanely, check for young, treat for fleas if needed, and seal the space it was using.",
        ],
        link: { href: "/services/wildlife-trapping", label: "Wildlife trapping and removal" },
      },
      {
        heading: "Restaurant and Retail Pest Control in Cerritos",
        body: [
          "The restaurants and shops around Los Cerritos Center, Cerritos Towne Center and the strip centers along South Street and Artesia Boulevard deal with German cockroaches, mice and drain flies. Roaches often arrive in delivery boxes, and mice find gaps around back doors and utility lines.",
          "We set up recurring service at times that work around business hours, focusing on floor drains, equipment bases, dry storage and receiving doors. You get written service records to keep on file for the health inspector.",
        ],
        link: { href: "/services/commercial-pest-control", label: "Commercial pest control" },
      },
      {
        heading: "Ants and Black Widows in Cerritos Yards",
        body: [
          "Irrigated lawns and planter beds keep Argentine ants busy all year, and they come indoors during heat waves and after heavy rain. We bait the trails at the source and treat the foundation with a non-repellent product so the colony doesn't just move to a new door.",
          "Black widows like the block walls, pool equipment areas and garage shelves that most Cerritos homes have. Regular perimeter service, including web sweeping at the eaves, keeps them down. Mosquitoes in Cerritos are monitored by the Greater Los Angeles County Vector Control District, which you can contact about public standing water.",
        ],
        link: { href: "/book?pest=rodent-control&city=cerritos", label: "Request a free inspection in Cerritos" },
      },
    ],
    neighborhoods: [
      "Civic Center area",
      "Heritage Park area",
      "Liberty Park area",
      "Don Knabe Regional Park area",
      "Los Cerritos Center area",
      "Cerritos Towne Center area",
    ],
    topServices: [
      { href: "/services/rodent-control", anchor: "roof rat control in Cerritos" },
      { href: "/services/wildlife-trapping", anchor: "opossum and skunk removal in Cerritos" },
      { href: "/services/exclusion-repairs", anchor: "attic vent and garage sealing" },
      { href: "/services/commercial-pest-control", anchor: "restaurant pest control in Cerritos" },
    ],
    pricing: [
      { item: "Rodent control (one-time)", range: "$200 to $500" },
      { item: "Exclusion repairs", range: "$300 to $1,500+" },
      { item: "Wildlife trapping", range: "$250 to $600" },
      { item: "Cockroach control (one-time)", range: "$150 to $300" },
      { item: "Ant control (one-time)", range: "$150 to $250" },
    ],
    extraFaqs: [
      {
        question: "How much does it cost to remove an opossum in Cerritos?",
        answer:
          "Wildlife trapping typically runs $250 to $600, depending on where the animal is and how many visits it takes. Sealing the entry point is quoted separately. The exact price comes after the free inspection.",
      },
      {
        question: "Are your treatments safe around kids and pets?",
        answer:
          "For rodents we rely mainly on traps placed where kids and pets can't reach them, plus sealing. Any exterior bait station is tamper-resistant. For insects we use EPA-registered products applied according to the label, mostly as baits and crack-and-crevice treatments. We'll tell you when treated areas are safe to use again.",
      },
      {
        question: "What does a rodent exclusion quote include?",
        answer:
          "Each entry point we find, a photo of it, the material we'll use (steel mesh, hardware cloth or sheet metal) and the price. Exclusion work is warrantied for one year.",
      },
    ],
    nearby: ["artesia", "norwalk", "lakewood", "la-palma", "buena-park", "hawaiian-gardens"],
    updated: "2026-12-08",
  },

  // ---------------------------------------------------------------- WHITTIER
  {
    slug: "whittier",
    metaTitle: "Whittier Raccoon, Skunk & Rat Removal Near the Hills",
    metaDescription:
      "Whittier wildlife and rodent removal near the Puente Hills: raccoons, skunks, opossums, roof rats. Licensed trapper, free inspection. Call 714-323-8262.",
    heroSubtext:
      "Whittier backs onto the Puente Hills, so raccoons, skunks and opossums are regular visitors. Yobani is licensed to trap wildlife and to seal homes against rodents, from Starlite Estates down to the older streets around Uptown.",
    sections: [
      {
        heading: "Raccoons, Skunks and Opossums Along the Puente Hills",
        body: [
          "The Whittier Hills, part of the Puente Hills open space, run along the north side of the city. Hellman Park and Turnbull Canyon lead straight into the neighborhoods, and homes in Starlite Estates, Friendly Hills and the streets nearby back onto the slopes. Raccoons, skunks and opossums spend the day in the brush and come down at night for fruit, pet food and water.",
          "Raccoons pull apart roof vents and loose fascia to den in attics, especially in spring. Skunks and opossums settle under raised floors, decks and sheds. Yobani holds a California wildlife trapping license (TP-10962) as well as his structural pest control license (OPR 14866). We remove the animal humanely, check for young, and seal the opening with steel mesh, hardware cloth or sheet metal. California does not allow trapped raccoons, skunks or opossums to be moved and released elsewhere, and we follow those rules.",
        ],
        bullets: [
          "Bring pet food in at night and close pet doors",
          "Pick up fallen fruit and walnuts",
          "Cap chimneys and screen roof vents before spring",
        ],
        link: { href: "/services/wildlife-trapping", label: "Wildlife trapping and removal" },
      },
      {
        heading: "Roof Rats in Whittier's Old Citrus and Walnut Yards",
        body: [
          "Whittier was once one of the biggest walnut growers in the country and a citrus town besides. Some lots, including in East Whittier tracts built on former ranch land, still have old citrus or walnut trees. Those trees feed roof rats and put branches within reach of the roof.",
          "We trap the rats in the attic, then seal the roofline, vents and pipe openings. Trimming branches back from the roof and clearing fruit off the ground makes the repair last. If droppings have soaked into the insulation, we quote sanitizing and insulation replacement separately.",
        ],
        link: { href: "/services/rodent-control", label: "Rodent control services" },
      },
      {
        heading: "Crawl Spaces in Uptown, College Hills and Hadley-Greenleaf",
        body: [
          "The older parts of Whittier, around Uptown, Whittier College and the Central Park and Hadley-Greenleaf historic districts, have early 20th century homes, many on raised foundations. Original vent screens rust through, foundation vents get knocked loose, and the space under the floor becomes a den for skunks and opossums or a path for rats.",
          "We inspect the crawl space, remove any animal living there, and replace the screens with heavier mesh. Each repair is photographed and covered by our one-year exclusion warranty.",
        ],
        link: { href: "/services/exclusion-repairs", label: "Exclusion and sealing services" },
      },
      {
        heading: "Gophers, Spiders and Ants in Hillside Yards",
        body: [
          "Hillside lots and large lawns in Whittier give gophers loose soil to work. Fresh crescent-shaped mounds and plants that wilt from the roots up are the usual signs. We trap gophers in their tunnels rather than relying on poison bait.",
          "Black widows and other spiders move in from the dry brush along the hills and settle in garages, woodpiles and block walls. Argentine ants come in during summer heat. A quarterly perimeter service handles both. For mosquitoes, Whittier is served by the Greater Los Angeles County Vector Control District.",
        ],
        link: { href: "/book?pest=wildlife-trapping&city=whittier", label: "Request a free inspection in Whittier" },
      },
    ],
    neighborhoods: [
      "Uptown Whittier",
      "College Hills",
      "Hadley-Greenleaf",
      "Central Park",
      "Starlite Estates",
      "Friendly Hills",
      "East Whittier",
      "Murphy Ranch",
      "Leffingwell Ranch",
    ],
    topServices: [
      { href: "/services/wildlife-trapping", anchor: "raccoon and skunk removal in Whittier" },
      { href: "/services/rodent-control", anchor: "roof rat control in Whittier" },
      { href: "/services/exclusion-repairs", anchor: "crawl-space and roof vent sealing" },
      { href: "/services/gopher-control", anchor: "gopher control for hillside yards" },
      { href: "/services/dead-animal-removal", anchor: "dead animal removal under the house" },
    ],
    pricing: [
      { item: "Wildlife trapping", range: "$250 to $600" },
      { item: "Rodent control (one-time)", range: "$200 to $500" },
      { item: "Exclusion repairs", range: "$300 to $1,500+" },
      { item: "Gopher control", range: "$250 to $600" },
      { item: "Dead animal removal", range: "$150 to $400" },
    ],
    extraFaqs: [
      {
        question: "There's a skunk smell under my Whittier house. What should I do?",
        answer:
          "Don't block the opening yet, since the skunk or its young may still be inside. Keep pets away from that side of the house and call us. We'll find where it's getting in, trap and remove it, and seal the gap. If the smell is from an animal that died under the floor, we can locate and remove it.",
      },
      {
        question: "Do you need a special license to trap raccoons in California?",
        answer:
          "Yes. A pest control company needs a separate trapping license from the California Department of Fish and Wildlife to trap animals like raccoons, skunks and opossums for hire. Yobani holds trapping license TP-10962 along with operator license OPR 14866.",
      },
      {
        question: "How much does raccoon removal cost in Whittier?",
        answer:
          "Wildlife trapping typically runs $250 to $600, and sealing the entry point is quoted separately at $300 to $1,500 or more depending on the work. The exact price comes after the free inspection.",
      },
    ],
    nearby: ["la-habra-heights", "la-habra", "santa-fe-springs", "pico-rivera", "hacienda-heights", "la-mirada"],
    updated: "2026-12-08",
  },

  // ---------------------------------------------------------------- NORWALK
  {
    slug: "norwalk",
    metaTitle: "Norwalk Pest Control: Rats, Roaches & Opossums",
    metaDescription:
      "Norwalk rat and roach control for homes, rentals and restaurants, plus opossum and skunk removal. Licensed owner-operator, free inspection. 714-323-8262.",
    heroSubtext:
      "Norwalk's postwar homes, apartments and busy restaurant corridors keep rats and roaches active all year. We trap and seal for rodents, bait for roaches, and remove opossums and skunks from under homes.",
    sections: [
      {
        heading: "Rats in Norwalk's Postwar Homes",
        body: [
          "Before the 1950s, Norwalk was dairy farms and sugar beet fields. Tract building started right after the war, with Norwalk Manor in the southeast part of town going up between 1947 and 1949, and the city incorporated in 1957. Many of those homes have since had garages converted, rooms added and patio covers built, and the seams between old and new construction are where rats get in.",
          "Roof rats climb fruit trees and vines to reach the roofline. Norway rats dig along block walls, under sheds and beneath backyard units. We figure out which one you have, trap over several visits, and seal the gaps with steel mesh, hardware cloth or sheet metal. Every entry point is photographed for your estimate.",
        ],
        link: { href: "/services/rodent-control", label: "Rodent control services" },
      },
      {
        heading: "Cockroaches in Norwalk Apartments and Duplexes",
        body: [
          "German cockroaches are the roach we treat most in Norwalk. In older apartment buildings and duplexes they move between units through shared walls and plumbing, so treating one unit alone rarely solves it. We use gel baits and crack-and-crevice treatments in kitchens and bathrooms, and schedule a follow-up visit to catch the next hatch.",
          "If you rent, California law puts rodent and insect control on the landlord in most cases. Tell your landlord in writing. We work with tenants, owners and property managers, and we can treat several units on the same visit.",
        ],
        link: { href: "/services/cockroach-control", label: "Cockroach control services" },
      },
      {
        heading: "Opossums and Skunks Under Norwalk Homes",
        body: [
          "Opossums and skunks travel the neighborhoods at night and settle under porches, sheds and raised additions. The larger open spaces, such as Norwalk Park, Holifield Park and the grounds around Metropolitan State Hospital, give them more cover. Opossums also bring fleas, and in Southern California the opossum and cat flea cycle is tied to flea-borne typhus.",
          "Yobani holds a California wildlife trapping license (TP-10962). We remove the animal humanely, check for young, treat for fleas when needed, and close the space with mesh so another animal can't move in.",
        ],
        link: { href: "/services/wildlife-trapping", label: "Wildlife trapping and removal" },
      },
      {
        heading: "Restaurant Pest Control on Firestone, Imperial and Around Norwalk Town Square",
        body: [
          "The restaurants, taquerias and markets along Firestone Boulevard, Imperial Highway, Rosecrans Avenue and around Norwalk Town Square fight German cockroaches, mice and drain flies. Deliveries bring roaches in with the cardboard, and mice find gaps at back doors and around utility lines.",
          "We set up recurring service around your hours and focus on floor drains, equipment bases, dry storage and the receiving door. Written service records are left after every visit for the health inspector. Mosquito questions about public standing water go to the Greater Los Angeles County Vector Control District.",
        ],
        link: { href: "/book?pest=rodent-control&city=norwalk", label: "Request a free inspection in Norwalk" },
      },
    ],
    neighborhoods: [
      "Norwalk Manor",
      "Studebaker",
      "Norwalk Hills",
      "Carmenita",
      "Civic Center",
      "South Norwalk",
      "Norwalk Town Square area",
    ],
    topServices: [
      { href: "/services/rodent-control", anchor: "rat control in Norwalk" },
      { href: "/services/cockroach-control", anchor: "cockroach treatment for Norwalk apartments" },
      { href: "/services/wildlife-trapping", anchor: "opossum and skunk removal" },
      { href: "/services/exclusion-repairs", anchor: "sealing gaps around additions and garages" },
      { href: "/services/commercial-pest-control", anchor: "restaurant pest control in Norwalk" },
    ],
    pricing: [
      { item: "Rodent control (one-time)", range: "$200 to $500" },
      { item: "Cockroach control (one-time)", range: "$150 to $300", note: "German roaches usually need a follow-up visit" },
      { item: "Exclusion repairs", range: "$300 to $1,500+" },
      { item: "Wildlife trapping", range: "$250 to $600" },
      { item: "Tick and flea treatment", range: "$200 to $400" },
    ],
    extraFaqs: [
      {
        question: "How much does cockroach treatment cost in Norwalk?",
        answer:
          "A one-time cockroach treatment typically runs $150 to $300. German cockroaches usually need a follow-up visit to catch eggs that hatch after the first treatment. The exact price comes after the free inspection.",
      },
      {
        question: "Is it a rat or a mouse in my Norwalk garage?",
        answer:
          "Droppings tell you fastest. Mouse droppings are about the size of a grain of rice, rat droppings closer to a raisin or larger. Noise in the attic or chewed fruit points to roof rats, and burrows along a wall point to Norway rats. We confirm it at the inspection.",
      },
      {
        question: "Do you speak with property managers about multi-unit buildings?",
        answer:
          "Yes. We can inspect several units, treat them on the same visit, and give the owner or manager a written report with photos of the entry points we found.",
      },
    ],
    nearby: ["cerritos", "santa-fe-springs", "downey", "bellflower", "la-mirada", "artesia"],
    updated: "2026-12-08",
  },
];
