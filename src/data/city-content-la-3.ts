import type { CityContent } from "./local-seo-types";

// Upgraded content for Los Angeles County city pages, batch 3.
// Prices must stay consistent with /pest-control-cost (same ranges apply in LA County).
export const CITY_CONTENT_LA_3: CityContent[] = [
  // ---------------------------------------------------------------- ARTESIA
  {
    slug: "artesia",
    metaTitle: "Artesia Pest Control: Roof Rats, Opossums & Roaches",
    metaDescription:
      "Rat and wildlife control in Artesia, CA, plus roaches in Pioneer Blvd kitchens. Owner-operated, licensed OPR 14866. Free inspection: 714-323-8262.",
    heroSubtext:
      "Artesia's old dairy land is now tract homes with fruit trees out back and a busy restaurant strip on Pioneer Boulevard. We trap the rats, seal where they got in, and keep the kitchens clean of roaches.",
    sections: [
      {
        heading: "Roof Rats in Artesia Fruit Trees and Attics",
        body: [
          "Most Artesia houses date from the 1950s and 1960s, after the dairies sold off their land, and a lot of them still have the lemon, avocado or loquat tree an earlier owner planted. Roof rats live off that fruit. They nest in the canopy, in ivy on the block walls and in overgrown hedges, then run the wall tops and utility lines to the roof. A gap under a roof tile, a torn vent screen or the space where a pipe enters the wall is enough to get them into the attic.",
          "Yobani inspects the roofline, attic and garage himself and sends you a photo of every entry point he finds, so you can see exactly what the quote covers. We trap the rats that are inside, come back to check and reset the traps, and seal the openings with steel mesh and sheet metal. That exclusion work carries a one-year warranty. If insulation is soiled, cleanup and replacement are quoted separately.",
        ],
        bullets: [
          "Pick up fallen fruit every evening and harvest ripe fruit early",
          "Keep tree branches at least a few feet off the roof",
          "Don't rely on store-bought poison: California restricts the strongest rodenticides around homes (AB 1788), and a poisoned rat can die inside a wall",
        ],
        link: { href: "/services/rodent-control", label: "Rodent control services" },
      },
      {
        heading: "Opossums and Skunks Under Artesia Homes",
        body: [
          "Opossums and skunks cross Artesia's backyards at night and look for a dry, dark spot to sleep. Under a deck, a shed, a detached garage or a raised floor with a broken crawl-space vent all work. You usually notice them by smell, a thump under the floor, or a dog that won't stop barking at the same corner of the yard.",
          "Yobani holds a California Department of Fish and Wildlife trapping license (TP-10962), so he can legally trap and remove these animals for hire. Once the animal is gone, we close the opening with heavy mesh, often buried at the base so it can't be dug under. California law doesn't allow trapped skunks, raccoons or opossums to be moved to another area, so the fix that lasts is sealing the space.",
        ],
        link: { href: "/services/wildlife-trapping", label: "Wildlife trapping and removal" },
      },
      {
        heading: "Restaurant Pest Control on Pioneer Boulevard",
        body: [
          "The stretch of Pioneer Boulevard known as Little India is packed with restaurants, sweet shops, grocers and spice stores. Busy kitchens and storerooms full of flour, lentils, rice and spices draw German cockroaches, mice, and pantry beetles and moths. Roaches often arrive in delivery boxes, and mice come in through the back door and gaps around utility lines.",
          "We set up recurring service on a schedule that works around your hours, with gel baits and crack-and-crevice treatment in kitchens instead of broad spraying, traps and tamper-resistant stations for mice, and a check of dry storage for stored-product pests. You get a written record of each visit to show the health inspector.",
        ],
        link: { href: "/services/commercial-pest-control", label: "Commercial pest control" },
      },
      {
        heading: "Ants, Spiders and Mosquitoes Around Artesia Yards",
        body: [
          "Argentine ants trail along sidewalks and block walls and come indoors during hot, dry spells. Black widows set up in the same walls, in meter boxes and in garages. A quarterly perimeter service with slow ant bait and a non-repellent band around the foundation keeps both down.",
          "Mosquitoes here mostly breed in yard containers: plant saucers, buckets, clogged gutters and pools that stopped running. The Greater Los Angeles County Vector Control District handles public sources and neglected pools. We handle your own yard.",
        ],
        link: { href: "/services/ant-control", label: "Ant control services" },
      },
    ],
    neighborhoods: [
      "Pioneer Boulevard (Little India)",
      "Albert O. Little Community Center and Artesia Park area",
      "Neighborhoods along the 91 Freeway",
      "South Street corridor",
      "Neighborhoods bordering Cerritos",
      "Neighborhoods bordering Norwalk and Bellflower",
    ],
    topServices: [
      { href: "/services/rodent-control", anchor: "roof rat trapping in Artesia" },
      { href: "/services/exclusion-repairs", anchor: "sealing attic and roofline entry points" },
      { href: "/services/wildlife-trapping", anchor: "opossum and skunk removal" },
      { href: "/services/commercial-pest-control", anchor: "restaurant pest control on Pioneer Boulevard" },
    ],
    pricing: [
      { item: "Rodent control (one-time)", range: "$200 to $500", note: "Most attic jobs take several trapping visits" },
      { item: "Exclusion repairs", range: "$300 to $1,500+", note: "One-year warranty on sealing work" },
      { item: "Wildlife trapping", range: "$250 to $600", note: "Sealing quoted separately" },
      { item: "Cockroach control (one-time)", range: "$150 to $300" },
      { item: "General pest control (recurring)", range: "$80 to $150/mo" },
    ],
    extraFaqs: [
      {
        question: "How much does it cost to get rid of rats in an Artesia attic?",
        answer:
          "Rodent trapping usually runs $200 to $500, and sealing the entry points runs $300 to $1,500 or more depending on how many there are and how hard the roofline is to reach. The exact price comes after the free inspection, with photos of each entry point.",
      },
      {
        question: "Is there a warranty on rat-proofing?",
        answer:
          "Yes. Exclusion work, the sealing of entry points with steel mesh, hardware cloth or sheet metal, carries a one-year warranty.",
      },
      {
        question: "Who do I call about mosquitoes from a neighbor's pool in Artesia?",
        answer:
          "Report it to the Greater Los Angeles County Vector Control District, the public agency that covers Artesia. They inspect and treat neglected pools. For mosquitoes breeding on your own property, we can treat the yard.",
      },
    ],
    nearby: ["cerritos", "norwalk", "bellflower", "hawaiian-gardens", "lakewood"],
    updated: "2026-12-08",
  },

  // ---------------------------------------------------------------- PARAMOUNT
  {
    slug: "paramount",
    metaTitle: "Paramount Pest Control: Rats, Skunks & Cockroaches",
    metaDescription:
      "Rat control in Paramount, CA near the LA River, plus skunk and opossum removal and roach treatment for apartments. Free inspection: 714-323-8262.",
    heroSubtext:
      "Paramount packs older homes, apartments and industrial yards into a few square miles beside the Los Angeles River. Rats are the main job here, followed by skunks, opossums and roaches.",
    sections: [
      {
        heading: "Rat Control in Paramount, CA",
        body: [
          "Paramount has both kinds of rats. Norway rats burrow along block walls, under sheds and slabs, and around the metal shops and storage yards in the industrial parts of town. The Los Angeles River channel along the city's west side gives them a long travel route. Roof rats nest higher up, in mature trees and ivy, and get into attics through gaps at the eaves, roof vents and the spot where the cable line enters the house.",
          "On a rodent visit Yobani checks the attic, garage and exterior, photographs each entry point, and tells you which kind of rat you have, because it changes where traps go. We trap, return to check and reset, and seal the openings with steel mesh, hardware cloth or sheet metal. Sealing work carries a one-year warranty.",
        ],
        bullets: [
          "Burrows along a wall or under a slab mean Norway rats",
          "Scratching overhead at night and droppings on the water heater or attic boards mean roof rats",
          "Keep trash bins closed and pet food indoors at night",
        ],
        link: { href: "/services/rodent-control", label: "Rodent control services" },
      },
      {
        heading: "Skunks and Opossums Under Paramount Houses",
        body: [
          "Skunks and opossums move between the river, the parks and backyards at night. Many Paramount homes and duplexes have a raised floor, a detached garage or a back-lot shed, and those are the spaces they move into. Skunk smell coming up through a floor heater register is one of the most common calls we get.",
          "Yobani is licensed by the California Department of Fish and Wildlife to trap wildlife for hire (TP-10962). We trap and remove the animal, then close the crawl-space vent or gap so nothing else moves in. In spring we check for young before sealing, since closing a mother out with babies inside causes a bigger problem. If an animal has died under the house, dead animal removal is a separate, quick job.",
        ],
        link: { href: "/services/wildlife-trapping", label: "Wildlife trapping and removal" },
      },
      {
        heading: "Cockroaches in Paramount Apartments and Older Homes",
        body: [
          "German cockroaches spread through shared walls, plumbing chases and laundry rooms, so in Paramount's apartment buildings one infested unit usually means several. American cockroaches come up through floor drains and sewer cleanouts in the older single-family homes.",
          "We use gel baits and crack-and-crevice treatment in kitchens and bathrooms instead of spraying whole rooms, and schedule a follow-up for German roaches to catch the next hatch. For buildings, we work with the owner or manager to treat affected and neighboring units together. California requires written notice to tenants before pesticide is applied, and we plan around it.",
        ],
        link: { href: "/services/cockroach-control", label: "Cockroach control" },
      },
      {
        heading: "Fleas, Ants and Spiders Near Paramount Parks",
        body: [
          "Homes around Dills Park, Progress Park, Paramount Park and Spane Park see more crickets, Argentine ants and the black widows that follow them into block walls and garages. Opossums and stray cats crossing yards also leave fleas behind. Los Angeles County Public Health links flea-borne typhus to fleas carried by opossums, rats and cats, which is one more reason to keep them out from under the house.",
          "We treat fleas inside and outside on the same visit with a timed follow-up, and handle ants and spiders with a quarterly perimeter service. Mosquito complaints about public sources go to the Greater Los Angeles County Vector Control District.",
        ],
        link: { href: "/services/tick-flea-treatment", label: "Tick and flea treatment" },
      },
    ],
    neighborhoods: [
      "Clearwater",
      "Hynes",
      "Downtown Paramount and the Hay Tree area",
      "Dills Park area",
      "Progress Park area",
      "Neighborhoods along the Los Angeles River",
      "Industrial district",
    ],
    topServices: [
      { href: "/services/rodent-control", anchor: "rat control in Paramount" },
      { href: "/services/exclusion-repairs", anchor: "sealing vents, eaves and crawl spaces" },
      { href: "/services/wildlife-trapping", anchor: "skunk and opossum removal" },
      { href: "/services/cockroach-control", anchor: "cockroach treatment for apartments" },
      { href: "/services/dead-animal-removal", anchor: "dead animal removal under the house" },
    ],
    pricing: [
      { item: "Rodent control (one-time)", range: "$200 to $500" },
      { item: "Exclusion repairs", range: "$300 to $1,500+", note: "One-year warranty on sealing work" },
      { item: "Wildlife trapping", range: "$250 to $600" },
      { item: "Dead animal removal", range: "$150 to $400" },
      { item: "Cockroach control (one-time)", range: "$150 to $300", note: "German roaches usually need a follow-up visit" },
    ],
    extraFaqs: [
      {
        question: "There's a skunk smell under my Paramount house. What should I do first?",
        answer:
          "Keep pets away from the crawl-space openings and don't block a hole you think the skunk is using, since it may be inside with young. Call for a free inspection. We find the entry, trap and remove the skunk, and seal the opening afterward.",
      },
      {
        question: "Is my landlord responsible for rats or roaches in my Paramount apartment?",
        answer:
          "In California, landlords are generally responsible for keeping rental units free of rodents and insects under the state's habitability laws. Tell your landlord in writing. This isn't legal advice; for a dispute, contact a tenant rights group or an attorney.",
      },
      {
        question: "Do you use rat poison?",
        answer:
          "Not as the main tool. California bans the strongest rodenticides around homes and other structures (AB 1788), and poisoned rats often die in walls. We rely on traps, tamper-resistant stations where they're appropriate, and sealing the entry points.",
      },
    ],
    nearby: ["bellflower", "downey", "long-beach", "lakewood"],
    updated: "2026-12-08",
  },

  // ---------------------------------------------------------------- PICO RIVERA
  {
    slug: "pico-rivera",
    metaTitle: "Pico Rivera Pest Control: Raccoons, Skunks & Rats",
    metaDescription:
      "Raccoon, skunk and opossum removal in Pico Rivera, CA, plus roof rat trapping and sealing. CDFW licensed trapper. Free inspection: 714-323-8262.",
    heroSubtext:
      "With the Rio Hondo on one side, the San Gabriel River on the other and Whittier Narrows to the north, Pico Rivera gets more wildlife than most cities we cover. We trap it, remove it and seal the way in.",
    sections: [
      {
        heading: "Raccoon, Skunk and Opossum Removal in Pico Rivera",
        body: [
          "Pico Rivera is bordered by two river channels and the Whittier Narrows Recreation Area, and raccoons, skunks and opossums use all three as travel routes. At night they come into neighborhoods for pet food, fallen fruit and trash, then look for a place to sleep. Skunks dig under porches, concrete steps and slab edges. Opossums move under decks, sheds and raised floors. Raccoons are strong enough to tear off a roof vent or a loose fascia board and get into the attic.",
          "Yobani holds a California Department of Fish and Wildlife trapping license (TP-10962), which a pest company needs to trap these animals for hire. He traps and removes the animal humanely, checks for young in spring, and seals the entry with heavy mesh once the space is empty. California doesn't allow trapped raccoons, skunks or opossums to be moved to another area, so sealing is what keeps the next one out.",
        ],
        bullets: [
          "Feed pets indoors and bring bowls in at night",
          "Pick up fallen avocados and citrus",
          "Use trash cans with tight lids and put them out the morning of pickup",
        ],
        link: { href: "/services/wildlife-trapping", label: "Wildlife trapping and removal" },
      },
      {
        heading: "Roof Rats and Norway Rats in Pico Rivera Homes",
        body: [
          "Most of Pico Rivera's houses were built in the 1950s, around the time Pico and Rivera merged into one city, and many still have the avocado, citrus or pepper tree that came with the lot. Roof rats nest in those trees and in ivy on fences, then run the fence tops and power lines to the roof. Norway rats burrow under sheds and along block walls, especially on the larger lots.",
          "We trap the rats inside, come back to check the traps, and seal the attic and foundation gaps with steel mesh and sheet metal. Every entry point is photographed for your estimate. The sealing work carries a one-year warranty, and soiled insulation can be cleaned out and replaced on a separate quote.",
        ],
        link: { href: "/services/rodent-control", label: "Rodent control services" },
      },
      {
        heading: "Mosquito Control Near the Rivers and Whittier Narrows",
        body: [
          "The river channels and the Whittier Narrows basin hold water after storms, and backyard sources add more: plant saucers, buckets, clogged gutters, fountains and green pools. Invasive Aedes mosquitoes, the small black-and-white ones that bite during the day, breed in water as shallow as a bottle cap.",
          "The Greater Los Angeles County Vector Control District covers Pico Rivera and handles public sources and neglected-pool complaints. On a private mosquito visit we walk the property, dump or treat standing water, apply larvicide where water has to stay, and treat the shady plants where adults rest.",
        ],
        link: { href: "/services/mosquito-control", label: "Mosquito control" },
      },
      {
        heading: "Ants and Black Widows in Pico Rivera Yards",
        body: [
          "Argentine ants run along sidewalks and block walls and come inside during heat waves, looking for water. Black widows set up in the same walls, in meter boxes, woodpiles and garages. A quarterly perimeter service with slow-acting ant bait, a non-repellent band at the foundation and web removal around eaves and garage corners keeps both under control.",
        ],
        link: { href: "/services/spider-control", label: "Spider control" },
      },
    ],
    neighborhoods: [
      "North Pico Rivera near Whittier Narrows",
      "Smith Park area",
      "Rio Hondo Park area",
      "Rosemead Boulevard corridor",
      "Whittier Boulevard corridor",
      "Washington Boulevard and the Pico Rivera Towne Center area",
      "Neighborhoods along the San Gabriel River",
    ],
    topServices: [
      { href: "/services/wildlife-trapping", anchor: "raccoon and skunk removal in Pico Rivera" },
      { href: "/services/rodent-control", anchor: "roof rat trapping" },
      { href: "/services/exclusion-repairs", anchor: "sealing attics, vents and crawl spaces" },
      { href: "/services/mosquito-control", anchor: "backyard mosquito treatment" },
    ],
    pricing: [
      { item: "Wildlife trapping", range: "$250 to $600", note: "Trap and remove; sealing quoted separately" },
      { item: "Exclusion repairs", range: "$300 to $1,500+", note: "One-year warranty on sealing work" },
      { item: "Rodent control (one-time)", range: "$200 to $500" },
      { item: "Mosquito treatment (one-time)", range: "$150 to $300" },
      { item: "Attic cleanout", range: "$500 to $3,000+", note: "Spot cleanup up to full insulation replacement" },
    ],
    extraFaqs: [
      {
        question: "How much does raccoon removal cost in Pico Rivera?",
        answer:
          "Wildlife trapping typically runs $250 to $600. Sealing the entry point is quoted separately, usually as part of $300 to $1,500 or more in exclusion work, and that sealing carries a one-year warranty. The exact price comes after the free inspection.",
      },
      {
        question: "Can I trap a raccoon or skunk myself and release it somewhere else?",
        answer:
          "No. California doesn't allow trapped raccoons, skunks or opossums to be relocated. Anyone trapping them for hire also needs a CDFW trapping license. Yobani holds one (TP-10962).",
      },
      {
        question: "Can you get a raccoon out of my attic?",
        answer:
          "Yes. We find where it's getting in, trap and remove it, check for young, then repair the opening with heavy mesh or sheet metal. Damaged or soiled insulation can be cleaned up afterward on a separate quote.",
      },
    ],
    nearby: ["whittier", "downey", "santa-fe-springs", "norwalk"],
    updated: "2026-12-08",
  },

  // ---------------------------------------------------------------- SANTA FE SPRINGS
  {
    slug: "santa-fe-springs",
    metaTitle: "Santa Fe Springs Pest Control: Warehouse & Home Rodents",
    metaDescription:
      "Commercial rodent control for Santa Fe Springs warehouses and food businesses, plus rats and wildlife at homes. Free inspection: 714-323-8262.",
    heroSubtext:
      "Most of Santa Fe Springs is warehouses, distribution and food businesses, with a few older neighborhoods in between. We keep rodents out of both, with a written record for every commercial visit.",
    sections: [
      {
        heading: "Commercial Rodent Control for Santa Fe Springs Warehouses",
        body: [
          "The old oil field that made Santa Fe Springs famous in the 1920s is now mostly covered by warehouses, distribution centers, food processors and offices. Big buildings with roll-up doors open all day are easy for mice and Norway rats to get into. They come in under worn door sweeps, through gaps around dock seals and pipe penetrations, and inside pallets and cardboard, then nest in racking, behind stored product and in break rooms.",
          "A commercial program starts with a free walk-through of the building and exterior. We place and number traps and tamper-resistant stations, check them on a set schedule, and leave a service report after each visit that you can show an auditor or inspector. Where rodents keep getting in, we seal the gaps with steel mesh and sheet metal. That exclusion work carries a one-year warranty.",
        ],
        bullets: [
          "Keep dock doors closed when not loading",
          "Replace worn door sweeps and dock seals",
          "Store pallets and product off the floor and away from walls",
          "Keep break-room food in sealed containers",
        ],
        link: { href: "/services/commercial-pest-control", label: "Commercial pest control" },
      },
      {
        heading: "Cockroaches and Flies in Food Businesses",
        body: [
          "Food processors, commercial kitchens and break rooms in Santa Fe Springs deal with German cockroaches, which ride in on deliveries and spread through equipment and wall voids. Drain flies and fruit flies breed in floor drains and trash areas.",
          "We use gel baits and crack-and-crevice treatment around equipment and drains rather than broad spraying, and treat drains at the source. Service can be scheduled before or after production hours.",
        ],
        link: { href: "/services/cockroach-control", label: "Cockroach control" },
      },
      {
        heading: "Roof Rats and Wildlife in Santa Fe Springs Neighborhoods",
        body: [
          "The residential side of Santa Fe Springs is small and older, with single-family homes around Santa Fe Springs Park and off Pioneer Boulevard and Telegraph Road. Mature fruit trees and ivy give roof rats food and cover, and they reach attics from branches and fence tops. Skunks and opossums use the open oil-field land and the San Gabriel River corridor and settle under raised floors, decks and sheds.",
          "Yobani inspects the attic, roofline and crawl space, photographs each entry point, and quotes before starting. He holds a California Department of Fish and Wildlife trapping license (TP-10962) for removing skunks, opossums and raccoons. We trap and remove, then seal the openings so the next animal can't move in.",
        ],
        link: { href: "/services/rodent-control", label: "Rodent control services" },
      },
    ],
    neighborhoods: [
      "Santa Fe Springs Park area",
      "Heritage Park and Clarke Estate area",
      "Pioneer Boulevard",
      "Telegraph Road corridor",
      "Neighborhoods near the San Gabriel River",
      "Industrial and warehouse districts",
    ],
    topServices: [
      { href: "/services/commercial-pest-control", anchor: "warehouse and food plant pest control in Santa Fe Springs" },
      { href: "/services/rodent-control", anchor: "rodent trapping for homes and businesses" },
      { href: "/services/exclusion-repairs", anchor: "sealing dock doors and building gaps" },
      { href: "/services/cockroach-control", anchor: "cockroach control for commercial kitchens" },
      { href: "/services/wildlife-trapping", anchor: "skunk and opossum removal" },
    ],
    pricing: [
      { item: "Rodent control (one-time)", range: "$200 to $500" },
      { item: "Rodent control (recurring)", range: "$100 to $200/mo", note: "Larger commercial buildings are quoted after a walk-through" },
      { item: "Exclusion repairs", range: "$300 to $1,500+", note: "One-year warranty on sealing work" },
      { item: "Cockroach control (one-time)", range: "$150 to $300" },
      { item: "Wildlife trapping", range: "$250 to $600" },
    ],
    extraFaqs: [
      {
        question: "What does a commercial pest service report include?",
        answer:
          "Each visit's report lists the date, the stations and traps checked, activity found, anything applied, and recommendations such as a door sweep to replace. Keep them in a binder or file for food-safety auditors and health inspectors.",
      },
      {
        question: "How much does commercial pest control cost in Santa Fe Springs?",
        answer:
          "It depends on the building size, how many stations it needs and how often we visit. We walk the building for free and give you a written quote before any work starts.",
      },
      {
        question: "Who handles mosquito complaints in Santa Fe Springs?",
        answer:
          "The Greater Los Angeles County Vector Control District covers Santa Fe Springs and responds to public mosquito sources and neglected pools. We treat standing water and resting areas on your own property.",
      },
    ],
    nearby: ["whittier", "norwalk", "pico-rivera", "downey", "la-mirada"],
    updated: "2026-12-08",
  },

  // ---------------------------------------------------------------- LA PUENTE
  {
    slug: "la-puente",
    metaTitle: "La Puente Pest Control: Roof Rats, Opossums & Skunks",
    metaDescription:
      "Roof rat trapping and attic sealing in La Puente, CA, plus opossum, skunk and raccoon removal. Owner-operated, CDFW licensed. Call 714-323-8262.",
    heroSubtext:
      "La Puente's big lots and old fruit trees feed a lot of roof rats, and San Jose Creek brings opossums, skunks and raccoons through town. We trap them, remove them and seal up the house.",
    sections: [
      {
        heading: "Roof Rat Control in La Puente",
        body: [
          "La Puente has more backyard fruit than most cities we serve. Postwar lots here are often deep, and many have avocado, citrus, fig and loquat trees that have been growing for decades. Roof rats eat the fruit at night, nest in the canopy and in ivy along the fences, and step onto the roof from branches touching the eaves. In the attic they chew wiring and flatten and soil the insulation.",
          "Yobani inspects the roof, attic and garage himself and photographs each entry point for your estimate. We trap the rats inside, return to check and reset, and seal the gaps with steel mesh, hardware cloth and sheet metal. Sealing carries a one-year warranty. If the attic insulation is soiled, we can sanitize and replace it on a separate quote.",
        ],
        bullets: [
          "Pick up fallen fruit daily and don't leave ripe fruit on the tree",
          "Cut branches back from the roof and trim ivy off fences and walls",
          "Keep chicken feed and pet food in sealed metal bins",
        ],
        link: { href: "/services/rodent-control", label: "Rodent control services" },
      },
      {
        heading: "Norway Rats Under Sheds, Coops and Patios",
        body: [
          "On the larger La Puente lots, Norway rats burrow under sheds, chicken coops, patio slabs and stacked lumber. Fresh dirt mounds with a round hole, runs worn along a wall, and gnawed feed bags are the giveaways.",
          "We trap along the runways and seal burrow entries and gaps under sheds with buried hardware cloth. California restricts the strongest rat poisons around homes (AB 1788), so we rely on traps, sealing and cleanup of food sources rather than poison.",
        ],
        link: { href: "/services/exclusion-repairs", label: "Exclusion and rodent-proofing" },
      },
      {
        heading: "Opossums, Skunks and Raccoons Along San Jose Creek",
        body: [
          "San Jose Creek, the channel that gave La Puente its name, runs past the south side of town, and the unincorporated neighborhoods around the city, Valinda, Avocado Heights and West Puente Valley, add more yards and open space for wildlife to move through. Opossums and skunks den under raised floors, decks and garages. Raccoons go for attics and pull at loose vents and roof edges.",
          "Yobani holds a California Department of Fish and Wildlife trapping license (TP-10962). He traps and removes the animal humanely, checks for young in spring, and then seals the opening. Trapped wildlife can't legally be relocated in California, so sealing the space is what stops it from happening again.",
        ],
        link: { href: "/services/wildlife-trapping", label: "Wildlife trapping and removal" },
      },
      {
        heading: "Mosquitoes, Ants and Roaches in La Puente",
        body: [
          "Mosquito control in La Puente falls under the San Gabriel Valley Mosquito and Vector Control District, which inspects public sources and neglected pools. On your property we dump or treat standing water, apply larvicide where water has to stay, and treat shady resting areas.",
          "Argentine ants, German cockroaches in kitchens and black widows in block walls and garages are the other regular calls. A quarterly perimeter service handles the ants and spiders, and roaches get gel baits and a follow-up visit.",
        ],
        link: { href: "/services/mosquito-control", label: "Mosquito control" },
      },
    ],
    neighborhoods: [
      "Old Town La Puente (Main Street)",
      "La Puente Park area",
      "Hacienda Boulevard corridor",
      "Amar Road corridor",
      "Glendora Avenue",
      "Neighborhoods near San Jose Creek",
      "Valinda, Avocado Heights and West Puente Valley (nearby unincorporated areas)",
    ],
    topServices: [
      { href: "/services/rodent-control", anchor: "roof rat control in La Puente" },
      { href: "/services/exclusion-repairs", anchor: "attic and shed rodent-proofing" },
      { href: "/services/wildlife-trapping", anchor: "opossum, skunk and raccoon removal" },
      { href: "/services/attic-cleanout", anchor: "attic cleanup after rats" },
    ],
    pricing: [
      { item: "Rodent control (one-time)", range: "$200 to $500", note: "Several trapping visits on most attic jobs" },
      { item: "Exclusion repairs", range: "$300 to $1,500+", note: "One-year warranty on sealing work" },
      { item: "Attic cleanout", range: "$500 to $3,000+", note: "Spot cleanup up to full insulation replacement" },
      { item: "Wildlife trapping", range: "$250 to $600" },
      { item: "Mosquito treatment (one-time)", range: "$150 to $300" },
    ],
    extraFaqs: [
      {
        question: "How much does attic rat cleanup cost in La Puente?",
        answer:
          "Attic cleanout runs $500 to $3,000 or more, from spot cleanup and sanitizing to full insulation removal and replacement. Trapping ($200 to $500) and sealing ($300 to $1,500 or more) are separate. Exact pricing comes after the free inspection.",
      },
      {
        question: "Is it safe to clean up rat droppings myself?",
        answer:
          "Don't sweep or vacuum them, which puts dust in the air. The CDC recommends airing out the space, wearing gloves, soaking droppings with a bleach solution, and wiping them up with paper towels. For a whole attic, it's usually better to have it professionally cleaned.",
      },
      {
        question: "How long does it take to clear rats out of a La Puente attic?",
        answer:
          "Most attic jobs take a few visits over one to three weeks. We set traps, check and reset them on return visits, and seal the entry points. Homes with several fruit trees close to the roof can take longer, so trimming branches back helps.",
      },
    ],
    nearby: ["hacienda-heights", "rowland-heights", "walnut", "diamond-bar"],
    updated: "2026-12-08",
  },
];
