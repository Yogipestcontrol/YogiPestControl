import type { CityContent } from "./local-seo-types";

// Upgraded content for Los Angeles County city pages (batch 2).
// Prices must stay consistent with /pest-control-cost. Same ranges apply in LA County; exact price follows the free inspection.
export const CITY_CONTENT_LA_2: CityContent[] = [
  // ---------------------------------------------------------------- DOWNEY
  {
    slug: "downey",
    metaTitle: "Downey Pest Control: Roof Rats, Raccoons & Skunks",
    metaDescription:
      "Downey rodent and wildlife control near the Rio Hondo and San Gabriel River. Roof rats trapped, entry points sealed, 1-year warranty. Call 714-323-8262.",
    heroSubtext:
      "Downey's two river channels and its old orchard trees keep rats and wildlife busy across town. Yogi's Pest Control traps what's inside, seals how it got in, and sends you photos of every entry point.",
    sections: [
      {
        heading: "Roof Rats in Downey Attics and Fruit Trees",
        body: [
          "Downey was citrus and walnut country before the houses went in, and a lot of older lots still have an orange, lemon or avocado tree in back. Add queen palms, bougainvillea and ivy on the block walls and you have everything a roof rat needs. They nest up in the canopy, eat the fruit, and travel along fence tops and the power lines to reach the roof. From there it only takes a gap the size of a quarter at the eaves, a torn vent screen or the space around a pipe to get into the attic.",
          "Most calls start with scratching overhead at night, droppings in the garage, or half-eaten fruit on the ground. Yobani inspects the attic and the whole roofline for free and photographs each entry point so you can see exactly what needs sealing. He traps over several visits, checks and resets on a schedule, and closes the openings with steel mesh, hardware cloth or sheet metal. That sealing work comes with a one-year warranty.",
        ],
        bullets: [
          "Pick up fallen fruit every few days, especially in late summer",
          "Trim branches and palm fronds at least a few feet back from the roof",
          "Store pet food and birdseed in sealed bins, not open bags in the garage",
        ],
        link: { href: "/services/rodent-control", label: "Rodent control and attic trapping" },
      },
      {
        heading: "Raccoons, Opossums and Skunks Near the Rio Hondo and San Gabriel River",
        body: [
          "The Rio Hondo runs along Downey's west side and the San Gabriel River along the east, with Wilderness Park and its ponds sitting between the 605 and the river. Both channels are travel routes for wildlife. Raccoons, opossums and skunks follow them at night and then head into nearby neighborhoods looking for food, water and a dry place to den. Homes in the blocks near Rio Hondo Golf Club, the Los Amigos golf course and the east side by the river get the most visits.",
          "Older Downey homes with raised foundations give them that dry place. A skunk smell coming up through the floor, thumping under the house at night, or a dog that won't stop barking at the crawl-space vent usually means something has moved in. Yobani holds a California wildlife trapping license (TP-10962), which the state requires to trap these animals for hire. He traps and removes the animal humanely, then seals the vent or opening. California law does not allow trapped raccoons, skunks or opossums to be relocated, so be wary of anyone who promises to move them somewhere else.",
        ],
        link: { href: "/services/wildlife-trapping", label: "Wildlife trapping and removal" },
      },
      {
        heading: "Attic Cleanup After Rats in Downey",
        body: [
          "If rats have been living in the attic for a while, sealing and trapping is only part of the job. Droppings and urine soak into the insulation, and the smell can carry into the rooms below. Yobani looks at how much of the attic is affected and tells you whether a spot cleanup and sanitizing will do or whether the insulation should come out and be replaced.",
          "Don't sweep or vacuum droppings yourself. Stirring up the dust is what makes rodent cleanup risky. Attic cleanout is quoted on its own after the inspection, with photos of what we found.",
        ],
        link: { href: "/services/attic-cleanout", label: "Attic cleanout and sanitizing" },
      },
      {
        heading: "Mosquitoes, Ants and Spiders Around Downey Homes",
        body: [
          "Between the river channels, the park ponds and a lot of backyard pools, Downey has plenty of places for mosquitoes to breed. Invasive Aedes mosquitoes, the small black-and-white ones that bite during the day, have spread across southeast LA County and lay eggs in containers as small as a bottle cap. The Greater Los Angeles County Vector Control District handles public sources and reported neglected pools. On a home visit we dump or treat standing water in the yard and spray the shady plants where adults rest.",
          "Argentine ants trail in from irrigated planters whenever it gets hot, and black widows set up in block walls, meter boxes and garage corners. A quarterly perimeter service with baits and a non-repellent band around the foundation handles both, and we'll come back between visits if they return.",
        ],
        link: { href: "/services/mosquito-control", label: "Mosquito control services" },
      },
    ],
    neighborhoods: [
      "Downtown Downey",
      "Northeast Downey",
      "Rio Hondo area",
      "Los Amigos",
      "Wilderness Park area",
      "Downey Landing",
      "South Downey near Stonewood",
    ],
    topServices: [
      { href: "/services/rodent-control", anchor: "roof rat trapping in Downey attics" },
      { href: "/services/wildlife-trapping", anchor: "raccoon and skunk removal near the Downey river channels" },
      { href: "/services/exclusion-repairs", anchor: "sealing rooflines and crawl-space vents" },
      { href: "/services/attic-cleanout", anchor: "attic cleanup after rats" },
      { href: "/services/mosquito-control", anchor: "backyard mosquito treatment" },
    ],
    pricing: [
      { item: "Rodent control (one-time)", range: "$200 to $500", note: "Trapping plus follow-up visits" },
      { item: "Exclusion repairs", range: "$300 to $1,500+", note: "One-year warranty on sealing work" },
      { item: "Wildlife trapping", range: "$250 to $600", note: "Sealing quoted separately" },
      { item: "Attic cleanout", range: "$500 to $3,000+", note: "Spot cleanup up to full insulation replacement" },
      { item: "Mosquito treatment (one-time)", range: "$150 to $300" },
    ],
    extraFaqs: [
      {
        question: "Can I use rat poison in my Downey yard?",
        answer:
          "California's AB 1788 bans most uses of second-generation anticoagulant rat poisons, and poisoned rats often die inside walls where they cause a smell. Poison also doesn't stop new rats from coming in. Trapping and sealing the entry points is what actually solves the problem.",
      },
      {
        question: "What should a rodent estimate in Downey include?",
        answer:
          "It should list each entry point, the material used to seal it, the number of trapping visits, and the warranty. Yobani sends photos of every entry point with his estimate so you can see what you're paying for. Exact pricing comes after the free inspection.",
      },
      {
        question: "Are you open on weekends in Downey?",
        answer:
          "Yes. We're open 7 days a week, 8 AM to 8 PM. Call 714-323-8262 or book a free inspection online.",
      },
    ],
    nearby: ["bellflower", "norwalk", "pico-rivera", "santa-fe-springs", "paramount"],
    updated: "2026-12-08",
  },

  // ---------------------------------------------------------------- LA MIRADA
  {
    slug: "la-mirada",
    metaTitle: "La Mirada Pest Control: Roof Rats & Wildlife Removal",
    metaDescription:
      "La Mirada pest control for roof rats in olive and citrus trees, raccoons, skunks and ants. Owner-operated, licensed OPR 14866. Free inspection with photos.",
    heroSubtext:
      "La Mirada's old olive groves and 1960s tract homes give roof rats food and a way into the attic. We trap them, seal the openings, and handle the raccoons and skunks that come through at night.",
    sections: [
      {
        heading: "Roof Rats in La Mirada's Olive, Citrus and Palm Trees",
        body: [
          "La Mirada was once Andrew McNally's Windermere Ranch, planted in olives, lemons and grapefruit. Olive trees are still all over town, from Biola University's grove to the parks and plenty of front yards, and older lots often have a lemon or orange tree out back. Roof rats feed on the fallen fruit and nest in the dense canopy and in palms and ivy. They run block walls and utility lines to the roof and squeeze in through gaps at the eaves, roof vents and pipe openings.",
          "Most La Mirada homes were built in the late 1950s and 1960s, and by now the original vent screens and roof edges have gaps a rat can use. Yobani inspects the attic and roofline for free and photographs each entry point. He traps inside over several visits, then seals the openings with steel mesh, hardware cloth or sheet metal. The sealing work carries a one-year warranty.",
        ],
        bullets: [
          "Rake up fallen olives and citrus regularly",
          "Cut back branches that touch or hang over the roof",
          "Don't leave pet food or water out overnight",
        ],
        link: { href: "/services/rodent-control", label: "Rodent control and attic trapping" },
      },
      {
        heading: "Raccoons, Skunks and Opossums Near Creek Park and Neff Park",
        body: [
          "La Mirada has more open green space than most of its neighbors: Creek Park along La Mirada Creek, Neff Park with the old ranch buildings, La Mirada Regional Park and the golf course. Wildlife moves through all of them at night, and the homes that back onto or sit near those parks see raccoons on the roof, skunks digging in the lawn for grubs, and opossums going through trash and pet food.",
          "When they find a gap under a porch, a loose crawl-space screen or a broken attic vent, they move in. Yobani is licensed by the California Department of Fish and Wildlife to trap wildlife for hire (TP-10962). He traps and removes the animal humanely and then seals the entry. California does not allow trapped raccoons, skunks or opossums to be relocated, which is worth knowing if you're comparing quotes.",
        ],
        link: { href: "/services/wildlife-trapping", label: "Wildlife trapping and removal" },
      },
      {
        heading: "Ants, Spiders and Gophers in La Mirada Yards",
        body: [
          "Irrigated lawns and planter beds keep Argentine ants going all year, and they head indoors during heat waves and after heavy watering. Slow-acting baits the workers carry back to the nest, plus a non-repellent band at the foundation, work far better than spraying the trails you see.",
          "Black widows like the block walls, meter boxes and stored items in La Mirada's attached garages. Larger lawns near the parks also get gophers, which push up mounds and chew sprinkler lines. We trap gophers in active tunnels and come back to check and reset the traps.",
        ],
        link: { href: "/services/ant-control", label: "Ant control services" },
      },
    ],
    neighborhoods: [
      "Biola University area",
      "Creek Park area",
      "Neff Park area",
      "La Mirada Regional Park area",
      "La Mirada Golf Course area",
      "Imperial Highway corridor",
    ],
    topServices: [
      { href: "/services/rodent-control", anchor: "roof rat control in La Mirada" },
      { href: "/services/wildlife-trapping", anchor: "raccoon and skunk trapping near La Mirada parks" },
      { href: "/services/exclusion-repairs", anchor: "sealing attic vents and eaves" },
      { href: "/services/ant-control", anchor: "Argentine ant baiting" },
      { href: "/services/gopher-control", anchor: "gopher trapping in La Mirada lawns" },
    ],
    pricing: [
      { item: "Rodent control (one-time)", range: "$200 to $500", note: "Trapping plus follow-up visits" },
      { item: "Exclusion repairs", range: "$300 to $1,500+", note: "One-year warranty on sealing work" },
      { item: "Wildlife trapping", range: "$250 to $600" },
      { item: "Gopher control", range: "$250 to $600" },
      { item: "Ant control (one-time)", range: "$150 to $250" },
    ],
    extraFaqs: [
      {
        question: "How much does roof rat control cost in La Mirada?",
        answer:
          "Trapping and follow-up visits usually run $200 to $500. Sealing the entry points is a separate quote, typically $300 to $1,500 or more depending on the number of openings and the roof. The exact price comes after the free inspection, along with photos of each entry point.",
      },
      {
        question: "A skunk is digging up my lawn in La Mirada. Will it go under the house?",
        answer:
          "It might. Skunks dig for grubs at night and look for a dry spot to den nearby, often under a porch, deck or shed. Check for gaps and fresh digging along the foundation. If you smell skunk under the floor, call us so we can trap it and close the opening.",
      },
      {
        question: "Which agency handles mosquitoes in La Mirada?",
        answer:
          "La Mirada is in the Greater Los Angeles County Vector Control District, which inspects public mosquito sources and neglected pools. For mosquitoes breeding in your own yard, we can find and treat the sources.",
      },
    ],
    nearby: ["la-habra", "buena-park", "fullerton", "santa-fe-springs", "whittier", "norwalk"],
    updated: "2026-12-08",
  },

  // ---------------------------------------------------------------- BELLFLOWER
  {
    slug: "bellflower",
    metaTitle: "Bellflower Pest Control: Rats, Roaches & Wildlife",
    metaDescription:
      "Bellflower pest control for rats, roaches and wildlife in homes and apartments. Owner-operated, licensed OPR 14866. Free inspection: 714-323-8262.",
    heroSubtext:
      "Bellflower's small lots, back houses and apartments sit close together, so rats and roaches move easily from one property to the next. We trap, seal and treat, and we work with landlords and tenants.",
    sections: [
      {
        heading: "Rats in Bellflower Homes, Back Houses and Garages",
        body: [
          "Bellflower was dairy and farm land until the post-war boom, and the lots that came out of it are small and close together. Many have a back house or converted garage, a fruit tree or two and a block wall on every side. Roof rats nest in the trees, palms and climbing vines and use fence tops and utility lines to reach the roof. Norway rats stay at ground level, burrowing under sheds, slabs and stacked materials along the back fence.",
          "Because the houses are so close, rats rarely belong to just one property. If you're catching them but they keep coming back, the problem is usually unsealed openings. Yobani inspects for free, photographs each entry point, traps over several visits, and seals with steel mesh and sheet metal. The exclusion work carries a one-year warranty.",
        ],
        link: { href: "/services/rodent-control", label: "Rodent control services" },
      },
      {
        heading: "Opossums, Raccoons and Skunks Under Bellflower Homes",
        body: [
          "Wildlife still moves through Bellflower at night, especially around Simms Park, Caruthers Park and Thompson Park and along the alleys behind the older streets. Opossums and skunks look for space under raised floors, porches, back-house additions and piles of lumber. Raccoons go for the roof and attic vents.",
          "Opossums also matter because of fleas. LA County Public Health links flea-borne typhus to fleas carried by rats, opossums and stray cats. Yobani holds a CDFW wildlife trapping license (TP-10962). He traps and removes the animal humanely, closes the opening, and can treat the yard and house for fleas on the same job.",
        ],
        link: { href: "/services/wildlife-trapping", label: "Wildlife trapping and removal" },
      },
      {
        heading: "Cockroaches and Bed Bugs in Bellflower Apartments",
        body: [
          "Bellflower has a large share of duplexes, fourplexes and courtyard apartment buildings. German cockroaches travel between units through plumbing walls and cabinets, so treating one apartment alone rarely holds. We use gel baits and crack-and-crevice treatment in kitchens and bathrooms and come back for a follow-up to catch the next hatch. Bed bugs spread the same way and need a careful inspection of every bedroom before treatment.",
          "California law generally puts rodent and insect control in rentals on the landlord. Tenants should report problems in writing. Landlords and property managers can set up service for a whole building, and pesticide work in occupied units follows the state's advance notice rules.",
        ],
        link: { href: "/services/cockroach-control", label: "Cockroach control services" },
      },
      {
        heading: "Restaurant and Market Pest Control on Bellflower Boulevard",
        body: [
          "The restaurants, bakeries and markets along Bellflower Boulevard and the surrounding commercial streets deal with German cockroaches, drain flies and mice. Health inspectors expect a vermin-free kitchen and want to see that you're on a service schedule.",
          "We focus on floor drains, equipment bases, dry storage and the back door where deliveries come in, and we provide service records after each visit.",
        ],
        link: { href: "/services/commercial-pest-control", label: "Commercial pest control" },
      },
    ],
    neighborhoods: [
      "Downtown Bellflower",
      "Simms Park area",
      "Caruthers Park area",
      "Thompson Park area",
      "Bellflower Boulevard corridor",
      "North Bellflower near Downey",
    ],
    topServices: [
      { href: "/services/rodent-control", anchor: "rat trapping in Bellflower homes" },
      { href: "/services/exclusion-repairs", anchor: "sealing rat entry points with a one-year warranty" },
      { href: "/services/cockroach-control", anchor: "cockroach treatment for Bellflower apartments" },
      { href: "/services/wildlife-trapping", anchor: "opossum and skunk removal" },
      { href: "/services/bed-bug-treatment", anchor: "bed bug treatment" },
    ],
    pricing: [
      { item: "Rodent control (one-time)", range: "$200 to $500", note: "Trapping plus follow-up visits" },
      { item: "Exclusion repairs", range: "$300 to $1,500+", note: "One-year warranty on sealing work" },
      { item: "Cockroach control (one-time)", range: "$150 to $300" },
      { item: "Bed bug treatment", range: "$500 to $1,500" },
      { item: "Wildlife trapping", range: "$250 to $600" },
    ],
    extraFaqs: [
      {
        question: "My neighbor has rats and now I do. What can I do in Bellflower?",
        answer:
          "Seal your own house first, since that's the part you control. We find and close the entry points and trap the rats already inside. For a neighboring property with an ongoing problem, the city's code enforcement office is the place to report it.",
      },
      {
        question: "How much is cockroach treatment for a Bellflower apartment?",
        answer:
          "A one-time cockroach treatment usually runs $150 to $300, including a follow-up when needed. Treating the units next door at the same time gives the best results. The exact price comes after the free inspection.",
      },
      {
        question: "Which agency handles mosquitoes in Bellflower?",
        answer:
          "Bellflower is covered by the Greater Los Angeles County Vector Control District, which inspects public mosquito sources and reported neglected pools. We treat mosquito breeding spots in private yards.",
      },
    ],
    nearby: ["downey", "lakewood", "paramount", "norwalk", "cerritos"],
    updated: "2026-12-08",
  },

  // ---------------------------------------------------------------- HAWAIIAN GARDENS
  {
    slug: "hawaiian-gardens",
    metaTitle: "Hawaiian Gardens Pest Control: Rats, Opossums & Fleas",
    metaDescription:
      "Hawaiian Gardens pest control for rats, roaches, opossums and fleas in small homes and apartments. Licensed OPR 14866. Free inspection, open 7 days.",
    heroSubtext:
      "Hawaiian Gardens fits a lot of homes, apartments and mobile home parks into one square mile, and pests move fast between them. We trap rats and opossums, seal the gaps, and treat the roaches and fleas.",
    sections: [
      {
        heading: "Rat Control in Hawaiian Gardens' Tight Neighborhoods",
        body: [
          "Hawaiian Gardens is the smallest city by area in Los Angeles County, a little under one square mile, bordered by Lakewood, Long Beach and Cypress. Around Clarkdale Park and Lee Ware Park the streets are lined with small older houses, many with a second unit in back, mixed with apartments and mobile home parks. Roof rats nest in palms, fruit trees and vines and cross between yards on fences and power lines. Norway rats burrow under sheds, along slabs and beneath mobile home skirting.",
          "With houses this close together, sealing matters more than anything. Yobani inspects for free and photographs each opening, traps the rats already inside over a few visits, and seals the gaps with steel mesh and sheet metal. Exclusion work carries a one-year warranty.",
        ],
        link: { href: "/services/rodent-control", label: "Rodent control services" },
      },
      {
        heading: "Opossums Under Mobile Homes and Raised Floors",
        body: [
          "Opossums are one of the most common wildlife calls in a town like Hawaiian Gardens. The space under a mobile home, a porch or a raised floor is dry and protected, and they find it through torn skirting or a loose vent screen. Skunks and raccoons use the same openings. The signs are noises under the floor at night, a strong smell, or pets suddenly covered in fleas.",
          "Yobani is licensed by CDFW to trap wildlife for hire (TP-10962). He sets traps at the entry, removes the animal humanely once it's caught, and then closes the opening with heavy mesh. If an animal has died under the house, dead animal removal is a separate service.",
        ],
        link: { href: "/services/wildlife-trapping", label: "Wildlife trapping and removal" },
      },
      {
        heading: "Fleas, Roaches and Ants in Hawaiian Gardens Homes",
        body: [
          "LA County Public Health links flea-borne typhus to fleas carried by rats, opossums and stray cats, so fleas from wildlife are more than a nuisance. We treat inside and out with a timed follow-up to catch newly hatched fleas, and pets should be on a vet-recommended preventive at the same time.",
          "German cockroaches spread between apartments through shared plumbing walls, and Argentine ants come in during every heat wave. We bait roaches in kitchens and bathrooms, bait ant trails back to the nest, and treat the foundation. The restaurants and businesses along Carson Street and Norwalk Boulevard can get recurring service with service records after every visit.",
        ],
        link: { href: "/services/tick-flea-treatment", label: "Tick and flea treatment" },
      },
    ],
    neighborhoods: [
      "Clarkdale Park area",
      "Lee Ware Park area",
      "Carson Street corridor",
      "Norwalk Boulevard corridor",
      "Mobile home parks",
    ],
    topServices: [
      { href: "/services/rodent-control", anchor: "rat control in Hawaiian Gardens" },
      { href: "/services/wildlife-trapping", anchor: "opossum removal under mobile homes" },
      { href: "/services/tick-flea-treatment", anchor: "flea treatment inside and out" },
      { href: "/services/cockroach-control", anchor: "cockroach treatment for apartments" },
    ],
    pricing: [
      { item: "Rodent control (one-time)", range: "$200 to $500", note: "Trapping plus follow-up visits" },
      { item: "Wildlife trapping", range: "$250 to $600", note: "Sealing quoted separately" },
      { item: "Exclusion repairs", range: "$300 to $1,500+", note: "One-year warranty on sealing work" },
      { item: "Tick and flea treatment (one-time)", range: "$200 to $400" },
      { item: "Dead animal removal", range: "$150 to $400" },
    ],
    extraFaqs: [
      {
        question: "Can I trap an opossum myself and release it somewhere else?",
        answer:
          "No. California does not allow trapped opossums, raccoons or skunks to be relocated. Trapping them for hire also requires a CDFW license, which Yobani holds (TP-10962). The lasting fix is sealing the opening so another animal can't move in.",
      },
      {
        question: "Who handles mosquitoes in public areas of Hawaiian Gardens?",
        answer:
          "Hawaiian Gardens is covered by the Greater Los Angeles County Vector Control District. It inspects public mosquito sources and reported neglected pools. We treat breeding spots in private yards.",
      },
      {
        question: "Do you have Hawaiian Gardens pricing?",
        answer:
          "We use the same price ranges across our whole service area. Rodent trapping usually runs $200 to $500 and wildlife trapping $250 to $600, with sealing quoted separately. The exact price comes after the free inspection.",
      },
    ],
    nearby: ["lakewood", "cerritos", "long-beach", "cypress", "los-alamitos"],
    updated: "2026-12-08",
  },

  // ---------------------------------------------------------------- SIGNAL HILL
  {
    slug: "signal-hill",
    metaTitle: "Signal Hill Pest Control: Roof Rats & Wildlife",
    metaDescription:
      "Signal Hill pest control for hillside roof rats, raccoons, skunks, ants and spiders. Owner-operated, licensed OPR 14866. Free inspection with photos.",
    heroSubtext:
      "Signal Hill mixes hilltop view homes, townhome rows and older bungalows on the lower streets. Roof rats and wildlife find a different way into each, and we trap them and seal those openings.",
    sections: [
      {
        heading: "Roof Rats on the Hill and in Townhome Rows",
        body: [
          "After oil was struck at the Alamitos No. 1 well in 1921, now Discovery Well Park, Signal Hill spent decades as an oil field. Much of the hilltop around Hilltop Park and the Panorama Promenade was built with view homes, townhomes and condos once the land was cleared, and those projects came with tall palms, dense slope planting and retaining walls. Roof rats use all of it. They nest in the palms and ground cover and climb to rooflines, roof vents and the gaps where stucco meets the roof.",
          "In townhome and condo complexes, units share roofs and attic space, so rats move along the row. A trap in one unit won't solve it if the neighbors' openings stay open. Yobani inspects for free, photographs every entry point, and gives a written estimate you or your HOA can review. He traps over several visits and seals with steel mesh, hardware cloth or sheet metal under a one-year warranty.",
        ],
        link: { href: "/services/rodent-control", label: "Rodent control services" },
      },
      {
        heading: "Raccoons, Skunks and Opossums in Signal Hill's Older Homes",
        body: [
          "The lower streets have older bungalows and small apartment buildings, many on raised foundations with crawl-space vents near the ground. Raccoons, skunks and opossums use those crawl spaces, along with the open lots and the remaining oil sites around town, as places to den. A musky smell through the floor or noise under the house at night are the usual signs.",
          "Yobani holds a CDFW wildlife trapping license (TP-10962). He traps and removes the animal humanely and seals the opening. California does not allow trapped raccoons, skunks or opossums to be relocated, so a quote that promises to move them somewhere else is a red flag.",
        ],
        link: { href: "/services/wildlife-trapping", label: "Wildlife trapping and removal" },
      },
      {
        heading: "Ants, Spiders and Roaches Around Signal Hill Homes",
        body: [
          "Argentine ants follow irrigation lines down the hillside landscaping and into kitchens, especially during hot spells. Black widows settle into retaining walls, garages and meter boxes. Apartment buildings on the lower streets deal with German cockroaches that move through shared plumbing.",
          "A quarterly perimeter service with ant baits and a non-repellent band handles the ants and spiders. For roaches we use gel baits and crack-and-crevice treatment with a follow-up visit. Products are EPA-registered and applied according to the label.",
        ],
        link: { href: "/services/ant-control", label: "Ant control services" },
      },
    ],
    neighborhoods: [
      "Hilltop",
      "Hilltop Park area",
      "Panorama Promenade area",
      "Discovery Well Park area",
      "Signal Hill Park area",
      "Lower Signal Hill",
    ],
    topServices: [
      { href: "/services/rodent-control", anchor: "roof rat control in Signal Hill" },
      { href: "/services/exclusion-repairs", anchor: "sealing townhome rooflines and attic vents" },
      { href: "/services/wildlife-trapping", anchor: "skunk and raccoon removal from crawl spaces" },
      { href: "/services/ant-control", anchor: "Argentine ant treatment on hillside lots" },
    ],
    pricing: [
      { item: "Rodent control (one-time)", range: "$200 to $500", note: "Trapping plus follow-up visits" },
      { item: "Exclusion repairs", range: "$300 to $1,500+", note: "One-year warranty on sealing work" },
      { item: "Wildlife trapping", range: "$250 to $600", note: "Sealing quoted separately" },
      { item: "General pest control (one-time)", range: "$150 to $250" },
      { item: "General pest control (recurring)", range: "$80 to $150/mo" },
    ],
    extraFaqs: [
      {
        question: "How much does rodent control cost in Signal Hill?",
        answer:
          "Trapping and follow-up visits usually run $200 to $500. Sealing is quoted separately, typically $300 to $1,500 or more, and shared townhome roofs can take more work. The exact price comes after the free inspection, with photos of each entry point.",
      },
      {
        question: "Can you work with my Signal Hill HOA?",
        answer:
          "Yes. We can inspect the shared roofs and attics, photograph each entry point, and give a written estimate the board can review. Sealing the whole row at once works better than doing one unit at a time.",
      },
      {
        question: "Are you open 7 days a week in Signal Hill?",
        answer:
          "Yes. We're open every day, 8 AM to 8 PM. Call 714-323-8262 or book a free inspection online.",
      },
    ],
    nearby: ["long-beach", "lakewood", "seal-beach", "los-alamitos"],
    updated: "2026-12-08",
  },
];
