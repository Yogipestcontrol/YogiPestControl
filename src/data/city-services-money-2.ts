import type { CityServicePage } from "./local-seo-types";

// City x service "money pages", batch 2: rodent control and wildlife trapping in
// Newport Beach, Costa Mesa, Huntington Beach, Orange and Lakewood.
// Prices must stay inside the ranges on /pest-control-cost, services.ts and service-content.ts.
// Same ranges apply in LA County. Exact price always comes after the free inspection.
// Wildlife copy: never say "relocate". California does not allow trapped raccoons,
// skunks or opossums to be moved off the property.
export const CITY_SERVICE_PAGES_MONEY_2: CityServicePage[] = [
  // ─────────────────────────────────────────────────────────────
  // 1. Newport Beach x Rodent Control
  // ─────────────────────────────────────────────────────────────
  {
    citySlug: "newport-beach",
    serviceSlug: "rodent-control",
    metaTitle: "Rat Removal and Rodent Control in Newport Beach, CA",
    metaDescription:
      "Roof rats in a Newport Beach attic? Free inspection with photos of each entry point, trapping, sealing and a 1-year exclusion warranty. 714-323-8262.",
    h1: "Rat Removal and Rodent Control in Newport Beach, CA",
    heroSubtext:
      "Roof rat trapping and roofline sealing for homes on the Peninsula and the islands, in Corona del Mar and Newport Heights, and up through Newport Coast.",
    summary:
      "Yogi's Pest Control removes rats from attics, garages and crawl spaces in Newport Beach. Owner-operator Yobani Arreola inspects the roofline, attic and exterior for free, photographs each entry point, then quotes trapping, sealing and any cleanup separately. Trapping with follow-up visits usually runs $200 to $500, and sealing work comes with a one-year warranty.",
    sections: [
      {
        heading: "Why Roof Rats Get Into Newport Beach Attics",
        body: [
          "Nearly every rat call from Newport Beach is a roof rat. Roof rats climb, nest high and travel along fences, wires and branches, and Newport gives them a lot to climb. Mexican fan palms and queen palms line streets on the Balboa Peninsula, Lido Isle and Balboa Island, and an untrimmed palm with a skirt of dead fronds is a ready-made nest. On the islands, homes sit a few feet apart, so a rat can go from one roof to the next without touching the ground.",
          "Away from the water the pattern changes. In Corona del Mar and Newport Heights it is ivy on walls, citrus and avocado trees, and older detached garages. In Newport Coast, Big Canyon and the homes along Buck Gully, the open slopes and heavy landscaping sit right against the houses. Harbor-front restaurants, docks and boat storage add food and cover close to homes.",
          "Norway rats, the heavier ground-level rat, show up less often. When they do, it is usually around commercial buildings, storm drains and seawalls near the harbor rather than in attics.",
        ],
        link: { href: "/areas-we-serve/newport-beach", label: "Pest control in Newport Beach" },
      },
      {
        heading: "Tile Roofs, Island Lots and Other Newport Entry Points",
        body: [
          "A lot of Newport homes have concrete or clay tile roofs. The open ends of the tiles at the eave line need a closure strip, often called a bird stop. When that strip is missing or has broken off, rats walk straight under the tiles and find a gap into the attic. Older comp-shingle homes in Newport Heights, Eastbluff and Dover Shores have the more familiar weak spots: eave gaps, torn vent screens and holes where pipes and wires go through the wall.",
          "The first sign is usually noise in the ceiling after dark, a run of droppings in the garage, or fruit chewed on the tree. Rat droppings are roughly half an inch long, about the size of an olive pit. A sharp ammonia smell in a closed garage or attic is another clue. These are the openings we find most often on Newport homes:",
        ],
        bullets: [
          "Open tile ends at the eaves where the bird stop is missing or broken",
          "Torn or rusted attic, gable and foundation vent screens",
          "Gaps around plumbing, AC lines, solar conduit and cable lines",
          "Garage door corners and worn weather stripping",
          "Palm fronds, branches or bougainvillea touching the roof",
          "Deck framing and dock utility lines on waterfront homes",
        ],
        link: { href: "/pests/roof-rats", label: "Roof rat identification guide" },
      },
      {
        heading: "How a Newport Beach Rat Job Works",
        body: [
          "The inspection is free. Yobani goes over the roofline, attic, garage and any crawl space, figures out which rodent it is, and photographs each entry point so you can see exactly what he is quoting. The written estimate lists trapping, sealing and cleanup as separate items.",
          "Then the active entry points get sealed with materials rats can't chew through: galvanized hardware cloth over vents, steel mesh packed into voids, and sheet metal where the roof meets a wall. Snap traps go in the attic, garage or crawl space where kids and pets can't reach them. We come back on a schedule, usually a few times over one to three weeks, to check and reset traps and remove what we catch. When traps stay empty and there is no fresh activity, the job is done.",
          "Plenty of Newport homes are second homes or rentals. Exterior work and many follow-up checks can be done while you are away, and we are happy to work with a property manager or neighbor for access. A recent Google review from Karla G. describes the same process: \"He was very thorough with his inspection and identified all the areas where rats could get into my attic. He sealed up all the holes to prevent them from getting back in, then set traps and successfully got rid of the rats that were already inside.\"",
        ],
        link: { href: "/services/rodent-control", label: "How our rodent control service works" },
      },
      {
        heading: "Rat Poison Rules in California and Who Else Can Help",
        body: [
          "California has tightened rat poison rules over the last few years. AB 1788 ended most use of second-generation anticoagulant baits, the strong single-feed poisons, and later laws restricted other anticoagulants too. We don't put loose poison in attics anyway. A poisoned rat often dies inside a wall or ceiling, and then you have an odor problem on top of a rat problem. Traps and sealing are the core of the work. Any exterior bait station is tamper-resistant and used only where the law and the setting allow it.",
          "The Orange County Mosquito and Vector Control District has run a roof rat program since 1975 and lists palms, ivy and bougainvillea as the plants roof rats nest in. Its site, ocvector.org, has free guidance for homeowners and neighborhood rat problems. Trapping and sealing inside your own home is private work, which is where we come in.",
        ],
        link: { href: "/services/exclusion-repairs", label: "Rodent exclusion and sealing" },
      },
      {
        heading: "Attic Cleanup and Keeping Rats Out",
        body: [
          "After the rats are gone, droppings, urine and nesting material stay in the insulation. Don't dry-sweep or vacuum droppings with a household vacuum, since that puts contaminated dust in the air. Depending on the damage, cleanup ranges from spot removal and sanitizing to removing and replacing the attic insulation. It is quoted separately after the rats are out, since cleaning before the holes are sealed usually means doing it twice.",
          "To keep them out, have palms trimmed so dead fronds don't hang against the trunk, keep branches and vines several feet off the roof, pick up fallen fruit, and store pet food and bird seed in sealed bins. Homes near the harbor or the canyon edges are worth a yearly roofline check, since tiles shift and screens rust in salt air.",
        ],
        link: { href: "/book?pest=rodent-control&city=newport-beach", label: "Book a free rodent inspection in Newport Beach" },
      },
    ],
    pricing: [
      { item: "Rodent inspection", range: "Free", note: "Roofline, attic, garage and crawl space, with photos of each entry point." },
      { item: "Trapping with follow-up visits", range: "$200 – $500", note: "Most Newport Beach homes fall in this range." },
      { item: "Exclusion repairs (sealing entry points)", range: "$300 – $1,500+", note: "Tile roofs and larger homes trend higher. One-year warranty on sealing work." },
      { item: "Attic cleanout and sanitizing", range: "$500 – $3,000+", note: "Spot cleanup up to full insulation replacement." },
      { item: "Ongoing rodent monitoring", range: "$100 – $200/mo", note: "For waterfront and canyon-edge homes with repeat pressure." },
    ],
    faqs: [
      {
        question: "Who removes rats from attics in Newport Beach?",
        answer:
          "Yogi's Pest Control does. Owner-operator Yobani Arreola handles every job himself: a free inspection with photos of each entry point, sealing, trapping with follow-up visits, and cleanup if the insulation needs it. Call 714-323-8262, seven days a week, 8 AM to 8 PM.",
      },
      {
        question: "How much does rat removal cost in Newport Beach?",
        answer:
          "Trapping with follow-up visits usually costs $200 to $500. Sealing entry points is quoted separately and typically runs $300 to $1,500 or more, with tile roofs and larger homes toward the top. Attic cleanup, if needed, runs $500 to $3,000 or more. The exact price comes after the free inspection.",
      },
      {
        question: "How do rats get into a house with a tile roof?",
        answer:
          "Usually through the open ends of the tiles at the eaves. Those ends should be closed with a bird stop strip. When it is missing or broken, rats walk under the tiles and find a gap into the attic. We check the full eave line during the inspection and seal those openings with metal.",
      },
      {
        question: "Is there a warranty on the sealing work?",
        answer:
          "Yes. Exclusion work, meaning the sealing of entry points, comes with a one-year warranty. Ask about the terms when you get your estimate.",
      },
      {
        question: "Can you handle a Balboa Island rental or second home while I'm away?",
        answer:
          "Yes for most exterior sealing and many follow-up trap checks, as long as we can reach the areas we need. For attic and garage work we can coordinate with a property manager, tenant or neighbor.",
      },
    ],
    updated: "2026-12-08",
  },

  // ─────────────────────────────────────────────────────────────
  // 2. Newport Beach x Wildlife Trapping
  // ─────────────────────────────────────────────────────────────
  {
    citySlug: "newport-beach",
    serviceSlug: "wildlife-trapping",
    metaTitle: "Raccoon and Wildlife Removal in Newport Beach, CA",
    metaDescription:
      "Raccoons, opossums or skunks at your Newport Beach home? Licensed trapping (CDFW TP-10962), entry points sealed, free inspection. Call 714-323-8262.",
    h1: "Raccoon and Wildlife Removal in Newport Beach, CA",
    heroSubtext:
      "Humane trapping and removal of raccoons, opossums, skunks and squirrels from attics, decks and crawl spaces, from the Back Bay to Newport Coast.",
    summary:
      "Yogi's Pest Control traps and removes raccoons, opossums, skunks and squirrels from Newport Beach homes, then seals the openings they used. Owner-operator Yobani Arreola holds a California Department of Fish and Wildlife trapping license (TP-10962), and the inspection is free, with photos of each entry point. Wildlife trapping usually runs $250 to $600, with sealing quoted separately.",
    sections: [
      {
        heading: "Why Wildlife Ends Up Under Newport Beach Homes",
        body: [
          "Newport Beach has more open land next to houses than people expect. Buck Gully runs through Corona del Mar, Newport Coast backs onto Crystal Cove State Park and its canyons, and the Upper Newport Bay reserve wraps around Eastbluff, Dover Shores and the Bluffs. Raccoons, opossums and skunks live in that habitat and come into yards at night.",
          "What brings them closer is food and water: koi ponds, pet food left on a patio, fallen fruit, and trash bins at harbor homes. Raccoons are strong enough to pull back roof tiles and tear open vent screens, and they use decks, crawl space openings and attics as dens. Opossums and skunks prefer to stay low, under decks, sheds and raised floors.",
        ],
        link: { href: "/areas-we-serve/newport-beach", label: "Pest control in Newport Beach" },
      },
      {
        heading: "Which Animal Is It?",
        body: [
          "The timing and the sound usually tell you. Here is what we hear from Newport homeowners and what it usually turns out to be:",
        ],
        bullets: [
          "Heavy thumping on the roof or in the attic at dusk and at night: usually a raccoon",
          "Light scratching and running in the ceiling at night: usually roof rats, which is a rodent job",
          "Scurrying in the attic early in the morning and during the day: usually a squirrel",
          "Strong musky smell under the house or deck: usually a skunk",
          "Koi missing from a pond, or pond plants pulled out: almost always raccoons",
          "Torn vent screens, displaced roof tiles or a dug-out gap under a deck",
        ],
        link: { href: "/pests/raccoons", label: "Raccoon guide" },
      },
      {
        heading: "How We Remove Wildlife in Newport Beach",
        body: [
          "The free inspection finds where the animal is getting in, whether there is more than one opening, and whether young are involved. Yobani photographs each entry point so the estimate shows what will be sealed and why. Trapping, sealing and any cleanup are priced as separate lines.",
          "Traps are set at the den or along the path the animal uses and checked daily. Once the animal is removed, the openings are closed with hardware cloth, steel mesh or sheet metal, depending on the spot. For decks and sheds that usually means a screen trenched into the soil so nothing can dig back under. A follow-up check confirms nothing is still using the space. If a den left droppings, nesting or odor behind, we can quote a cleanup or a dead animal removal.",
        ],
        link: { href: "/services/wildlife-trapping", label: "How our wildlife trapping service works" },
      },
      {
        heading: "California Wildlife Rules and Baby Season",
        body: [
          "In California, pest control companies need a separate trapping license from the Department of Fish and Wildlife to trap animals like raccoons, skunks and opossums for hire. Yobani holds that license, TP-10962, along with his Structural Pest Control Board operator license, OPR 14866.",
          "California also does not allow trapped raccoons, skunks or opossums to be relocated. Be wary of any company that promises to drive an animal out to the hills. Removal is humane and follows CDFW rules.",
          "Spring and early summer is baby season. A raccoon or skunk in the attic or under a deck may have young with her. Sealing the hole with babies inside leaves them trapped and the mother trying to tear her way back in, so we check for young before anything gets closed up and plan the timing around them.",
        ],
      },
      {
        heading: "Health Risks and Cleanup After Wildlife",
        body: [
          "Raccoons use latrine spots, often on a flat roof, in an attic or on a deck, and their droppings can carry raccoon roundworm. Don't clean a latrine by hand. Opossums carry fleas, and the Orange County Mosquito and Vector Control District links flea-borne typhus in Orange County to fleas moving between opossums, stray cats and pets. Its site, ocvector.org, has guidance on keeping opossums and fleas away from your home.",
          "Attic cleanup after wildlife can mean removing soiled insulation, sanitizing and replacing the insulation. We quote it after the animals are out and the openings are sealed.",
        ],
        link: { href: "/book?pest=wildlife-trapping&city=newport-beach", label: "Book a free wildlife inspection in Newport Beach" },
      },
    ],
    pricing: [
      { item: "Wildlife inspection", range: "Free", note: "Attic, roofline, decks and crawl space, with photos of each entry point." },
      { item: "Wildlife trapping and removal", range: "$250 – $600", note: "Depends on the animal, the number of animals and access." },
      { item: "Exclusion repairs (sealing entry points)", range: "$300 – $1,500+", note: "Deck screening, vents, roof openings. One-year warranty on sealing work." },
      { item: "Dead animal removal", range: "$150 – $400" },
      { item: "Attic cleanout and sanitizing", range: "$500 – $3,000+", note: "Spot cleanup up to full insulation replacement." },
    ],
    faqs: [
      {
        question: "Who removes raccoons from attics in Newport Beach?",
        answer:
          "Yogi's Pest Control. Owner-operator Yobani Arreola holds a California Department of Fish and Wildlife trapping license (TP-10962). He inspects for free, photographs each entry point, traps and removes the raccoon, then seals the opening. Call 714-323-8262, seven days a week, 8 AM to 8 PM.",
      },
      {
        question: "How much does raccoon removal cost in Newport Beach?",
        answer:
          "Wildlife trapping usually runs $250 to $600. Sealing the entry points is quoted separately, typically $300 to $1,500 or more depending on the roof or deck. Cleanup is extra if the attic needs it. The exact price comes after the free inspection.",
      },
      {
        question: "Can you take the raccoon somewhere else and let it go?",
        answer:
          "No. California does not allow trapped raccoons, skunks or opossums to be relocated. Removal is humane and follows Department of Fish and Wildlife rules.",
      },
      {
        question: "Something is eating the fish in my koi pond. What is it?",
        answer:
          "In Newport Beach it is almost always a raccoon. They fish at night and will come back as long as the pond is easy to reach. We can trap the raccoon, and a pond net or cover keeps the next one out.",
      },
      {
        question: "What if there are babies in the attic?",
        answer:
          "Don't seal the hole. Babies left inside die there, and the mother will tear at the roof to get back in. Call us. We check for young before closing anything and time the work around them.",
      },
    ],
    updated: "2026-12-08",
  },

  // ─────────────────────────────────────────────────────────────
  // 3. Costa Mesa x Rodent Control
  // ─────────────────────────────────────────────────────────────
  // replaces existing costa-mesa rodent-control
  {
    citySlug: "costa-mesa",
    serviceSlug: "rodent-control",
    metaTitle: "Rat Removal and Rodent Control in Costa Mesa, CA",
    metaDescription:
      "Roof rats in your Costa Mesa attic or garage? Free inspection with photos, sealing, trapping and follow-up. Usually $200 to $500. Call 714-323-8262.",
    h1: "Rat Removal and Rodent Control in Costa Mesa, CA",
    heroSubtext:
      "Roof rat trapping, attic and garage sealing, and scheduled follow-up visits for Costa Mesa homes, from the Westside to Mesa Verde and the Eastside.",
    summary:
      "Yogi's Pest Control removes rats and mice from attics, garages and crawl spaces in Costa Mesa. Owner-operator Yobani Arreola inspects the roofline, attic and exterior for free, photographs each entry point, then quotes trapping, sealing and any cleanup separately. Trapping with follow-up visits usually runs $200 to $500, and sealing work comes with a one-year warranty.",
    sections: [
      {
        heading: "Roof Rats Are Costa Mesa's Main Rodent",
        body: [
          "Most rodent calls from Costa Mesa are roof rats. They are slim, dark rats with a tail longer than the head and body, and they climb well. University of California pest management guidance notes that roof rats prefer to nest above ground, in trees, dense vines like ivy, and indoors in attics and wall voids. They travel a few hundred feet a night for food, so the rats in your attic may be feeding on fruit trees several houses away.",
          "Costa Mesa gives them everything they need: tall palms with skirts of dead fronds, ivy on block walls, citrus and avocado trees, and fence tops and power lines that connect it all to the roof.",
          "House mice and Norway rats show up too, mostly in older crawl spaces, garages and commercial buildings. Norway rats are heavier, burrow at ground level and are more common near storm drains and along the Santa Ana River side of the Westside. Knowing which one you have changes where we look for entry points and where traps go.",
        ],
        link: { href: "/areas-we-serve/costa-mesa", label: "Pest control in Costa Mesa" },
      },
      {
        heading: "How Rats Get Into Costa Mesa Homes",
        body: [
          "Costa Mesa housing runs from 1950s single-story homes on the Westside and Eastside to the larger tract homes of Mesa Verde and College Park, plus a lot of townhomes, remodels and new ADUs. Older homes often have raised foundations with crawl space vents, gaps at the eaves and roof vents with torn screens. Additions and ADUs sometimes leave small gaps where new framing meets old. Attached garages are a common way in, since rats move from the garage to the attic through gaps around pipes and wiring.",
          "Scratching in the ceiling at night, droppings in the garage, chewed boxes, or a pet staring at a wall are the usual first signs. These are the entry points we find most often on Costa Mesa homes:",
        ],
        bullets: [
          "Gaps at the eaves and where roof sections meet",
          "Torn or rusted attic, gable and foundation vent screens",
          "Openings around plumbing, AC lines and cable or solar wiring",
          "Garage door corners and worn weather stripping",
          "Tree branches and palm fronds touching or hanging over the roof",
          "Ivy-covered walls and fences that work as ladders",
        ],
        link: { href: "/pests/roof-rats", label: "Roof rat identification guide" },
      },
      {
        heading: "Our Costa Mesa Rodent Control Process",
        body: [
          "The inspection is free. Yobani checks the roofline, attic, garage and crawl space, looks for droppings, rub marks and chewed insulation, and photographs each hole the rats are using. You get a written estimate with trapping, sealing and cleanup listed separately.",
          "The active entry points get sealed with materials rats can't chew through: galvanized hardware cloth over vents, steel mesh packed into gaps, and sheet metal flashing where roof and wall meet. Foam alone is not a rodent barrier, so we don't rely on it. Snap traps go inside for the rats already in the house, placed along attic runways and garage walls where kids and pets can't reach them.",
          "Then we come back on a schedule, usually a few times over one to three weeks, to check and reset traps, remove what we catch, recheck the sealed openings and look for new gaps. In a Google review, Michael N. described a roof rat job where the rats moved between the attic and the garage: \"He would come back whenever any rats were caught to dispose of them, refresh the traps and move them if needed. He came several times to complete this routine. We killed 16 rats in all and the problem is gone!\"",
        ],
        link: { href: "/services/rodent-control", label: "How our rodent control service works" },
      },
      {
        heading: "Rat Poison Rules, OC Vector and Crawl Spaces",
        body: [
          "California law has pulled most strong rat poisons off the table. AB 1788 ended most use of second-generation anticoagulant baits, and later laws restricted others. We don't scatter poison in attics in any case, since rats that eat it often die inside walls and cause an odor problem. Any exterior bait station is tamper-resistant and used only where the law and the site allow it.",
          "The Orange County Mosquito and Vector Control District has run a roof rat program since 1975 and lists palms, ivy and bougainvillea as roof rat harborage. Its guidance at ocvector.org is worth reading, and it is the agency to contact about a neighborhood-wide rat problem. Trapping and sealing inside your home is private work.",
          "Costa Mesa's older crawl spaces stay damp from the coastal air, and rodents use them as a hidden route under the house. We include the crawl space in the inspection, check vent screens and foundation gaps, and point out chewed wiring or ducting so you can have it repaired by the right trade.",
        ],
        link: { href: "/services/exclusion-repairs", label: "Rodent exclusion and sealing" },
      },
      {
        heading: "Cleanup and Keeping Rats Out After Treatment",
        body: [
          "If the attic insulation is heavily soiled, we quote a cleanout after the rats are gone. That can be spot removal and sanitizing or a full insulation removal and replacement. Cleaning up before the entry points are sealed usually means doing it twice. Don't sweep or vacuum droppings with a household vacuum.",
          "Once the house is sealed, have palms trimmed to remove dead fronds, cut branches back several feet from the roof, pull ivy off walls and fences near the house, and pick up fallen fruit. Homes near Fairview Park, Talbert Regional Park or the Santa Ana River are worth a yearly check, since new gaps open as homes age.",
        ],
        link: { href: "/book?pest=rodent-control&city=costa-mesa", label: "Book a free rodent inspection in Costa Mesa" },
      },
    ],
    pricing: [
      { item: "Rodent inspection", range: "Free", note: "Roofline, attic, garage and crawl space, with photos of each entry point." },
      { item: "Trapping with follow-up visits", range: "$200 – $500", note: "Most Costa Mesa homes fall in this range." },
      { item: "Exclusion repairs (sealing entry points)", range: "$300 – $1,500+", note: "Depends on number and type of openings. One-year warranty on sealing work." },
      { item: "Attic cleanout and sanitizing", range: "$500 – $3,000+", note: "Spot cleanup up to full insulation replacement." },
      { item: "Ongoing rodent monitoring", range: "$100 – $200/mo", note: "For homes with repeat pressure." },
    ],
    faqs: [
      {
        question: "Who removes rats from attics in Costa Mesa?",
        answer:
          "Yogi's Pest Control. Owner-operator Yobani Arreola does the inspection, sealing, trapping and follow-up himself. The inspection is free and comes with photos of each entry point. Call 714-323-8262, seven days a week, 8 AM to 8 PM.",
      },
      {
        question: "I hear scratching in my attic at night in Costa Mesa. Is it rats?",
        answer:
          "Most likely roof rats, the most common attic rodent in Costa Mesa. Noise at night, droppings about the size of an olive pit and chewed insulation are typical signs. Squirrels are more active in the morning and daytime, and raccoons make heavier thumps. A free inspection confirms what it is and how it is getting in.",
      },
      {
        question: "How much does rodent control cost in Costa Mesa?",
        answer:
          "Most jobs cost $200 to $500 for trapping and follow-up visits. Sealing entry points typically runs $300 to $1,500 or more and attic cleanup $500 to $3,000 or more, each quoted separately. The exact price comes after the free inspection.",
      },
      {
        question: "Why do you seal entry points instead of just trapping?",
        answer:
          "If the holes stay open, new rats keep coming in and trapping never ends. Sealing the openings and trapping the rats left inside is what stops it. Follow-up visits confirm there is no new activity, and sealing work comes with a one-year warranty.",
      },
      {
        question: "Do my palm trees cause rat problems?",
        answer:
          "They can. Roof rats nest in the dead fronds that hang under the crown of an untrimmed palm. Trimming those fronds and keeping palms and branches away from the roof takes away both the nest and the route into the attic.",
      },
    ],
    updated: "2026-12-08",
  },

  // ─────────────────────────────────────────────────────────────
  // 4. Costa Mesa x Wildlife Trapping
  // ─────────────────────────────────────────────────────────────
  {
    citySlug: "costa-mesa",
    serviceSlug: "wildlife-trapping",
    metaTitle: "Raccoon, Skunk and Opossum Removal in Costa Mesa, CA",
    metaDescription:
      "Skunk under the house or raccoon in the attic in Costa Mesa? Licensed trapping (CDFW TP-10962), openings sealed, free inspection. Call 714-323-8262.",
    h1: "Raccoon, Skunk and Opossum Removal in Costa Mesa, CA",
    heroSubtext:
      "Trapping and removal of skunks, opossums and raccoons from crawl spaces, decks and attics, plus sealing so the next one can't move in.",
    summary:
      "Yogi's Pest Control traps and removes skunks, opossums, raccoons and squirrels from Costa Mesa homes, then seals the crawl space vents, deck gaps or roof openings they used. Owner-operator Yobani Arreola holds a California Department of Fish and Wildlife trapping license (TP-10962) and inspects for free, with photos of each entry point. Wildlife trapping usually runs $250 to $600, with sealing quoted separately.",
    sections: [
      {
        heading: "Why Skunks and Opossums Move Under Costa Mesa Homes",
        body: [
          "Costa Mesa's wildlife comes in from its green edges: the Santa Ana River channel on the west side, Fairview Park and Talbert Regional Park, the golf courses around Mesa Verde, and the bluffs above the Back Bay on the Eastside. Skunks, opossums and raccoons travel those corridors at night and spread into nearby neighborhoods.",
          "The housing makes it easy for them. Many 1950s homes on the Westside and Eastside sit on raised foundations with crawl space vents, and a vent screen that has rusted through is an open door. Skunks and opossums also den under decks, sheds, ADU platforms and concrete steps. Raccoons go higher, into attics through roof vents and damaged eaves.",
        ],
        link: { href: "/areas-we-serve/costa-mesa", label: "Pest control in Costa Mesa" },
      },
      {
        heading: "Signs of an Animal Under the House or in the Attic",
        body: [
          "The most common Costa Mesa wildlife call starts with a smell. A skunk under the floor leaves a strong musky odor that comes up through the vents, often worse at night or after the animal has been startled. Other signs:",
        ],
        bullets: [
          "A crawl space vent screen pushed in, torn or missing",
          "Fresh digging along the foundation, under a deck or under steps",
          "Dogs barking or fixated on one spot near the crawl space",
          "Heavy thumping in the attic at dusk or at night, which usually means a raccoon",
          "Running in the attic in the morning, which usually means a squirrel",
          "Fleas showing up indoors when pets haven't brought them in",
        ],
        link: { href: "/pests/opossums", label: "Opossum guide" },
      },
      {
        heading: "How We Remove Wildlife in Costa Mesa",
        body: [
          "The free inspection covers the crawl space, foundation, decks, attic and roofline. Yobani identifies the animal, finds every opening it could use, checks for young, and photographs each entry point so the estimate is clear. Trapping, sealing and any cleanup are listed separately.",
          "Traps are set at the den entrance or along the animal's path and checked daily. After removal, the openings are closed for good: new hardware cloth on crawl space vents, steel mesh in foundation gaps, and screen trenched into the soil around decks and sheds so nothing digs back under. A follow-up check confirms the space is empty. Sealing work comes with a one-year warranty.",
          "Smell and no visible animal is a common call too. In a Google review, Sandra C. wrote: \"Disgusting smell from a crawlspace skunk. Yobani responded same day and identified the cause and location for no cost. Thank you thank you.\"",
        ],
        link: { href: "/services/wildlife-trapping", label: "How our wildlife trapping service works" },
      },
      {
        heading: "California Trapping Rules and Baby Season",
        body: [
          "Trapping raccoons, skunks and opossums for hire in California requires a trapping license from the Department of Fish and Wildlife in addition to a pest control license. Yobani holds both: CDFW trapping license TP-10962 and Structural Pest Control Board operator license OPR 14866.",
          "State rules also say trapped raccoons, skunks and opossums can't be relocated. Removal is humane and follows CDFW rules, and any company promising to release an animal somewhere else is not following them.",
          "From spring into early summer, a skunk or opossum under the house may have young. Sealing the opening with babies inside is the worst outcome for everyone, so we check for young before closing anything and plan the timing around them.",
        ],
      },
      {
        heading: "Fleas, Odor and Cleanup",
        body: [
          "Opossums carry fleas, and the Orange County Mosquito and Vector Control District links flea-borne typhus in Orange County to fleas that move between opossums, stray cats and pets. If fleas show up inside after an animal has been under the house, we can treat for them too. OC Vector's guidance is at ocvector.org.",
          "Skunk odor in a crawl space usually fades once the animal is out and the space is sealed. If an animal has died under the floor, dead animal removal is a separate line, and heavily soiled crawl space or attic areas can be cleaned and sanitized.",
        ],
        link: { href: "/book?pest=wildlife-trapping&city=costa-mesa", label: "Book a free wildlife inspection in Costa Mesa" },
      },
    ],
    pricing: [
      { item: "Wildlife inspection", range: "Free", note: "Crawl space, decks, attic and roofline, with photos of each entry point." },
      { item: "Wildlife trapping and removal", range: "$250 – $600", note: "Depends on the animal, the number of animals and access." },
      { item: "Exclusion repairs (sealing entry points)", range: "$300 – $1,500+", note: "Vent screens, foundation gaps, deck screening. One-year warranty on sealing work." },
      { item: "Dead animal removal", range: "$150 – $400" },
      { item: "Attic cleanout and sanitizing", range: "$500 – $3,000+" },
    ],
    faqs: [
      {
        question: "Who gets a skunk out from under a house in Costa Mesa?",
        answer:
          "Yogi's Pest Control. Owner-operator Yobani Arreola holds a California Department of Fish and Wildlife trapping license (TP-10962). He finds where the skunk is getting in, traps and removes it, and seals the crawl space so another one can't move in. Call 714-323-8262, seven days a week, 8 AM to 8 PM.",
      },
      {
        question: "How much does skunk or opossum removal cost in Costa Mesa?",
        answer:
          "Wildlife trapping usually runs $250 to $600. Sealing the crawl space vents, foundation gaps or deck is quoted separately, typically $300 to $1,500 or more. The exact price comes after the free inspection.",
      },
      {
        question: "Can I trap the skunk myself and release it at Fairview Park?",
        answer:
          "No. California does not allow trapped skunks, raccoons or opossums to be relocated, and releasing one in a park is not allowed. Trapping for hire also requires a CDFW license. It is safer and legal to have a licensed trapper handle it.",
      },
      {
        question: "There's a skunk smell under my house but I've never seen a skunk. What now?",
        answer:
          "That is common. Skunks come and go at night. An inspection looks for the entry point, fresh digging and tracks to confirm whether an animal is living there, and the photos show you exactly where it is getting in.",
      },
      {
        question: "Do you check for babies before sealing?",
        answer:
          "Yes. In spring and early summer an animal under the house may have young. We check before closing anything so no animals are sealed inside.",
      },
    ],
    updated: "2026-12-08",
  },

  // ─────────────────────────────────────────────────────────────
  // 5. Huntington Beach x Rodent Control
  // ─────────────────────────────────────────────────────────────
  {
    citySlug: "huntington-beach",
    serviceSlug: "rodent-control",
    metaTitle: "Rat Removal and Rodent Control in Huntington Beach, CA",
    metaDescription:
      "Roof rats in a Huntington Beach attic or garage? Free inspection with photos, sealing, trapping and follow-up visits. From $200. Call 714-323-8262.",
    h1: "Rat Removal and Rodent Control in Huntington Beach, CA",
    heroSubtext:
      "Roof rat trapping and attic sealing for Huntington Beach homes, from Huntington Harbour and downtown to Seacliff, Edwards Hill and the Goldenwest tracts.",
    summary:
      "Yogi's Pest Control removes rats from attics, garages and crawl spaces in Huntington Beach. Owner-operator Yobani Arreola inspects the roofline, attic and exterior for free, photographs each entry point, then quotes trapping, sealing and any cleanup separately. Trapping with follow-up visits usually runs $200 to $500, and sealing work comes with a one-year warranty.",
    sections: [
      {
        heading: "Where Huntington Beach Rats Come From",
        body: [
          "Ask a Huntington Beach homeowner where the rats come from and the answer is often the palm next door. Mexican fan palms and queen palms with dead fronds left on make dry, sheltered nests for roof rats, and from there the rats run power lines and fence tops to the roof. The city's long grid of 1960s and 1970s tracts between Beach Boulevard and Goldenwest has a lot of mature palms, fruit trees and ivy-covered block walls.",
          "In Huntington Harbour, waterfront homes add docks, boat storage, dense tropical plantings and second-story decks that give rats a quiet way up. Downtown and in the older streets north of Main, detached garages and alley-side storage are usually the first stop. Norway rats, which burrow and stay at ground level, show up more around the Harbour bulkheads, storm drains and commercial strips than in attics.",
        ],
        link: { href: "/areas-we-serve/huntington-beach", label: "Pest control in Huntington Beach" },
      },
      {
        heading: "Signs and Entry Points on Huntington Beach Homes",
        body: [
          "Scratching or running in the ceiling after dark, droppings in the garage, chewed oranges or avocados on the tree, and pets fixated on a wall are the usual first signs. Rat droppings are roughly half an inch long. Mouse droppings are closer to a grain of rice.",
          "Most HB tract homes are slab-on-grade with comp-shingle or tile roofs, so the attic is where rats end up. These are the openings we find most often:",
        ],
        bullets: [
          "Gaps at the eaves and where a second-story addition meets the original roof",
          "Missing bird stops at the open ends of tile roofs",
          "Torn or salt-rusted attic and gable vent screens",
          "Gaps around plumbing, AC lines, solar conduit and cable lines",
          "Garage door corners and worn weather stripping",
          "Palm fronds and branches touching the roof",
        ],
        link: { href: "/pests/roof-rats", label: "Roof rat identification guide" },
      },
      {
        heading: "How a Huntington Beach Rat Job Works",
        body: [
          "The inspection is free. Yobani walks the roofline, attic and garage, identifies the rodent, and photographs each entry point so the estimate shows what will be sealed and why. Trapping, sealing and any cleanup are priced as separate lines.",
          "The openings rats are using get closed with galvanized hardware cloth, steel mesh and sheet metal, and snap traps go in the attic and garage out of reach of kids and pets. We come back on a schedule, usually a few times over one to three weeks, to check and reset traps, remove what we catch, and recheck the seals. When traps stay empty and there is no fresh activity, we pull the traps. Skipping the sealing step is the main reason HB homes see rats again the next winter.",
          "In a Google review, Michael D. wrote about a crawl space job: \"Took care of rodents in the crawl space. Set up a schedule for return service/inspection, was professional and punctual.\" Older homes near downtown and in Sunset Beach that have raised floors get the same treatment underneath.",
        ],
        link: { href: "/services/rodent-control", label: "How our rodent control service works" },
      },
      {
        heading: "California Poison Rules and OC Vector",
        body: [
          "California's AB 1788 ended most use of second-generation anticoagulant rat poisons, and later laws restricted others. We don't put loose poison in attics anyway, since a poisoned rat often dies in a wall and leaves an odor. Traps and sealing do the work. Any exterior bait station is tamper-resistant and used only where the law and the property allow.",
          "The Orange County Mosquito and Vector Control District, which also monitors the Bolsa Chica and Huntington Beach wetlands for mosquitoes, has run a roof rat program since 1975. Its guidance at ocvector.org lists palms, ivy and bougainvillea as roof rat harborage, and it is the place to start about a neighborhood-wide problem. Trapping and sealing inside your home is private work.",
        ],
        link: { href: "/services/exclusion-repairs", label: "Rodent exclusion and sealing" },
      },
      {
        heading: "Cleanup and Keeping Rats Out",
        body: [
          "Once the rats are gone, soiled insulation, droppings and nesting stay behind and can draw new rats to the same spot. Cleanup ranges from spot removal and sanitizing to full insulation removal and replacement, quoted after sealing. Don't sweep or vacuum droppings with a household vacuum.",
          "Have palm skirts trimmed, keep limbs and vines several feet off the roof, pick up fallen fruit, and keep dog food and birdseed in sealed bins in the garage. Salt air rusts vent screens faster near the beach, so a yearly roofline check is worth it.",
        ],
        link: { href: "/book?pest=rodent-control&city=huntington-beach", label: "Book a free rodent inspection in Huntington Beach" },
      },
    ],
    pricing: [
      { item: "Rodent inspection", range: "Free", note: "Roofline, attic, garage and crawl space, with photos of each entry point." },
      { item: "Trapping with follow-up visits", range: "$200 – $500", note: "Usually several visits." },
      { item: "Exclusion repairs (sealing entry points)", range: "$300 – $1,500+", note: "One-year warranty on sealing work." },
      { item: "Attic cleanout and sanitizing", range: "$500 – $3,000+", note: "Spot cleanup up to full insulation replacement." },
      { item: "Ongoing rodent monitoring", range: "$100 – $200/mo", note: "For Harbour and palm-heavy streets with repeat pressure." },
    ],
    faqs: [
      {
        question: "Who removes rats from attics in Huntington Beach?",
        answer:
          "Yogi's Pest Control. Owner-operator Yobani Arreola does the inspection, sealing, trapping and follow-up visits himself. The inspection is free and includes photos of each entry point. Call 714-323-8262, seven days a week, 8 AM to 8 PM.",
      },
      {
        question: "How much does rat removal cost in Huntington Beach?",
        answer:
          "Trapping with follow-up visits usually costs $200 to $500. Sealing entry points is quoted separately, typically $300 to $1,500 or more, and attic cleanup runs $500 to $3,000 or more if it is needed. The exact price comes after the free inspection.",
      },
      {
        question: "Do palm trees really bring rats in Huntington Beach?",
        answer:
          "Yes. Untrimmed fan palms and queen palms are one of the most common roof rat nesting spots in HB. Trimming dead fronds helps, but rats already in the attic still need to be trapped and the entry points sealed.",
      },
      {
        question: "Can I just use rat poison?",
        answer:
          "California has restricted most strong rat poisons, and poison alone leaves the entry points open and often leaves a dead rat in a wall. Sealing the house and trapping the rats inside is what ends the problem.",
      },
      {
        question: "Is there a warranty?",
        answer:
          "Yes. Exclusion work, the sealing of entry points, comes with a one-year warranty. Ask about the terms with your estimate.",
      },
    ],
    updated: "2026-12-08",
  },

  // ─────────────────────────────────────────────────────────────
  // 6. Huntington Beach x Wildlife Trapping
  // ─────────────────────────────────────────────────────────────
  {
    citySlug: "huntington-beach",
    serviceSlug: "wildlife-trapping",
    metaTitle: "Raccoon and Wildlife Removal in Huntington Beach, CA",
    metaDescription:
      "Raccoons, skunks or opossums at your Huntington Beach home? Licensed trapping (CDFW TP-10962), openings sealed, free inspection. Call 714-323-8262.",
    h1: "Raccoon and Wildlife Removal in Huntington Beach, CA",
    heroSubtext:
      "Trapping and removal of raccoons, opossums, skunks and squirrels near Central Park, Bolsa Chica, the Harbour and downtown, with the openings sealed afterward.",
    summary:
      "Yogi's Pest Control traps and removes raccoons, opossums, skunks and squirrels from Huntington Beach homes, then seals the openings they used. Owner-operator Yobani Arreola holds a California Department of Fish and Wildlife trapping license (TP-10962) and inspects for free, with photos of each entry point. Wildlife trapping usually runs $250 to $600, with sealing quoted separately.",
    sections: [
      {
        heading: "Where Huntington Beach Wildlife Comes From",
        body: [
          "Huntington Beach has a lot of open space for a coastal city: Huntington Central Park, the Bolsa Chica Ecological Reserve, the wetlands along PCH near the Santa Ana River, and the Huntington Harbour channels. Raccoons, opossums and skunks live along those edges and work into the neighborhoods at night.",
          "Raccoons along the Harbour climb onto docks and second-story decks and get into attics through roof vents and loose fascia. Opossums and skunks prefer to stay low, under decks, sheds and the raised floors of older homes downtown and in Sunset Beach. Tree squirrels get into attics through gaps at the eaves and chew on vent screens.",
        ],
        link: { href: "/areas-we-serve/huntington-beach", label: "Pest control in Huntington Beach" },
      },
      {
        heading: "Which Animal Do You Have?",
        body: [
          "Timing and sound narrow it down fast. Here is what HB homeowners usually describe, and what it tends to be:",
        ],
        bullets: [
          "Heavy thumps on the roof or in the attic at dusk and overnight: raccoon",
          "Activity in the attic in the morning and through the day: squirrel",
          "Musky smell from under the house or a deck: skunk",
          "Animal seen under a deck or in the garage at night, often slow and unbothered: opossum",
          "Trash cans tipped over and contents spread around: raccoon",
          "Light, fast scratching overhead at night: roof rats, which is a rodent job",
        ],
        link: { href: "/pests/raccoons", label: "Raccoon guide" },
      },
      {
        heading: "How We Remove Wildlife in Huntington Beach",
        body: [
          "The free inspection covers the roofline, attic, decks, crawl space and any dock or boat storage areas. Yobani identifies the animal, finds every opening, checks for young, and photographs each entry point. Trapping, sealing and cleanup are listed separately on the estimate.",
          "Traps are set at the den or along the animal's path and checked daily. After removal, openings are closed with hardware cloth, steel mesh or sheet metal, and decks and sheds get screen trenched into the soil so nothing digs back under. A follow-up check confirms the space is empty. Sealing work comes with a one-year warranty.",
        ],
        link: { href: "/services/wildlife-trapping", label: "How our wildlife trapping service works" },
      },
      {
        heading: "California Rules: Licensing, No Relocation, Baby Season",
        body: [
          "California requires pest control companies to hold a separate Department of Fish and Wildlife trapping license to trap raccoons, skunks and opossums for hire. Yobani holds CDFW trapping license TP-10962 and Structural Pest Control Board operator license OPR 14866.",
          "State rules don't allow trapped raccoons, skunks or opossums to be relocated, so an offer to drive one out to Bolsa Chica is not legal. Removal is humane and follows CDFW rules.",
          "In spring and early summer a raccoon in the attic or a skunk under the deck may have young. We check for babies before sealing anything and plan the timing so no animal is closed in.",
        ],
      },
      {
        heading: "Fleas, Latrines and Cleanup",
        body: [
          "Opossums carry fleas, and the Orange County Mosquito and Vector Control District links flea-borne typhus in Orange County to fleas that move between opossums, stray cats and pets. If fleas turn up indoors, we can treat inside and out. Raccoons leave latrine piles on flat roofs, decks and attic floors, and their droppings can carry raccoon roundworm, so don't clean those up by hand.",
          "Attic cleanup after wildlife, dead animal removal, and insulation replacement are quoted after the animals are out and the openings are sealed.",
        ],
        link: { href: "/book?pest=wildlife-trapping&city=huntington-beach", label: "Book a free wildlife inspection in Huntington Beach" },
      },
    ],
    pricing: [
      { item: "Wildlife inspection", range: "Free", note: "Roofline, attic, decks and crawl space, with photos of each entry point." },
      { item: "Wildlife trapping and removal", range: "$250 – $600", note: "Depends on the animal, the number of animals and access." },
      { item: "Exclusion repairs (sealing entry points)", range: "$300 – $1,500+", note: "One-year warranty on sealing work." },
      { item: "Dead animal removal", range: "$150 – $400" },
      { item: "Attic cleanout and sanitizing", range: "$500 – $3,000+" },
    ],
    faqs: [
      {
        question: "Who does raccoon removal near Huntington Beach on weekends?",
        answer:
          "Yogi's Pest Control is open seven days a week, 8 AM to 8 PM. Owner-operator Yobani Arreola holds a California Department of Fish and Wildlife trapping license (TP-10962), inspects for free, traps and removes the animal, and seals the opening. Call 714-323-8262.",
      },
      {
        question: "How much does wildlife removal cost in Huntington Beach?",
        answer:
          "Wildlife trapping usually runs $250 to $600. Sealing entry points is quoted separately, typically $300 to $1,500 or more. Cleanup or dead animal removal is extra if needed. The exact price comes after the free inspection.",
      },
      {
        question: "Can a trapped raccoon be released at Central Park or Bolsa Chica?",
        answer:
          "No. California does not allow trapped raccoons, skunks or opossums to be relocated. Removal is humane and follows Department of Fish and Wildlife rules.",
      },
      {
        question: "Is an opossum under my deck dangerous?",
        answer:
          "Opossums rarely attack, but they carry fleas, and Orange County links flea-borne typhus to fleas on opossums and stray cats. They also make a mess under decks. Trapping the opossum and screening the deck keeps it from coming back.",
      },
      {
        question: "What happens if there are babies?",
        answer:
          "We check for young before sealing anything. Sealing babies inside is cruel and leaves the mother trying to tear her way back in, so the timing is planned around them.",
      },
    ],
    updated: "2026-12-08",
  },

  // ─────────────────────────────────────────────────────────────
  // 7. Orange x Rodent Control
  // ─────────────────────────────────────────────────────────────
  {
    citySlug: "orange",
    serviceSlug: "rodent-control",
    metaTitle: "Rat Removal and Rodent Control in Orange, CA",
    metaDescription:
      "Rats in an Old Towne attic or crawl space, or mice near the foothills? Free inspection with photos, sealing, trapping, follow-up. Call 714-323-8262.",
    h1: "Rat Removal and Rodent Control in Orange, CA",
    heroSubtext:
      "Roof rat and mouse control for Orange homes, from the bungalows and crawl spaces of Old Towne to El Modena, Santiago Hills and Orange Park Acres.",
    summary:
      "Yogi's Pest Control removes rats and mice from attics, garages and crawl spaces in the city of Orange. Owner-operator Yobani Arreola inspects the roofline, attic, crawl space and exterior for free, photographs each entry point, then quotes trapping, sealing and any cleanup separately. Trapping with follow-up visits usually runs $200 to $500, and sealing work comes with a one-year warranty.",
    sections: [
      {
        heading: "Two Kinds of Rodent Problems in Orange",
        body: [
          "Orange is really two cities for rodents. In Old Towne and the older neighborhoods around the Plaza and Chapman University, homes from the early 1900s through the 1940s sit on raised foundations with crawl spaces, original wood eaves and big pepper trees, citrus and ivy on the lot. Roof rats climb in from the trees and power lines, and rats and mice also get under the house through old vent screens.",
          "On the east side, in Orange Park Acres, Santiago Hills, Serrano Heights and the homes along Santiago Creek, the issue is open land next door. Horse properties have feed and barns, and the foothills and parks like Santiago Oaks and Irvine Regional Park border the neighborhoods. Here we see roof rats in tile roofs, Norway rats around barns and sheds, and the occasional deer mouse in a garage or shed near the brush.",
        ],
        link: { href: "/areas-we-serve/orange", label: "Pest control in Orange" },
      },
      {
        heading: "Signs and Entry Points on Orange Homes",
        body: [
          "Scratching in the ceiling or under the floor at night, droppings in the garage or crawl space, chewed fruit on the tree and chewed feed bags in a barn are the usual first signs. On historic homes, droppings along the top of a wall or a greasy rub mark on a beam are common clues.",
          "These are the openings we find most often in Orange:",
        ],
        bullets: [
          "Crawl space vents with torn, rusted or missing screens on older homes",
          "Gaps in original wood eaves and fascia",
          "Missing bird stops at the eave line of tile roofs on newer east-side homes",
          "Gaps around plumbing, gas lines and AC lines",
          "Garage and barn doors that don't seal at the bottom",
          "Pepper tree, citrus and palm branches touching the roof",
        ],
        link: { href: "/pests/roof-rats", label: "Roof rat identification guide" },
      },
      {
        heading: "How We Handle Rodents in Orange",
        body: [
          "The inspection is free. Yobani checks the roofline, attic, garage and crawl space, identifies the rodent, and photographs each entry point. You get a written estimate with trapping, sealing and cleanup as separate lines.",
          "Openings get sealed with galvanized hardware cloth, steel mesh and sheet metal. On historic homes in Old Towne the repairs are kept discreet: hardware cloth set behind decorative vents, and metal flashing that fits the look of the house. Snap traps go inside, out of reach of kids and pets. We come back on a schedule, usually a few times over one to three weeks, to check and reset traps, remove what we catch and recheck the seals.",
          "Karla G. described the same approach in a Google review: \"He was very thorough with his inspection and identified all the areas where rats could get into my attic. He sealed up all the holes to prevent them from getting back in, then set traps and successfully got rid of the rats that were already inside.\"",
        ],
        link: { href: "/services/rodent-control", label: "How our rodent control service works" },
      },
      {
        heading: "Poison Rules, Hantavirus and OC Vector",
        body: [
          "California's AB 1788 ended most use of second-generation anticoagulant rat poisons, and later laws restricted others, partly because poisoned rats were killing the hawks, owls and bobcats that live in places like the Orange foothills. We rely on traps and sealing. Any exterior bait station is tamper-resistant and used only where the law and the property allow.",
          "Deer mice live near brush and open land, which matters on the east side of Orange. The Orange County Mosquito and Vector Control District reports that about 10 to 12 percent of deer mice it tests carry hantavirus, most often from November through April. If you find mouse droppings in a closed shed or cabin, don't sweep or vacuum them. Air the space out and follow OC Vector's cleanup guidance at ocvector.org, or have it cleaned professionally.",
        ],
        link: { href: "/services/exclusion-repairs", label: "Rodent exclusion and sealing" },
      },
      {
        heading: "Cleanup and Keeping Rodents Out",
        body: [
          "Attic and crawl space cleanup ranges from spot removal and sanitizing to removing and replacing insulation, quoted after the rodents are out and the openings are sealed.",
          "After that: trim trees back several feet from the roof, pull ivy off walls, pick up fallen fruit, and keep animal feed and pet food in metal bins with tight lids. On horse properties, cleaning up spilled feed every day removes the biggest draw.",
        ],
        link: { href: "/book?pest=rodent-control&city=orange", label: "Book a free rodent inspection in Orange" },
      },
    ],
    pricing: [
      { item: "Rodent inspection", range: "Free", note: "Roofline, attic, garage and crawl space, with photos of each entry point." },
      { item: "Trapping with follow-up visits", range: "$200 – $500", note: "Most Orange homes fall in this range." },
      { item: "Exclusion repairs (sealing entry points)", range: "$300 – $1,500+", note: "Historic homes with many vents and large properties trend higher. One-year warranty on sealing work." },
      { item: "Attic cleanout and sanitizing", range: "$500 – $3,000+", note: "Spot cleanup up to full insulation replacement." },
      { item: "Ongoing rodent monitoring", range: "$100 – $200/mo", note: "Useful on horse properties and lots next to open space." },
    ],
    faqs: [
      {
        question: "Who removes rats from attics and crawl spaces in Orange, CA?",
        answer:
          "Yogi's Pest Control. Owner-operator Yobani Arreola does the free inspection, sealing, trapping and follow-up himself, with photos of each entry point. Call 714-323-8262, seven days a week, 8 AM to 8 PM.",
      },
      {
        question: "How much does rodent control cost in Orange?",
        answer:
          "Trapping with follow-up visits usually costs $200 to $500. Sealing entry points is quoted separately, typically $300 to $1,500 or more, and attic cleanup runs $500 to $3,000 or more if needed. The exact price comes after the free inspection.",
      },
      {
        question: "Can you seal an Old Towne home without changing how it looks?",
        answer:
          "Usually, yes. Hardware cloth can go behind decorative vents, and metal flashing can be fitted and painted to match. We show you photos of each spot and how it will be sealed before doing the work.",
      },
      {
        question: "Is it safe to clean mouse droppings in my shed?",
        answer:
          "Be careful. Deer mice near open land can carry hantavirus, and OC Vector reports about 10 to 12 percent of tested deer mice carry it. Don't sweep or vacuum droppings. Air the space out, wet the droppings with disinfectant, and wear gloves, or have the area cleaned professionally.",
      },
      {
        question: "Is there a warranty on the sealing?",
        answer:
          "Yes. Exclusion work comes with a one-year warranty. Ask about the terms with your estimate.",
      },
    ],
    updated: "2026-12-08",
  },

  // ─────────────────────────────────────────────────────────────
  // 8. Orange x Wildlife Trapping
  // ─────────────────────────────────────────────────────────────
  {
    citySlug: "orange",
    serviceSlug: "wildlife-trapping",
    metaTitle: "Raccoon and Wildlife Removal in Orange, CA",
    metaDescription:
      "Raccoons, skunks or opossums at your Orange, CA home? Licensed trapping (CDFW TP-10962), entry points sealed, free inspection. Call 714-323-8262.",
    h1: "Raccoon and Wildlife Removal in Orange, CA",
    heroSubtext:
      "Trapping and removal of raccoons, skunks, opossums and squirrels for homes near Santiago Creek, the foothills and Old Towne, with the openings sealed afterward.",
    summary:
      "Yogi's Pest Control traps and removes raccoons, skunks, opossums and squirrels from homes in the city of Orange, then seals the openings they used. Owner-operator Yobani Arreola holds a California Department of Fish and Wildlife trapping license (TP-10962) and inspects for free, with photos of each entry point. Wildlife trapping usually runs $250 to $600, with sealing quoted separately.",
    sections: [
      {
        heading: "Why Orange Sees More Wildlife Than Most OC Cities",
        body: [
          "Santiago Creek runs across Orange from the foothills down past Old Towne, and the east side of the city backs onto Santiago Oaks Regional Park, Irvine Regional Park and the hills around Serrano Heights and Santiago Hills. Raccoons, skunks and opossums use the creek and the parks as travel routes and come into yards at night.",
          "Large lots in Orange Park Acres add barns, feed, chicken coops and ponds. In Old Towne and El Modena, older homes with raised floors and crawl spaces give skunks and opossums a dry place to den, and raccoons get into attics through old wood eaves and chimney openings. Squirrels from the foothill neighborhoods chew into attics at the eaves and roof vents.",
        ],
        link: { href: "/areas-we-serve/orange", label: "Pest control in Orange" },
      },
      {
        heading: "Signs an Animal Is Living on Your Property",
        body: [
          "Here is what Orange homeowners usually notice first, and what it tends to mean:",
        ],
        bullets: [
          "Heavy walking or thumping in the attic at dusk and at night: raccoon",
          "Attic activity during the day, especially mornings: squirrel",
          "Musky odor from under the floor or a porch: skunk",
          "Fresh digging under a shed, deck or porch steps",
          "Chickens or eggs taken, or feed bins opened: raccoon or opossum",
          "Bent vent screens, pulled-back fascia or a damaged chimney cap",
        ],
        link: { href: "/pests/squirrels", label: "Squirrel guide" },
      },
      {
        heading: "How We Remove Wildlife in Orange",
        body: [
          "The free inspection covers the roofline, attic, crawl space, decks, sheds and outbuildings. Yobani identifies the animal, finds every opening, checks for young, and photographs each entry point. The estimate lists trapping, sealing and cleanup as separate lines.",
          "Traps are set at the den or along the animal's path and checked daily. After removal, the openings are sealed with hardware cloth, steel mesh or sheet metal. For porches, sheds and decks we trench screen into the soil so nothing can dig back under. On historic Old Towne homes, vent and chimney work is kept discreet. A follow-up check confirms the space is empty, and sealing work comes with a one-year warranty.",
        ],
        link: { href: "/services/wildlife-trapping", label: "How our wildlife trapping service works" },
      },
      {
        heading: "California Rules: Licensing, No Relocation, Baby Season",
        body: [
          "California requires anyone trapping raccoons, skunks or opossums for hire to hold a Department of Fish and Wildlife trapping license on top of a pest control license. Yobani holds CDFW trapping license TP-10962 and Structural Pest Control Board operator license OPR 14866.",
          "State rules also don't allow trapped raccoons, skunks or opossums to be relocated, even out to the regional parks. Removal is humane and follows CDFW rules.",
          "From spring into early summer a raccoon in the attic or a skunk under the porch may have young. We check for babies before sealing, and the timing is planned so no animal is closed inside.",
        ],
      },
      {
        heading: "Fleas, Latrines and Cleanup",
        body: [
          "Opossums carry fleas, and the Orange County Mosquito and Vector Control District links flea-borne typhus in Orange County to fleas moving between opossums, stray cats and pets. Raccoons leave latrine piles on roofs, decks and attic floors, and their droppings can carry raccoon roundworm. Don't clean either up by hand. OC Vector's guidance is at ocvector.org.",
          "Attic cleanup, dead animal removal and insulation replacement are quoted after the animals are out and the openings are sealed.",
        ],
        link: { href: "/book?pest=wildlife-trapping&city=orange", label: "Book a free wildlife inspection in Orange" },
      },
    ],
    pricing: [
      { item: "Wildlife inspection", range: "Free", note: "Attic, crawl space, decks and outbuildings, with photos of each entry point." },
      { item: "Wildlife trapping and removal", range: "$250 – $600", note: "Depends on the animal, the number of animals and access." },
      { item: "Exclusion repairs (sealing entry points)", range: "$300 – $1,500+", note: "Larger lots with outbuildings trend higher. One-year warranty on sealing work." },
      { item: "Dead animal removal", range: "$150 – $400" },
      { item: "Attic cleanout and sanitizing", range: "$500 – $3,000+" },
    ],
    faqs: [
      {
        question: "Who removes raccoons in Orange, CA?",
        answer:
          "Yogi's Pest Control. Owner-operator Yobani Arreola holds a California Department of Fish and Wildlife trapping license (TP-10962). He inspects for free with photos of each entry point, traps and removes the raccoon, and seals the openings. Call 714-323-8262, seven days a week, 8 AM to 8 PM.",
      },
      {
        question: "How much does wildlife removal cost in Orange?",
        answer:
          "Wildlife trapping usually runs $250 to $600. Sealing is quoted separately, typically $300 to $1,500 or more, with large lots and outbuildings toward the top. The exact price comes after the free inspection.",
      },
      {
        question: "Can you release the animal at Santiago Oaks?",
        answer:
          "No. California does not allow trapped raccoons, skunks or opossums to be relocated. Removal is humane and follows Department of Fish and Wildlife rules.",
      },
      {
        question: "Something is taking my chickens in Orange Park Acres. Can you help?",
        answer:
          "Often, yes. Raccoons and opossums are common culprits. We can trap the animal and point out how it is getting into the coop. Hardware cloth on the coop, not chicken wire, keeps raccoons out.",
      },
      {
        question: "Do you check for babies?",
        answer:
          "Yes. In spring and early summer we check for young before sealing anything, so no animals are closed in.",
      },
    ],
    updated: "2026-12-08",
  },

  // ─────────────────────────────────────────────────────────────
  // 9. Lakewood (LA County) x Rodent Control
  // ─────────────────────────────────────────────────────────────
  {
    citySlug: "lakewood",
    serviceSlug: "rodent-control",
    metaTitle: "Rat Removal and Rodent Control in Lakewood, CA",
    metaDescription:
      "Rats in a Lakewood attic, garage or crawl space? Free inspection with photos, sealing, trapping and follow-up visits. From $200. Call 714-323-8262.",
    h1: "Rat Removal and Rodent Control in Lakewood, CA",
    heroSubtext:
      "Roof rat and mouse control for Lakewood's 1950s tract homes, from Mayfair and Lakewood Gardens to the streets around Lakewood Center and the San Gabriel River.",
    summary:
      "Yogi's Pest Control removes rats and mice from attics, garages and crawl spaces in Lakewood. Owner-operator Yobani Arreola inspects the roofline, attic, crawl space and exterior for free, photographs each entry point, then quotes trapping, sealing and any cleanup separately. Trapping with follow-up visits usually runs $200 to $500, and sealing work comes with a one-year warranty.",
    sections: [
      {
        heading: "Why Lakewood Homes Get Rats",
        body: [
          "Most of Lakewood was built in a rush. Between 1950 and 1953 the Lakewood Park developers put up more than 17,000 houses on former farmland, alongside the earlier Mayfair and Lakewood Gardens tracts. Many of those homes sit on raised foundations with crawl spaces and wood floors, and after 70-plus years the original vent screens, eaves and garage doors have plenty of gaps.",
          "The yards have grown up too. Mature citrus, avocado and loquat trees, ivy on block walls and palms along the streets give roof rats food and nest sites, and power lines run right to the roof. Norway rats, which burrow and stay at ground level, show up under the house, in detached garages and near the San Gabriel River channel on the city's east side. House mice turn up in garages and kitchens.",
        ],
        link: { href: "/areas-we-serve/lakewood", label: "Pest control in Lakewood" },
      },
      {
        heading: "Signs and Entry Points on Lakewood Homes",
        body: [
          "Noise in the ceiling or under the floor at night, droppings in the garage or along the crawl space, chewed fruit on the tree, and pets staring at a wall are the usual first signs. Rat droppings are roughly half an inch long. Mouse droppings are closer to a grain of rice.",
          "These are the openings we find most often on Lakewood homes:",
        ],
        bullets: [
          "Foundation and crawl space vents with rusted, torn or missing screens",
          "Gaps at the eaves, fascia and where additions meet the original roof",
          "Torn attic and gable vent screens",
          "Gaps around plumbing, gas lines, AC lines and cable lines",
          "Garage door corners and worn weather stripping, especially on detached garages",
          "Tree branches and vines touching the roof",
        ],
        link: { href: "/pests/norway-rats", label: "Norway rat identification guide" },
      },
      {
        heading: "How a Lakewood Rat Job Works",
        body: [
          "The inspection is free. Yobani checks the roofline, attic, garage and crawl space, identifies the rodent, and photographs each entry point so you see exactly what he is quoting. The written estimate lists trapping, sealing and cleanup separately. Pricing in Lakewood is the same as in Orange County.",
          "Active openings get sealed with galvanized hardware cloth over vents, steel mesh in gaps and sheet metal where roof and wall meet. Snap traps go in the attic, crawl space or garage where kids and pets can't reach them. We come back on a schedule, usually a few times over one to three weeks, to check and reset traps, remove what we catch and recheck the seals.",
          "In a Google review, Michael D. wrote about a crawl space job: \"Took care of rodents in the crawl space. Set up a schedule for return service/inspection, was professional and punctual.\"",
        ],
        link: { href: "/services/rodent-control", label: "How our rodent control service works" },
      },
      {
        heading: "Poison Rules and Local Agencies in Lakewood",
        body: [
          "California's AB 1788 ended most use of second-generation anticoagulant rat poisons, and later laws restricted others. We don't put poison in attics or crawl spaces anyway, since a poisoned rat often dies under the floor and leaves a smell. Traps and sealing do the work. Any exterior bait station is tamper-resistant and used only where the law and the property allow.",
          "Lakewood is served by the Greater Los Angeles County Vector Control District, a public agency that mainly works on mosquitoes and disease monitoring. It doesn't trap rats inside private homes. If a neighboring property is feeding rats into the area, the City of Lakewood is the place to report it. Neighboring Long Beach has its own Vector Control Program in its Health Department.",
        ],
        link: { href: "/services/exclusion-repairs", label: "Rodent exclusion and sealing" },
      },
      {
        heading: "Cleanup and Keeping Rats Out",
        body: [
          "After the rats are gone, droppings and nesting stay behind in the insulation and crawl space. Cleanup ranges from spot removal and sanitizing to full insulation removal and replacement, quoted after the openings are sealed. Don't sweep or vacuum droppings with a household vacuum.",
          "Then keep branches several feet off the roof, pull ivy off walls and fences, pick up fallen fruit, and keep pet food and birdseed in sealed bins. We also serve nearby Long Beach, Bellflower, Cerritos, Hawaiian Gardens and Signal Hill.",
        ],
        link: { href: "/book?pest=rodent-control&city=lakewood", label: "Book a free rodent inspection in Lakewood" },
      },
    ],
    pricing: [
      { item: "Rodent inspection", range: "Free", note: "Roofline, attic, garage and crawl space, with photos of each entry point." },
      { item: "Trapping with follow-up visits", range: "$200 – $500", note: "Same ranges as in Orange County." },
      { item: "Exclusion repairs (sealing entry points)", range: "$300 – $1,500+", note: "Crawl space vents add up on raised-foundation homes. One-year warranty on sealing work." },
      { item: "Attic cleanout and sanitizing", range: "$500 – $3,000+", note: "Spot cleanup up to full insulation replacement." },
      { item: "Ongoing rodent monitoring", range: "$100 – $200/mo", note: "For homes with repeat pressure." },
    ],
    faqs: [
      {
        question: "Who removes rats from attics and crawl spaces in Lakewood, CA?",
        answer:
          "Yogi's Pest Control serves Lakewood and nearby southeast LA County cities. Owner-operator Yobani Arreola does the free inspection, sealing, trapping and follow-up himself, with photos of each entry point. Call 714-323-8262, seven days a week, 8 AM to 8 PM.",
      },
      {
        question: "How much does rat removal cost in Lakewood?",
        answer:
          "Trapping with follow-up visits usually costs $200 to $500. Sealing entry points is quoted separately, typically $300 to $1,500 or more, and attic cleanup runs $500 to $3,000 or more if needed. These are the same ranges we publish for Orange County. The exact price comes after the free inspection.",
      },
      {
        question: "Will Greater LA County Vector Control trap the rats in my house?",
        answer:
          "No. The district mainly handles mosquitoes and disease monitoring, and it doesn't trap rats inside private homes. Trapping and sealing a house is private work.",
      },
      {
        question: "Why do rats keep coming back to my 1950s Lakewood house?",
        answer:
          "Usually because the openings were never sealed. Old foundation vents, eaves and garage doors have gaps rats reuse. Trapping without sealing just makes room for the next group. Sealing work comes with a one-year warranty.",
      },
      {
        question: "Do you serve other cities near Lakewood?",
        answer:
          "Yes. We serve Long Beach, Bellflower, Cerritos, Hawaiian Gardens, Signal Hill and other selected southeast LA County cities, along with Orange County.",
      },
    ],
    updated: "2026-12-08",
  },

  // ─────────────────────────────────────────────────────────────
  // 10. Lakewood (LA County) x Wildlife Trapping
  // ─────────────────────────────────────────────────────────────
  {
    citySlug: "lakewood",
    serviceSlug: "wildlife-trapping",
    metaTitle: "Skunk, Opossum and Raccoon Removal in Lakewood, CA",
    metaDescription:
      "Skunk under the house or raccoon in the attic in Lakewood? Licensed trapping (CDFW TP-10962), openings sealed, free inspection. Call 714-323-8262.",
    h1: "Skunk, Opossum and Raccoon Removal in Lakewood, CA",
    heroSubtext:
      "Trapping and removal of skunks, opossums, raccoons and squirrels from crawl spaces, garages and attics in Lakewood, with the openings sealed afterward.",
    summary:
      "Yogi's Pest Control traps and removes skunks, opossums, raccoons and squirrels from Lakewood homes, then seals the crawl space vents, deck gaps or roof openings they used. Owner-operator Yobani Arreola holds a California Department of Fish and Wildlife trapping license (TP-10962) and inspects for free, with photos of each entry point. Wildlife trapping usually runs $250 to $600, with sealing quoted separately.",
    sections: [
      {
        heading: "Why Skunks and Opossums Like Lakewood Crawl Spaces",
        body: [
          "Lakewood's early-1950s tract homes were built fast, and many sit on raised foundations with a crawl space under the wood floors. Seventy years on, a lot of the foundation vent screens have rusted through or been pushed in. To a skunk or opossum, that crawl space is a dry, quiet den.",
          "The San Gabriel River channel on the east side of the city and the parks and school fields give wildlife routes through town. Raccoons climb into attics through roof vents and loose fascia, and squirrels chew in at the eaves. Mature fruit trees, pet food left outside and open trash bins keep them coming back.",
        ],
        link: { href: "/areas-we-serve/lakewood", label: "Pest control in Lakewood" },
      },
      {
        heading: "Signs of an Animal Under the House or in the Attic",
        body: [
          "In Lakewood the first sign is usually a smell or a pushed-in vent. Here is what to look for:",
        ],
        bullets: [
          "Musky skunk odor coming up through the floor vents, often at night",
          "A foundation vent screen bent, torn or missing",
          "Fresh digging along the foundation, under steps or under a shed",
          "Heavy thumps in the attic at dusk and at night: usually a raccoon",
          "Attic activity in the morning and daytime: usually a squirrel",
          "Fleas indoors that didn't come in on your pets",
        ],
        link: { href: "/pests/opossums", label: "Opossum guide" },
      },
      {
        heading: "How We Remove Wildlife in Lakewood",
        body: [
          "The free inspection covers the crawl space, foundation vents, attic, roofline, garage and any decks or sheds. Yobani identifies the animal, finds every opening, checks for young, and photographs each entry point. Trapping, sealing and cleanup are separate lines on the estimate. Prices are the same in LA County as in Orange County.",
          "Traps are set at the den or along the animal's path and checked daily. After removal, foundation vents get new hardware cloth, gaps are closed with steel mesh or sheet metal, and decks and sheds get screen trenched into the soil. A follow-up check confirms the space is empty, and sealing work comes with a one-year warranty.",
          "In a Google review, Sandra C. wrote: \"Disgusting smell from a crawlspace skunk. Yobani responded same day and identified the cause and location for no cost. Thank you thank you.\"",
        ],
        link: { href: "/services/wildlife-trapping", label: "How our wildlife trapping service works" },
      },
      {
        heading: "California Rules: Licensing, No Relocation, Baby Season",
        body: [
          "California requires a Department of Fish and Wildlife trapping license, on top of a pest control license, to trap raccoons, skunks and opossums for hire. Yobani holds CDFW trapping license TP-10962 and Structural Pest Control Board operator license OPR 14866.",
          "State rules don't allow trapped raccoons, skunks or opossums to be relocated, including release along the river. Removal is humane and follows CDFW rules.",
          "From spring into early summer, a skunk or opossum under the house may have young. We check for babies before sealing anything so no animal is closed in under the floor.",
        ],
      },
      {
        heading: "Fleas, Typhus and Local Agencies",
        body: [
          "Opossums carry fleas, and Los Angeles County Public Health tracks flea-borne typhus, which is spread by fleas on opossums, rats and stray cats. If fleas show up indoors after an animal has been under the house, we can treat inside and out.",
          "Lakewood is in the Greater Los Angeles County Vector Control District, a public agency focused mostly on mosquitoes and disease monitoring. It doesn't trap animals at private homes. We also serve nearby Long Beach, Bellflower, Cerritos, Hawaiian Gardens and Signal Hill.",
        ],
        link: { href: "/book?pest=wildlife-trapping&city=lakewood", label: "Book a free wildlife inspection in Lakewood" },
      },
    ],
    pricing: [
      { item: "Wildlife inspection", range: "Free", note: "Crawl space, attic, roofline and garage, with photos of each entry point." },
      { item: "Wildlife trapping and removal", range: "$250 – $600", note: "Same ranges as in Orange County." },
      { item: "Exclusion repairs (sealing entry points)", range: "$300 – $1,500+", note: "Foundation vents, deck screening, roof openings. One-year warranty on sealing work." },
      { item: "Dead animal removal", range: "$150 – $400" },
      { item: "Attic cleanout and sanitizing", range: "$500 – $3,000+" },
    ],
    faqs: [
      {
        question: "Who removes skunks from under houses in Lakewood, CA?",
        answer:
          "Yogi's Pest Control. Owner-operator Yobani Arreola holds a California Department of Fish and Wildlife trapping license (TP-10962). He finds where the skunk is getting in, traps and removes it, and seals the crawl space. Call 714-323-8262, seven days a week, 8 AM to 8 PM.",
      },
      {
        question: "How much does wildlife removal cost in Lakewood?",
        answer:
          "Wildlife trapping usually runs $250 to $600. Sealing foundation vents, deck gaps or roof openings is quoted separately, typically $300 to $1,500 or more. These are the same ranges we publish for Orange County. The exact price comes after the free inspection.",
      },
      {
        question: "Can a trapped skunk be released at the San Gabriel River?",
        answer:
          "No. California does not allow trapped skunks, raccoons or opossums to be relocated. Removal is humane and follows Department of Fish and Wildlife rules.",
      },
      {
        question: "Why does the skunk smell come and go?",
        answer:
          "Skunks leave to feed at night and come back to the den before morning, and the smell gets stronger when they are startled or when it is damp. An inspection finds the entry point and confirms whether one is living under the house.",
      },
      {
        question: "What if there are babies under the house?",
        answer:
          "Don't block the opening. We check for young first and time the sealing so no animals are trapped inside.",
      },
    ],
    updated: "2026-12-08",
  },
];
