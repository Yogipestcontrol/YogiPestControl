import type { CityServicePage } from "./local-seo-types";

// City × service "money pages" for southeast LA County, batch 4:
// Whittier, Downey, Diamond Bar, La Mirada, Hacienda Heights × rodent control and wildlife trapping.
// Prices stay inside the ranges on /pest-control-cost, services.ts and service-content.ts
// (same ranges in LA County as in Orange County). Reviews are quoted verbatim from reviews.ts
// and are never attributed to a specific city.
export const CITY_SERVICE_PAGES_MONEY_4: CityServicePage[] = [
  // ─────────────────────────────────────────────────────────────
  // 1. Whittier × Rodent Control
  // ─────────────────────────────────────────────────────────────
  {
    citySlug: "whittier",
    serviceSlug: "rodent-control",
    metaTitle: "Rat Removal and Rodent Control in Whittier, CA",
    metaDescription:
      "Rats in a Whittier attic or crawl space? Free inspection with photos of every entry point, then trapping and sealing. Trapping $200 to $500. 714-323-8262.",
    h1: "Rodent Control in Whittier, CA",
    heroSubtext:
      "Rat trapping, crawl space and attic sealing, and cleanup for Uptown Craftsman homes, East Whittier tracts and the hillside streets of Friendly Hills.",
    summary:
      "Yogi's Pest Control removes rats and mice from Whittier homes. Owner-operator Yobani Arreola inspects the attic, crawl space and roofline for free, photographs every entry point, then quotes trapping, sealing and any cleanup as separate line items. Trapping with follow-up visits typically runs $200 to $500, and the exact price comes after the free inspection.",
    sections: [
      {
        heading: "Why Whittier Homes Get Roof Rats",
        body: [
          "Most rodent calls from Whittier are roof rats. They are slim, dark climbers that nest up high in trees, hedges and ivy, then move into attics when the weather cools or a food source dries up. Whittier gives them a lot to work with: old avocado, citrus and walnut trees in the yards around Uptown, ivy on the slopes below Hellman Park and along the hillside streets of Friendly Hills, and palms that line older blocks and hold thick skirts of dead fronds.",
          "The Puente Hills rise right behind the north side of town, and the open space managed by the Puente Hills Habitat Preservation Authority runs from Hellman Park and Turnbull Canyon east toward Hacienda Heights. Homes that back onto that brush see more rodents in general, including deer mice, which can carry hantavirus. The Whittier Greenway Trail, the old rail line that now crosses the city as a landscaped path, is another planted corridor that rats use to move between yards.",
          "House mice and Norway rats show up too, mostly in garages, older detached sheds and commercial buildings along Whittier Boulevard. Norway rats burrow at ground level and come in low; roof rats come in high. Knowing which one you have decides where the traps go and which openings get sealed first.",
        ],
        link: { href: "/areas-we-serve/whittier", label: "Pest control in Whittier" },
      },
      {
        heading: "How Rats Get Into Whittier's Older Houses",
        body: [
          "Whittier has some of the oldest housing in southeast LA County. Around Uptown and Whittier College there are Craftsman bungalows, Victorians and Spanish Revival homes from the early 1900s, most on raised foundations with crawl spaces underneath. East Whittier and the neighborhoods near the Whittwood area are mostly postwar ranch homes with composition shingle roofs, attached garages and slab or short crawl space foundations. Friendly Hills and the hillside streets add newer homes, many with clay or concrete tile roofs.",
          "Each type fails in its own way. On older homes it is usually the crawl space vents and gaps where siding has pulled away from the foundation. On tile roofs, rats walk in under the open ends of the tiles at the eaves where the bird stops are missing or broken. On ranch homes it is the garage door corners and the gaps around pipes and wiring that lead from the garage into the attic. These are the openings Yobani finds most often in Whittier:",
        ],
        bullets: [
          "Torn or missing crawl space vent screens on raised foundations",
          "Open tile ends at the eaves with missing or broken bird stops",
          "Gaps where an addition or a newer roof meets the original structure",
          "Garage door corners, worn seals and gaps around water heater flues",
          "Plumbing, AC line and cable openings through stucco and wood siding",
          "Tree limbs, palm fronds and ivy touching the roof or the walls",
        ],
      },
      {
        heading: "Signs You Have Rats, Not Something Bigger",
        body: [
          "Rats are quiet in the day and busy at night. Scratching and quick running in the ceiling after dark, droppings about the size of a grain of rice to an olive pit in the garage or attic, chewed boxes, and a pet staring at one spot on the wall are the usual first signs. Heavier thumping at dusk is more often a raccoon, and movement in the early morning is often a squirrel. A musky smell under the floor of an older Uptown house can be rats in the crawl space, but it can also be a skunk or opossum, and the inspection sorts that out.",
          "Do not sweep or vacuum droppings. The safe way, from CDC guidance, is to air the space out, wet the droppings with disinfectant or a mix of 1 part bleach to 9 parts water, and wipe them up with paper towels while wearing gloves. If there is a lot of it, or it is in the attic insulation, that is the point to have it done professionally.",
        ],
        link: { href: "/pests/roof-rats", label: "How to identify roof rats" },
      },
      {
        heading: "What Yobani Does on a Whittier Rodent Job",
        body: [
          "Every job starts with a free inspection by Yobani himself: the roofline, the attic, the garage and the crawl space if the house has one. He photographs each entry point he finds, so the estimate shows you exactly which holes are being used and what each repair is. Trapping, sealing and cleanup are quoted as separate items, so you can see what each part costs.",
          "Traps go where the rats travel: attic runways, along garage walls and next to entry holes, out of reach of kids and pets. The openings are sealed with materials rats cannot chew through, mainly galvanized steel mesh, hardware cloth and sheet metal. On most jobs the main openings are closed early and the traps catch the rats left inside; the exact order depends on what the inspection finds, and the estimate spells it out. Follow-up visits check and reset traps, remove what was caught, and confirm the sealed openings are holding.",
          "One Google review describes the sequence plainly: \"He sealed up all the holes to prevent them from getting back in, then set traps and successfully got rid of the rats that were already inside.\" Sealing work comes with a one-year warranty.",
        ],
        link: { href: "/services/rodent-control", label: "How our rodent control service works" },
      },
      {
        heading: "Rat Poison Rules in California",
        body: [
          "A lot of online advice still says to throw bait in the attic. In California that is mostly off the table. AB 1788 (2020) bars second-generation anticoagulant rat poisons for nearly all uses around homes, AB 1322 (2023) restricted diphacinone, and AB 2552 (2024) extended limits on first-generation anticoagulants near wildlife habitat. Whittier homes that back onto the Puente Hills Preserve are exactly the kind of place those laws were written to protect, since hawks, owls and bobcats eat poisoned rodents.",
          "Poison in an attic also tends to leave a rat dead inside a wall, and the smell lasts for weeks. Yogi's rodent work is built on traps and sealing for that reason. Any outdoor bait stations used on a monitoring plan are tamper-resistant and placed according to current law and the product label.",
        ],
      },
      {
        heading: "Cleanup, Insulation and Who Else to Call",
        body: [
          "After the rats are gone, some attics need only a spot cleanup. Others have insulation packed with droppings and urine that should come out. Yogi's does sanitizing and insulation replacement and quotes it separately after the trapping and sealing, because cleaning before the holes are closed usually means doing it twice. If chewed wiring turns up during the inspection, you will see it in the photos so a licensed electrician can repair it.",
          "If rats are coming from a neighboring property, LA County Department of Public Health, Environmental Health takes rodent complaints. Whittier's mosquito control is handled by the Greater Los Angeles County Vector Control District (562-944-9656), which focuses on mosquitoes rather than rats. Yogi's also works in nearby La Mirada, Hacienda Heights, Santa Fe Springs, Pico Rivera and La Habra Heights.",
        ],
        link: { href: "/areas-we-serve/la-mirada", label: "Pest control in neighboring La Mirada" },
      },
      {
        heading: "Book a Free Rodent Inspection in Whittier",
        body: [
          "Yogi's Pest Control is based at 2626 W Ball Rd in Anaheim and works in Whittier 7 days a week, 8 AM to 8 PM. Yobani holds California Structural Pest Control Board operator license OPR 14866 and does every job himself. Call 714-323-8262 or request an inspection online, and tell us what you are hearing and where.",
        ],
        link: { href: "/book?pest=rodent-control&city=whittier", label: "Request a free rodent inspection in Whittier" },
      },
    ],
    pricing: [
      { item: "Rodent inspection with photos of each entry point", range: "Free", note: "Roofline, attic, garage and crawl space." },
      { item: "Trapping program with follow-up visits", range: "$200 – $500", note: "Depends on activity level and number of visits." },
      { item: "Exclusion (sealing entry points)", range: "$300 – $1,500+", note: "Older Uptown homes with crawl spaces and tile roofs tend to need more openings sealed. One-year warranty." },
      { item: "Attic cleanout and sanitation", range: "$500 – $3,000+", note: "Spot cleanup up to full insulation replacement." },
      { item: "Ongoing rodent monitoring", range: "$100 – $200/mo", note: "For homes next to the hills with repeat pressure." },
    ],
    faqs: [
      {
        question: "Who removes rats from attics in Whittier?",
        answer:
          "Yogi's Pest Control does. Owner-operator Yobani Arreola inspects the attic and exterior for free, photographs each entry point, then traps the rats and seals the openings with steel mesh, hardware cloth and sheet metal. Call 714-323-8262.",
      },
      {
        question: "How much does rat removal cost in Whittier?",
        answer:
          "Trapping with follow-up visits typically runs $200 to $500. Sealing entry points runs $300 to $1,500 or more depending on how many openings there are, and attic cleanup runs $500 to $3,000 or more. The exact price comes after the free inspection.",
      },
      {
        question: "Can you get rats out of the crawl space under my older Uptown house?",
        answer:
          "Yes. Crawl spaces under raised foundations are a common route in older Whittier homes. The inspection includes the crawl space, the vent screens and any gaps along the foundation, and those openings are sealed as part of the job.",
      },
      {
        question: "Do you use rat poison?",
        answer:
          "Not inside the house. California has banned second-generation rat poisons around homes, and poison in an attic often means a dead rat in a wall. The work is built on traps and sealing, with tamper-resistant outdoor stations only where a monitoring plan calls for them and the law allows.",
      },
      {
        question: "Is the sealing work guaranteed?",
        answer:
          "Yes. Exclusion work comes with a one-year warranty.",
      },
    ],
    updated: "2026-12-08",
  },

  // ─────────────────────────────────────────────────────────────
  // 2. Whittier × Wildlife Trapping
  // ─────────────────────────────────────────────────────────────
  {
    citySlug: "whittier",
    serviceSlug: "wildlife-trapping",
    metaTitle: "Raccoon, Skunk and Opossum Removal in Whittier, CA",
    metaDescription:
      "Raccoon in the attic or a skunk under your Whittier house? Licensed wildlife trapping (CDFW TP-10962) and sealing. Typically $250 to $600. 714-323-8262.",
    h1: "Wildlife Trapping and Removal in Whittier, CA",
    heroSubtext:
      "Raccoons, skunks, opossums and squirrels removed from attics, crawl spaces and decks near the Puente Hills, then the openings sealed so the next one can't move in.",
    summary:
      "Yogi's Pest Control traps and removes raccoons, skunks, opossums and squirrels from Whittier homes. Owner-operator Yobani Arreola holds a California Department of Fish and Wildlife trapping license (TP-10962), inspects for free with photos of every entry point, then quotes trapping, sealing and cleanup separately. Wildlife trapping typically runs $250 to $600, with the exact price set after the inspection.",
    sections: [
      {
        heading: "Why Whittier Sees So Much Wildlife",
        body: [
          "The north side of Whittier runs straight into the Puente Hills. The Puente Hills Habitat Preservation Authority manages close to 4,000 acres of protected open space there, including Hellman Park and Turnbull Canyon, and that land holds a lot of raccoons, skunks and opossums. At night they come down into the neighborhoods for water, fruit, pet food and trash, and the ones that find an opening under a house or into an attic stay.",
          "It is not only homes on the hillside. Raccoons and opossums follow the planted corridor of the Whittier Greenway Trail and the storm channels well into the flatter parts of town, and older Uptown homes with crawl spaces are some of the best den sites in the city.",
        ],
        link: { href: "/areas-we-serve/whittier", label: "Pest control in Whittier" },
      },
      {
        heading: "Which Animal Is It?",
        body: [
          "Sound and timing tell you a lot. Heavy thumps and dragging in the attic at dusk or late at night usually mean a raccoon. Quick scurrying in the early morning and late afternoon is more often a squirrel, especially near the oaks, walnuts and avocado trees in older Whittier yards. A skunk under the house announces itself with a smell that comes up through the floor at night. Opossums are quiet; the usual sign is a hissing animal behind the water heater, under the deck, or in the garage.",
          "Other signs: torn roof vents or lifted tiles at the eave, a pushed-in crawl space screen, a trench dug along the foundation, overturned trash cans, and droppings on the roof or the top of a block wall.",
        ],
        bullets: [
          "Raccoons: roof vents, chimneys, gaps at the eaves, attics above porches",
          "Skunks: crawl spaces, under porches, decks, sheds and concrete slabs",
          "Opossums: crawl spaces, garages, under decks and stacked lumber",
          "Squirrels: gable vents, gaps at roof lines, tile ends at the eave",
        ],
        link: { href: "/pests/raccoons", label: "Raccoon identification and signs" },
      },
      {
        heading: "How Wildlife Removal Works in Whittier",
        body: [
          "The free inspection finds the animal, the den and every opening it is using, and each opening is photographed for the estimate. Trapping is done with humane live traps placed where the animal travels, and traps are checked daily while they are set. Once the animals are out, the openings are sealed with steel mesh, hardware cloth or sheet metal, and the crawl space or attic is checked again before the job is closed. Exclusion work carries a one-year warranty.",
          "If the animal left a mess, Yogi's quotes sanitizing and insulation replacement separately. A skunk or opossum that has denned under a house for months usually leaves soiled soil and a smell that needs treatment, and a raccoon latrine in an attic should not be cleaned without protection, since raccoons can carry roundworm.",
        ],
        link: { href: "/services/wildlife-trapping", label: "How our wildlife trapping service works" },
      },
      {
        heading: "California Wildlife Rules That Matter Here",
        body: [
          "California does not allow trapped raccoons, skunks or opossums to be moved and released somewhere else, so any company that promises to \"relocate\" them to the hills is either breaking the rules or not telling you what happens. Trapping wildlife for hire also takes a separate trapping license from the California Department of Fish and Wildlife, on top of a pest control license. Yobani holds both: Structural Pest Control Board operator license OPR 14866 and CDFW trapping license TP-10962. You can ask any company for its CDFW license number.",
          "Spring and early summer are baby season. Raccoons and skunks often raise young under houses and in attics, and sealing the mother out while the young are still inside is cruel and leads to a dead-animal smell. Part of the inspection is checking for young, and the timing of trapping and sealing is set around them.",
        ],
      },
      {
        heading: "What It Costs and What Comes With It",
        body: [
          "Wildlife trapping in Whittier typically runs $250 to $600, depending on the species, how many animals there are, and how hard the den is to reach. Sealing the entry points is quoted separately at $300 to $1,500 or more, depending on how many openings there are and whether it is a crawl space, a roofline, or both. Cleanup after a den runs from a small spot treatment up to full attic insulation replacement.",
          "Yogi's serves the whole hillside edge of southeast LA County, including Hacienda Heights, La Habra Heights and Rowland Heights, plus the flatter cities to the south such as La Mirada and Santa Fe Springs.",
        ],
        link: { href: "/areas-we-serve/hacienda-heights", label: "Wildlife and pest control in Hacienda Heights" },
      },
      {
        heading: "Call About an Animal in Your Whittier Home",
        body: [
          "If an animal is inside the living space, close the door to that room, keep kids and pets away, and do not try to corner it. Then call 714-323-8262. Yogi's works 7 days a week, 8 AM to 8 PM, from its base on W Ball Rd in Anaheim.",
        ],
        link: { href: "/book?pest=wildlife-trapping&city=whittier", label: "Request a free wildlife inspection in Whittier" },
      },
    ],
    pricing: [
      { item: "Wildlife inspection with photos of each entry point", range: "Free", note: "Finds the den, the openings and any young." },
      { item: "Wildlife trapping and removal", range: "$250 – $600", note: "Raccoons, skunks, opossums, squirrels. Depends on species and access." },
      { item: "Exclusion (sealing entry points)", range: "$300 – $1,500+", note: "Crawl space screens, vents, eaves. One-year warranty." },
      { item: "Dead animal removal", range: "$150 – $400", note: "If an animal died under the house or in a wall." },
      { item: "Attic cleanout and sanitation", range: "$500 – $3,000+", note: "Spot cleanup up to full insulation replacement." },
    ],
    faqs: [
      {
        question: "Who removes raccoons from attics in Whittier?",
        answer:
          "Yogi's Pest Control. Yobani Arreola holds CDFW trapping license TP-10962 and pest control operator license OPR 14866. He inspects for free, traps and removes the raccoon, and seals the openings so another one can't move in. Call 714-323-8262.",
      },
      {
        question: "Can you relocate the skunk under my house to the Puente Hills?",
        answer:
          "No. California does not allow trapped skunks, raccoons or opossums to be relocated. Removal is done humanely and within CDFW rules, and the real fix is sealing the crawl space so the next skunk can't get in.",
      },
      {
        question: "How much does wildlife removal cost in Whittier?",
        answer:
          "Trapping typically runs $250 to $600. Sealing entry points runs $300 to $1,500 or more, and cleanup is quoted separately if needed. The exact price comes after the free inspection.",
      },
      {
        question: "What if there are babies?",
        answer:
          "That changes the timing, not the outcome. The inspection checks for young, and the trapping and sealing are scheduled so no animal is sealed inside. Spring and early summer are when this comes up most.",
      },
      {
        question: "Do I need a licensed trapper for a raccoon?",
        answer:
          "Yes, if you are paying someone to trap it. California requires a CDFW trapping license to trap wildlife for hire. Ask for the number. Yogi's is TP-10962.",
      },
    ],
    updated: "2026-12-08",
  },

  // ─────────────────────────────────────────────────────────────
  // 3. Downey × Rodent Control
  // ─────────────────────────────────────────────────────────────
  {
    citySlug: "downey",
    serviceSlug: "rodent-control",
    metaTitle: "Rat Removal and Rodent Control in Downey, CA",
    metaDescription:
      "Roof rats in a Downey attic or garage? Free inspection with photos of each entry point, then trapping, sealing and cleanup. Trapping $200 to $500.",
    h1: "Rodent Control in Downey, CA",
    heroSubtext:
      "Roof rat trapping and attic sealing for Downey's postwar ranch homes and the big-lot, big-tree streets of Northwest Downey.",
    summary:
      "Yogi's Pest Control removes rats from attics and garages in Downey. Owner-operator Yobani Arreola inspects the roofline, attic and garage for free, photographs each entry point, and then quotes trapping, sealing and any cleanup separately. Trapping with follow-up visits typically costs $200 to $500, and the exact price comes after the inspection.",
    sections: [
      {
        heading: "Downey Sits Between Two Rivers, and the Rats Know It",
        body: [
          "Downey is bordered by the Rio Hondo on the west and the San Gabriel River on the east. Both are concrete flood channels with bike paths and planted edges, and along with storm drains they give Norway rats long, protected routes through the city. Norway rats are the heavy, brown rats that burrow at ground level, and in Downey they show up most around commercial strips on Firestone Boulevard and Lakewood Boulevard, restaurant dumpsters, and homes near the channels.",
          "Inside houses, the more common rat is the roof rat. Downey is full of mature trees: avocado and citrus in backyards, big shade trees along the residential streets of Northwest Downey, and palms with heavy frond skirts. Roof rats nest in that canopy, use fences and utility lines as highways, and get into attics from above. House mice round it out, mostly in garages and kitchens.",
        ],
        link: { href: "/areas-we-serve/downey", label: "Pest control in Downey" },
      },
      {
        heading: "Downey Housing and Where Rats Get In",
        body: [
          "Most of Downey was built out in the 1940s and 1950s as single-story ranch homes, many with attached garages and composition shingle roofs that have been redone once or twice since. Northwest Downey has larger lots and older, more custom homes, some with raised foundations and crawl spaces. Newer infill houses and second units are going up on many lots, and the seams where new framing meets an old roof are a common weak spot.",
          "The garage is the usual way in on a Downey ranch home. Rats get under a worn door seal or through the gap at the corner, then follow plumbing and wiring up into the attic. These are the openings that show up most:",
        ],
        bullets: [
          "Garage door corners and worn bottom seals",
          "Gaps around the water heater flue and plumbing vents through the roof",
          "Torn gable and attic vent screens on older roofs",
          "Openings where AC lines, cable and solar conduit enter the house",
          "Seams where an addition, patio cover or ADU meets the original roof",
          "Tree limbs and palm fronds resting on the roof",
        ],
      },
      {
        heading: "Signs of Rats in a Downey Home",
        body: [
          "Scratching and running in the ceiling at night, droppings in the garage or along the attic hatch, chewed bags of pet food or bird seed, gnawed fruit still hanging on the avocado or citrus tree, and a dog barking at the ceiling are the classic signs. Grease marks along a garage wall show the route rats are using. One rat seen running along a fence or power line at dusk usually means there are more nearby.",
          "If you find droppings, do not sweep or vacuum them. Air out the area, wet them with disinfectant or a 1 to 9 bleach and water mix, and wipe them up wearing gloves. A heavy mess in attic insulation is a job for a professional cleanup.",
        ],
        link: { href: "/pests/roof-rats", label: "Roof rat identification guide" },
      },
      {
        heading: "How a Downey Rodent Job Is Done",
        body: [
          "Yobani does the inspection himself, covering the roofline, attic, garage and crawl space where there is one. Every entry point is photographed, so the estimate shows each opening and what it will take to close. Trapping, sealing and cleanup are separate line items.",
          "Traps go along the runways the rats are using in the attic and garage, out of reach of kids and pets. Openings are closed with galvanized steel mesh, hardware cloth and sheet metal, not foam or steel wool that rats can work through. Follow-up visits check and reset traps, remove catches, and confirm the sealed openings are holding. Sealing work carries a one-year warranty.",
          "Here is how one customer described an attic-and-garage roof rat job in a Google review: \"Yogi came in and did an evaluation and set up traps and glue boards. He would come back whenever any rats were caught to dispose of them, refresh the traps and move them if needed.\"",
        ],
        link: { href: "/services/rodent-control", label: "How our rodent control service works" },
      },
      {
        heading: "Why Poison Isn't the Answer in California",
        body: [
          "California has steadily restricted rat poison. AB 1788 (2020) bars second-generation anticoagulants for nearly all uses around homes, AB 1322 (2023) restricted diphacinone, and AB 2552 (2024) added limits on first-generation anticoagulants near wildlife habitat. Beyond the law, poison in an attic leaves rats dying inside walls, and the smell can last for weeks.",
          "That is why the work is trapping plus sealing. If a property has ongoing pressure, such as a home next to the river channel or a restaurant on Firestone, a monitoring plan uses tamper-resistant outdoor stations placed according to the label and current law.",
        ],
      },
      {
        heading: "Cleanup and Insulation After Rats",
        body: [
          "Once the rats are out and the holes are closed, Yogi's can sanitize the attic and remove and replace soiled insulation. This is quoted separately, after trapping and sealing, so you only pay for it if the attic needs it. Chewed wiring and ducts found during the inspection show up in the photos so the right trade can repair them.",
          "For rats coming from a neighboring property, LA County Department of Public Health, Environmental Health takes rodent complaints. Downey's mosquito control is handled by the Greater Los Angeles County Vector Control District (562-944-9656), which deals with mosquitoes, not rats. Yogi's also works in Bellflower, Norwalk, Paramount, Pico Rivera and Santa Fe Springs.",
        ],
        link: { href: "/areas-we-serve/bellflower", label: "Pest control in neighboring Bellflower" },
      },
      {
        heading: "Book a Free Rodent Inspection in Downey",
        body: [
          "Yogi's Pest Control is based at 2626 W Ball Rd in Anaheim and works in Downey 7 days a week, 8 AM to 8 PM. Yobani holds California Structural Pest Control Board operator license OPR 14866. Call 714-323-8262 or book online.",
        ],
        link: { href: "/book?pest=rodent-control&city=downey", label: "Request a free rodent inspection in Downey" },
      },
    ],
    pricing: [
      { item: "Rodent inspection with photos of each entry point", range: "Free", note: "Roofline, attic, garage and crawl space." },
      { item: "Trapping program with follow-up visits", range: "$200 – $500", note: "Most Downey ranch homes fall in this range." },
      { item: "Exclusion (sealing entry points)", range: "$300 – $1,500+", note: "Depends on the number and type of openings. One-year warranty." },
      { item: "Attic cleanout and sanitation", range: "$500 – $3,000+", note: "Spot cleanup up to full insulation replacement." },
      { item: "Ongoing rodent monitoring", range: "$100 – $200/mo", note: "Homes near the river channels and commercial sites." },
    ],
    faqs: [
      {
        question: "Who gets rid of rats in attics in Downey?",
        answer:
          "Yogi's Pest Control. Owner-operator Yobani Arreola inspects for free, photographs each entry point, traps the rats, and seals the openings with steel mesh, hardware cloth and sheet metal. Call 714-323-8262.",
      },
      {
        question: "How much does rodent control cost in Downey?",
        answer:
          "Trapping with follow-up visits typically runs $200 to $500. Sealing entry points runs $300 to $1,500 or more, and attic cleanup runs $500 to $3,000 or more. The exact price comes after the free inspection.",
      },
      {
        question: "Rats are eating the avocados on my tree. Are they in my attic too?",
        answer:
          "Often, yes. Roof rats feed in fruit trees and nest up high, and a tree that touches the roof gives them a direct route in. The inspection checks the roofline above the tree first.",
      },
      {
        question: "I live near the Rio Hondo. Will rats keep coming back?",
        answer:
          "Homes near the river channels see more pressure, which is why sealing matters more than trapping alone. Once the openings are closed, new rats can't get in, and sealing work carries a one-year warranty. Some homes add a monitoring plan.",
      },
      {
        question: "Do you handle restaurants and businesses in Downey?",
        answer:
          "Yes. Commercial rodent work along Firestone, Lakewood and Paramount Boulevards is quoted after a free inspection, usually as a monitoring plan with trapping and exclusion.",
      },
    ],
    updated: "2026-12-08",
  },

  // ─────────────────────────────────────────────────────────────
  // 4. Downey × Wildlife Trapping
  // ─────────────────────────────────────────────────────────────
  {
    citySlug: "downey",
    serviceSlug: "wildlife-trapping",
    metaTitle: "Opossum, Raccoon and Skunk Removal in Downey, CA",
    metaDescription:
      "Opossum under the house or a raccoon in the attic in Downey? CDFW-licensed trapping (TP-10962) and sealing. Typically $250 to $600. Free inspection.",
    h1: "Wildlife Trapping and Removal in Downey, CA",
    heroSubtext:
      "Opossums, raccoons, skunks and squirrels removed from Downey crawl spaces, garages and attics, then the openings sealed.",
    summary:
      "Yogi's Pest Control traps and removes opossums, raccoons, skunks and squirrels from Downey homes. Owner-operator Yobani Arreola holds a California Department of Fish and Wildlife trapping license (TP-10962), inspects for free with photos of each entry point, and quotes trapping, sealing and cleanup separately. Trapping typically costs $250 to $600; the exact price comes after the inspection.",
    sections: [
      {
        heading: "Where Downey's Wildlife Comes From",
        body: [
          "Downey has no hills, but it has two long green-edged corridors: the Rio Hondo on the west side and the San Gabriel River on the east. Raccoons, opossums and skunks travel those channels and the storm drains that feed them, and they spread out from there into backyards. Larger green spaces like Wilderness Park, Furman Park and the Rio Hondo Golf Club give them more cover in the middle of the city.",
          "In the neighborhoods, the draw is food and shelter: fruit trees, pet food left on the patio, koi ponds, compost, and trash cans without tight lids. Then they look for a dry place to den, and a Downey house offers several.",
        ],
        link: { href: "/areas-we-serve/downey", label: "Pest control in Downey" },
      },
      {
        heading: "Opossums and Skunks Under Downey Homes",
        body: [
          "Opossums are the most common wildlife call in flat, older suburbs like Downey. They move into crawl spaces through broken vent screens, under backyard sheds, under raised patios and into garages left open at night. Skunks use the same spots and dig under slabs and porch steps. A skunk denning under a house is usually noticed by the smell, which drifts up through the floor in the evening.",
          "Opossums matter for another reason. Public health agencies in Southern California have tied flea-borne typhus to fleas carried by opossums, rats and stray cats, so an opossum living under the house is a flea source as well as a nuisance. Raccoons tend to go higher: attics above garages and porches, through roof vents or a gap at the eave. Fox squirrels live in the big street trees and get into gable vents and gaps at the roofline.",
        ],
        bullets: [
          "Pushed-in or torn crawl space vent screens",
          "Fresh digging along the foundation, porch steps or shed",
          "Strong skunk smell at night inside the house",
          "Heavy thumping in the attic at night (raccoon)",
          "Morning scurrying near a gable vent (squirrel)",
          "Trash cans tipped over and pet food gone overnight",
        ],
        link: { href: "/pests/opossums", label: "About opossums" },
      },
      {
        heading: "How Wildlife Removal Works",
        body: [
          "Yobani inspects first, for free. He finds the den, the entry points and any signs of young, and photographs each opening for the estimate. Humane live traps go on the paths the animal uses, and they are checked every day while they are set. When the animals are out, the openings are sealed with hardware cloth, steel mesh or sheet metal, including along the bottom of crawl space screens where skunks and opossums push through. Exclusion work carries a one-year warranty.",
          "A den that has been in use for a while leaves droppings, fleas and odor behind. Yogi's can sanitize under the house or in the attic and replace soiled insulation, quoted separately. If an animal died in a wall or under the floor, dead animal removal is its own line item.",
          "One Google review from a crawl space skunk call reads: \"Disgusting smell from a crawlspace skunk. Yobani responded same day and identified the cause and location for no cost.\"",
        ],
        link: { href: "/services/wildlife-trapping", label: "How our wildlife trapping service works" },
      },
      {
        heading: "The Legal Side: Licenses, No Relocation, Baby Season",
        body: [
          "In California, trapping wildlife for hire requires a trapping license from the California Department of Fish and Wildlife, separate from a pest control license. Yobani holds CDFW trapping license TP-10962 and Structural Pest Control Board operator license OPR 14866. State rules also do not allow trapped raccoons, skunks or opossums to be relocated, so be wary of anyone who offers to drive them to the river or the hills.",
          "From spring into early summer, raccoons, skunks and opossums are raising young. The inspection checks for them, and trapping and sealing are timed so no young are left sealed inside a crawl space or attic.",
        ],
      },
      {
        heading: "Cost of Wildlife Removal in Downey",
        body: [
          "Wildlife trapping typically runs $250 to $600, depending on the species, the number of animals and how hard the den is to reach. Sealing is quoted separately, usually $300 to $1,500 or more depending on how many openings the house has. Dead animal removal runs $150 to $400, and attic or crawl space cleanup is priced after the inspection.",
          "Yogi's also handles wildlife in Bellflower, Norwalk, Paramount and Pico Rivera, plus the neighboring cities along the San Gabriel River.",
        ],
        link: { href: "/areas-we-serve/norwalk", label: "Pest and wildlife control in Norwalk" },
      },
      {
        heading: "Animal in Your Downey Home Right Now?",
        body: [
          "Keep kids and pets away from it, close interior doors, and do not try to grab or corner it. Leave the garage door open if the animal is in the garage and can leave on its own. Then call 714-323-8262. Yogi's works 7 days a week, 8 AM to 8 PM.",
        ],
        link: { href: "/book?pest=wildlife-trapping&city=downey", label: "Request a free wildlife inspection in Downey" },
      },
    ],
    pricing: [
      { item: "Wildlife inspection with photos of each entry point", range: "Free", note: "Den, openings and any young." },
      { item: "Wildlife trapping and removal", range: "$250 – $600", note: "Opossums, raccoons, skunks, squirrels." },
      { item: "Exclusion (sealing entry points)", range: "$300 – $1,500+", note: "Crawl space screens, vents, eaves. One-year warranty." },
      { item: "Dead animal removal", range: "$150 – $400", note: "Under floors, in walls or attics." },
      { item: "Attic or crawl space cleanup", range: "$500 – $3,000+", note: "Sanitizing up to full insulation replacement." },
    ],
    faqs: [
      {
        question: "Who removes opossums from under houses in Downey?",
        answer:
          "Yogi's Pest Control. Yobani Arreola is licensed by CDFW to trap wildlife for hire (TP-10962). He inspects for free, removes the opossum humanely, and seals the crawl space so another one can't move in. Call 714-323-8262.",
      },
      {
        question: "How much does it cost to get a skunk out from under my house in Downey?",
        answer:
          "Trapping typically runs $250 to $600. Sealing the crawl space or foundation is quoted separately, usually $300 to $1,500 or more. The exact price comes after the free inspection.",
      },
      {
        question: "Can the opossum just be taken to the river and let go?",
        answer:
          "No. California does not allow trapped opossums, raccoons or skunks to be relocated. Removal is humane and follows CDFW rules, and sealing the entry points is what keeps the problem from coming back.",
      },
      {
        question: "Are opossums dangerous?",
        answer:
          "They rarely attack people, but they carry fleas, and in Southern California flea-borne typhus has been tied to fleas on opossums, rats and stray cats. Keep pets away from them and have the den removed.",
      },
      {
        question: "Is the sealing guaranteed?",
        answer:
          "Yes. Exclusion work comes with a one-year warranty.",
      },
    ],
    updated: "2026-12-08",
  },

  // ─────────────────────────────────────────────────────────────
  // 5. Diamond Bar × Rodent Control
  // ─────────────────────────────────────────────────────────────
  {
    citySlug: "diamond-bar",
    serviceSlug: "rodent-control",
    metaTitle: "Rat Removal and Rodent Control in Diamond Bar, CA",
    metaDescription:
      "Rats in a Diamond Bar attic or under the roof tiles? Free inspection with photos of each entry point, then trapping and sealing. Trapping $200 to $500.",
    h1: "Rodent Control in Diamond Bar, CA",
    heroSubtext:
      "Rat and mouse removal for hillside homes with tile roofs, slopes and canyon views, from the streets off Grand Avenue to The Country Estates.",
    summary:
      "Yogi's Pest Control removes rats and mice from Diamond Bar homes. Owner-operator Yobani Arreola inspects the tile roof, attic and garage for free, photographs each entry point, and quotes trapping, sealing and any attic cleanup as separate items. Trapping with follow-up visits typically costs $200 to $500, with the exact price after the inspection.",
    sections: [
      {
        heading: "Hillsides, Canyons and Roof Rats",
        body: [
          "Diamond Bar was built mostly from the 1960s on, as hillside tracts stepped up the slopes between the 57 and 60 freeways. Many streets back onto open canyon land, including Tonner Canyon to the south and the open space around Sycamore Canyon Park, and nearly every neighborhood has planted slopes of ivy, ice plant, pines and shrubs between the houses. That is ideal roof rat country. Roof rats nest in dense vegetation and climb, so a slope of ivy behind the house with a pine or palm leaning over the roof is a direct route to the attic.",
          "Homes that back onto natural brush also see deer mice. They are small, brown on top and white underneath, and they can carry hantavirus, so droppings in a garage or attic near the canyon edge should be cleaned up carefully. House mice and Norway rats turn up too, the latter more around shopping centers and restaurants along Diamond Bar Boulevard and Grand Avenue.",
        ],
        link: { href: "/areas-we-serve/diamond-bar", label: "Pest control in Diamond Bar" },
      },
      {
        heading: "Tile Roofs: The Diamond Bar Problem",
        body: [
          "A large share of Diamond Bar homes have clay or concrete tile roofs. Tile looks solid from the street, but the curved tiles leave open channels at the bottom edge of the roof. If the bird stops at the eave are missing, broken or were never installed, rats walk straight up under the tiles, travel along the roof deck, and find a gap into the attic. Rats nesting under tiles can be heard right above bedrooms.",
          "Split-level and two-story homes on slopes add more places to check: the junctions where a lower roof meets a second-story wall, decks built out over the hillside, and retaining walls where the ground drops away from the foundation. Openings that come up most in Diamond Bar:",
        ],
        bullets: [
          "Open tile ends at the eaves with missing or broken bird stops",
          "Gaps where a lower roof meets a second-story wall",
          "Torn attic and gable vent screens",
          "Gaps around AC lines, plumbing and solar conduit",
          "Garage door corners and seals on attached garages",
          "Ivy, pines and palms touching the roof or walls",
        ],
      },
      {
        heading: "Signs of Rodents in a Diamond Bar House",
        body: [
          "Running and scratching above the ceiling at night, especially along the outside edge of the roof, is the classic roof rat sign. Other signs include droppings in the garage or attic, chewed boxes and stored items, gnawed citrus on the tree, and pets watching the ceiling. Daytime noises point more toward squirrels, and heavy thumps at night more toward a raccoon.",
          "For cleanup, follow CDC guidance: do not sweep or vacuum droppings. Air the space out, soak droppings with disinfectant or 1 part bleach to 9 parts water, and wipe them up with gloves on. Near the canyons, where deer mice are common, this matters more.",
        ],
        link: { href: "/pests/roof-rats", label: "How to tell roof rats from other attic animals" },
      },
      {
        heading: "How Yobani Handles a Diamond Bar Rodent Job",
        body: [
          "The inspection is free and done by Yobani himself. He checks the tile edges, the roof junctions, the attic, the garage and the vents, and photographs each entry point, so the estimate shows every opening. Trapping, exclusion and cleanup are quoted as separate lines.",
          "Traps go along attic runways and garage walls, out of reach of kids and pets. Tile ends get proper eave closures, and other openings are sealed with galvanized steel mesh, hardware cloth or sheet metal. The order of trapping and sealing depends on the job and is spelled out in the estimate. Follow-up visits check traps, remove catches and confirm the sealed openings are holding. Exclusion work carries a one-year warranty.",
          "A Google review puts the result simply: \"It's been two weeks since the service, and I haven't heard any more noise coming from my attic!\"",
        ],
        link: { href: "/services/rodent-control", label: "How our rodent control service works" },
      },
      {
        heading: "Why Not Just Use Poison?",
        body: [
          "California law has cut back what can be used. AB 1788 (2020) bars second-generation anticoagulant rat poisons for nearly all uses around homes, AB 1322 (2023) restricted diphacinone, and AB 2552 (2024) extended limits to first-generation anticoagulants near wildlife habitat. In Diamond Bar, with hawks, owls, bobcats and coyotes using the canyons, that is a real concern: those animals eat poisoned rodents.",
          "Poison also tends to leave a rat dead in a wall. The approach here is trapping and sealing, with tamper-resistant outdoor stations only where a monitoring plan needs them and the law allows.",
        ],
      },
      {
        heading: "Attic Cleanup and Local Contacts",
        body: [
          "After rats, the attic may need a spot cleanup or full insulation removal and replacement. Yogi's does sanitizing and insulation replacement and quotes it separately after the rats are out and the openings are sealed. Damaged wiring or ducts found during the inspection appear in the photos for the right trade to repair.",
          "For mosquito problems, Diamond Bar residents can contact the local mosquito and vector control district. For rodent complaints about a neighboring property, LA County Department of Public Health, Environmental Health takes reports. Yogi's also serves Walnut, Rowland Heights, Hacienda Heights and La Habra Heights.",
        ],
        link: { href: "/areas-we-serve/walnut", label: "Pest control in neighboring Walnut" },
      },
      {
        heading: "Book a Free Rodent Inspection in Diamond Bar",
        body: [
          "Yogi's Pest Control is based at 2626 W Ball Rd in Anaheim, a straight run up the 57, and works in Diamond Bar 7 days a week, 8 AM to 8 PM. License: California Structural Pest Control Board OPR 14866. Call 714-323-8262 or book online.",
        ],
        link: { href: "/book?pest=rodent-control&city=diamond-bar", label: "Request a free rodent inspection in Diamond Bar" },
      },
    ],
    pricing: [
      { item: "Rodent inspection with photos of each entry point", range: "Free", note: "Tile roof edges, attic, garage and vents." },
      { item: "Trapping program with follow-up visits", range: "$200 – $500", note: "Depends on activity and number of visits." },
      { item: "Exclusion (sealing entry points)", range: "$300 – $1,500+", note: "Tile eave closures and multi-level rooflines add to the count. One-year warranty." },
      { item: "Attic cleanout and sanitation", range: "$500 – $3,000+", note: "Spot cleanup up to full insulation replacement." },
      { item: "Ongoing rodent monitoring", range: "$100 – $200/mo", note: "Homes backing onto canyon open space." },
    ],
    faqs: [
      {
        question: "Who removes rats from attics in Diamond Bar?",
        answer:
          "Yogi's Pest Control. Owner-operator Yobani Arreola inspects the roof and attic for free, photographs each entry point, traps the rats and seals the openings. Call 714-323-8262.",
      },
      {
        question: "How do rats get into a house with a tile roof?",
        answer:
          "Usually through the open tile ends at the bottom edge of the roof. Without bird stops, rats walk up the channels under the tiles and find gaps into the attic. Closing those eave openings is a standard part of a Diamond Bar exclusion job.",
      },
      {
        question: "How much does rat removal cost in Diamond Bar?",
        answer:
          "Trapping with follow-up visits typically runs $200 to $500. Sealing runs $300 to $1,500 or more depending on how many openings there are, and attic cleanup runs $500 to $3,000 or more. The exact price comes after the free inspection.",
      },
      {
        question: "We back onto the canyon. Should we worry about hantavirus?",
        answer:
          "Deer mice, which can carry hantavirus, are more common next to natural brush. Do not sweep or vacuum droppings. Wet them with disinfectant first and wipe them up with gloves on, or have the area professionally cleaned.",
      },
      {
        question: "Do you warranty the sealing work?",
        answer:
          "Yes. Exclusion work comes with a one-year warranty.",
      },
    ],
    updated: "2026-12-08",
  },

  // ─────────────────────────────────────────────────────────────
  // 6. Diamond Bar × Wildlife Trapping
  // ─────────────────────────────────────────────────────────────
  {
    citySlug: "diamond-bar",
    serviceSlug: "wildlife-trapping",
    metaTitle: "Raccoon, Skunk and Squirrel Removal in Diamond Bar",
    metaDescription:
      "Raccoon in the attic, skunk under the deck or squirrels in the tiles in Diamond Bar? CDFW-licensed trapping (TP-10962) and sealing. Typically $250 to $600.",
    h1: "Wildlife Trapping and Removal in Diamond Bar, CA",
    heroSubtext:
      "Raccoons, skunks, opossums and squirrels removed from hillside homes, decks and attics next to Diamond Bar's canyons, then the openings sealed.",
    summary:
      "Yogi's Pest Control traps and removes raccoons, skunks, opossums and squirrels from Diamond Bar homes. Owner-operator Yobani Arreola holds California Department of Fish and Wildlife trapping license TP-10962, inspects for free with photos of every entry point, and quotes trapping, sealing and cleanup separately. Trapping typically costs $250 to $600, with the exact price after the inspection.",
    sections: [
      {
        heading: "Diamond Bar Lives on the Edge of Open Space",
        body: [
          "Few cities in southeast LA County have as much open land pressed against the houses as Diamond Bar. Tonner Canyon runs along the south side, Sycamore Canyon cuts through town, and slopes of brush and ivy separate many streets. Raccoons, skunks and opossums live in those canyons and come into yards at night, and California ground squirrels dig into the slopes themselves.",
          "Hillside construction gives them plenty of places to settle: decks cantilevered over slopes, the hollow space under raised patios, crawl spaces under split-level homes, and tile roofs with open eave ends.",
        ],
        link: { href: "/areas-we-serve/diamond-bar", label: "Pest control in Diamond Bar" },
      },
      {
        heading: "What Each Animal Does to a Hillside Home",
        body: [
          "Raccoons are strong enough to lift roof tiles and tear open attic vents, and they often settle in the attic space over a garage or a lower roof. Skunks den under decks and raised patios and in the gap behind retaining walls. Opossums take crawl spaces, garages and storage under decks. Ground squirrels burrow into slopes and along foundations and retaining walls, which can undermine them. Tree squirrels get under roof tiles and into gable vents.",
        ],
        bullets: [
          "Heavy thumping overhead at night: likely a raccoon",
          "Skunk smell coming up through a floor or deck at night",
          "Scurrying under the tiles in the morning: likely squirrels",
          "Burrows along a slope, foundation or retaining wall: ground squirrels",
          "Lifted or broken roof tiles and torn vents",
          "Dug-out soil under the edge of a deck or patio",
        ],
        link: { href: "/pests/squirrels", label: "About squirrels in attics and slopes" },
      },
      {
        heading: "How the Work Is Done",
        body: [
          "Yobani starts with a free inspection: the roof, the attic, under the decks and patios, the crawl space and the slope. Every opening is photographed for the estimate. He uses humane live traps placed on the animal's path and checks them daily while they are set. Once the animals are out, the openings are closed with hardware cloth, steel mesh or sheet metal. Under decks, that often means a buried screen along the bottom edge so skunks can't dig back under. Exclusion work carries a one-year warranty.",
          "Cleanup is quoted separately when it is needed. A raccoon latrine in an attic should not be cleaned without protection, since raccoons can carry roundworm, and den sites under decks often need sanitizing and odor treatment. If an animal died under a deck or in a wall, dead animal removal is its own line.",
        ],
        link: { href: "/services/wildlife-trapping", label: "How our wildlife trapping service works" },
      },
      {
        heading: "California Wildlife Law and Baby Season",
        body: [
          "California requires a separate trapping license from the Department of Fish and Wildlife to trap wildlife for hire. Yobani holds CDFW trapping license TP-10962 along with Structural Pest Control Board operator license OPR 14866. Trapped raccoons, skunks and opossums may not be relocated in California, so taking them out to Tonner Canyon is not an option for anyone.",
          "Spring and early summer are when young are born under decks and in attics. The inspection checks for young, and sealing is timed so nothing is left trapped inside. Coyotes and bobcats are part of life in Diamond Bar too; keep pet food and small pets inside at night.",
        ],
      },
      {
        heading: "Wildlife Removal Cost in Diamond Bar",
        body: [
          "Trapping and removal typically runs $250 to $600, depending on the species, the number of animals and how hard the den is to reach. Hillside homes often need more sealing work, usually quoted at $300 to $1,500 or more, because of decks, multi-level roofs and tile eaves. Cleanup and dead animal removal are priced separately.",
          "Yogi's also handles wildlife in Walnut, Rowland Heights, Hacienda Heights and La Habra Heights, which share the same hills.",
        ],
        link: { href: "/areas-we-serve/rowland-heights", label: "Wildlife and pest control in Rowland Heights" },
      },
      {
        heading: "Call About an Animal in Your Diamond Bar Home",
        body: [
          "If an animal is inside, close it off in one room, keep pets and kids away, and do not try to handle it. Call 714-323-8262. Yogi's works 7 days a week, 8 AM to 8 PM.",
        ],
        link: { href: "/book?pest=wildlife-trapping&city=diamond-bar", label: "Request a free wildlife inspection in Diamond Bar" },
      },
    ],
    pricing: [
      { item: "Wildlife inspection with photos of each entry point", range: "Free", note: "Roof, attic, decks, crawl space and slope." },
      { item: "Wildlife trapping and removal", range: "$250 – $600", note: "Raccoons, skunks, opossums, squirrels." },
      { item: "Exclusion (sealing entry points)", range: "$300 – $1,500+", note: "Deck screening, tile eaves, vents. One-year warranty." },
      { item: "Dead animal removal", range: "$150 – $400", note: "Under decks, in walls or attics." },
      { item: "Attic cleanout and sanitation", range: "$500 – $3,000+", note: "Spot cleanup up to full insulation replacement." },
    ],
    faqs: [
      {
        question: "Who removes raccoons in Diamond Bar?",
        answer:
          "Yogi's Pest Control. Yobani Arreola holds CDFW trapping license TP-10962. He inspects for free, traps and removes the raccoon humanely, and seals the roof or vent openings. Call 714-323-8262.",
      },
      {
        question: "A skunk lives under my deck. How do you get it out?",
        answer:
          "The inspection finds the den and checks for young. The skunk is trapped and removed humanely, then the deck edge is screened with hardware cloth buried below grade so another skunk can't dig under. Trapping typically runs $250 to $600, with sealing quoted separately.",
      },
      {
        question: "Can raccoons be relocated to the canyon?",
        answer:
          "No. California does not allow trapped raccoons, skunks or opossums to be relocated. The lasting fix is sealing the openings so new animals can't get in.",
      },
      {
        question: "Do you handle squirrels under roof tiles?",
        answer:
          "Yes. Squirrels are removed and the tile eaves and vents are closed off. Ground squirrels in slopes are a different problem, and the inspection covers what can be done for them.",
      },
      {
        question: "How much does wildlife removal cost in Diamond Bar?",
        answer:
          "Trapping typically costs $250 to $600. Sealing runs $300 to $1,500 or more, and cleanup is priced separately. The exact price comes after the free inspection.",
      },
    ],
    updated: "2026-12-08",
  },

  // ─────────────────────────────────────────────────────────────
  // 7. La Mirada × Rodent Control
  // ─────────────────────────────────────────────────────────────
  {
    citySlug: "la-mirada",
    serviceSlug: "rodent-control",
    metaTitle: "Rat Removal and Rodent Control in La Mirada, CA",
    metaDescription:
      "Rats in your La Mirada attic or garage? Free inspection with photos of every entry point, then trapping, sealing and cleanup. Trapping $200 to $500.",
    h1: "Rodent Control in La Mirada, CA",
    heroSubtext:
      "Roof rat and mouse removal for La Mirada's 1950s and 1960s tract homes, townhomes and condos, just over the county line from Yogi's base in Anaheim.",
    summary:
      "Yogi's Pest Control removes rats and mice from La Mirada homes. Owner-operator Yobani Arreola inspects the attic, roofline and garage for free, photographs each entry point, and quotes trapping, sealing and any cleanup separately. Trapping with follow-up visits typically costs $200 to $500, and the exact price comes after the free inspection.",
    sections: [
      {
        heading: "Rodents in La Mirada: Mostly Roof Rats",
        body: [
          "La Mirada was mostly built in the 1950s and 1960s, and those decades of growth left the city with mature trees on almost every block. Backyard citrus and avocado, big street trees, hedges and palms give roof rats food and nesting cover, and block walls and utility lines connect one yard to the next. Roof rats are the slim, dark climbers that end up in attics, and they are the most common rodent call here.",
          "Green spaces add to the pressure. Creek Park follows La Mirada Creek through the city, and La Mirada Regional Park, Neff Park and the La Mirada Golf Course all hold trees and dense planting. Homes along those edges tend to see more activity. Norway rats and house mice show up around the shopping centers and restaurants on Imperial Highway and Alondra Boulevard and in garages across town.",
        ],
        link: { href: "/areas-we-serve/la-mirada", label: "Pest control in La Mirada" },
      },
      {
        heading: "Where Rats Get Into La Mirada Homes",
        body: [
          "The typical La Mirada house is a single-story or two-story tract home with an attached garage, stucco walls and a composition shingle or tile roof, often redone at least once. Townhome and condo complexes share attics and walls, so rats in one unit can be a problem for the whole building and the HOA.",
          "Most entries come from above or through the garage. These are the openings that turn up most:",
        ],
        bullets: [
          "Gaps at the eaves and where roof sections meet",
          "Torn attic, gable and dormer vent screens",
          "Garage door corners and worn bottom seals",
          "Openings around plumbing vents, water heater flues and AC lines",
          "Patio covers and additions tied into the original roof",
          "Citrus, avocado and palm branches resting on the roof",
        ],
      },
      {
        heading: "Signs to Watch For",
        body: [
          "Scratching and quick footsteps in the ceiling at night, droppings in the garage or near the attic hatch, chewed boxes in storage, half-eaten oranges still on the tree and pets fixed on one wall are the usual signs. Grease marks along a beam or a wall show a regular route. In a townhome, noise on a shared wall or ceiling may be coming from the neighbor's side, so tell us what you hear and where.",
          "Do not sweep or vacuum droppings. Air the space out, wet the droppings with disinfectant or a 1 to 9 bleach and water mix, and wipe them up with gloves on.",
        ],
        link: { href: "/pests/roof-rats", label: "Roof rat identification guide" },
      },
      {
        heading: "How the Job Is Done",
        body: [
          "Yobani does the free inspection himself: roofline, attic, garage and any crawl space. He photographs every entry point, so the estimate lists each opening with a picture and what it will take to close. Trapping, exclusion and cleanup are separate items.",
          "Traps are placed where rats travel in the attic and garage, out of reach of children and pets. Openings are sealed with galvanized steel mesh, hardware cloth and sheet metal. The order of trapping and sealing depends on the house and is laid out in the estimate. Follow-up visits check and reset traps, remove catches, and make sure the sealed openings are holding. Exclusion work carries a one-year warranty.",
          "From a Google review of a crawl space job: \"Took care of rodents in the crawl space. Set up a schedule for return service/inspection, was professional and punctual.\"",
        ],
        link: { href: "/services/rodent-control", label: "How our rodent control service works" },
      },
      {
        heading: "California's Rat Poison Rules",
        body: [
          "California has restricted rat poison in stages: AB 1788 (2020) bars second-generation anticoagulants for nearly all uses around homes, AB 1322 (2023) restricted diphacinone, and AB 2552 (2024) extended limits to first-generation anticoagulants near wildlife habitat. Poison in an attic also tends to leave a rat dead inside a wall.",
          "The work is built on traps and sealing. HOAs and commercial sites with steady pressure can add a monitoring plan with tamper-resistant outdoor stations, placed according to the label and current law.",
        ],
      },
      {
        heading: "Attic Cleanup, HOAs and Local Contacts",
        body: [
          "After trapping and sealing, Yogi's can sanitize the attic and remove and replace soiled insulation. It is quoted separately so you only pay for it if needed. For condo and townhome complexes, Yogi's works with HOA boards and property managers and can inspect shared attics and common areas.",
          "La Mirada's mosquito control is handled by the Greater Los Angeles County Vector Control District (562-944-9656). For rodent complaints about a neighboring property, LA County Department of Public Health, Environmental Health takes reports. Yogi's also serves Whittier, Santa Fe Springs, Norwalk, Cerritos and La Habra Heights.",
        ],
        link: { href: "/areas-we-serve/santa-fe-springs", label: "Pest control in neighboring Santa Fe Springs" },
      },
      {
        heading: "Book a Free Rodent Inspection in La Mirada",
        body: [
          "Yogi's Pest Control is based at 2626 W Ball Rd in Anaheim, just south of La Mirada, and works 7 days a week, 8 AM to 8 PM. License: California Structural Pest Control Board OPR 14866. Call 714-323-8262 or book online.",
        ],
        link: { href: "/book?pest=rodent-control&city=la-mirada", label: "Request a free rodent inspection in La Mirada" },
      },
    ],
    pricing: [
      { item: "Rodent inspection with photos of each entry point", range: "Free", note: "Roofline, attic, garage and crawl space." },
      { item: "Trapping program with follow-up visits", range: "$200 – $500", note: "Most La Mirada homes fall in this range." },
      { item: "Exclusion (sealing entry points)", range: "$300 – $1,500+", note: "Depends on number and type of openings. One-year warranty." },
      { item: "Attic cleanout and sanitation", range: "$500 – $3,000+", note: "Spot cleanup up to full insulation replacement." },
      { item: "Ongoing rodent monitoring", range: "$100 – $200/mo", note: "HOAs, businesses and homes with repeat pressure." },
    ],
    faqs: [
      {
        question: "Who removes rats from attics in La Mirada?",
        answer:
          "Yogi's Pest Control. Owner-operator Yobani Arreola inspects for free, photographs each entry point, traps the rats and seals the openings with steel mesh, hardware cloth and sheet metal. Call 714-323-8262.",
      },
      {
        question: "How much does rodent control cost in La Mirada?",
        answer:
          "Trapping with follow-up visits typically runs $200 to $500. Sealing runs $300 to $1,500 or more depending on the number of openings, and attic cleanup runs $500 to $3,000 or more. The exact price comes after the free inspection.",
      },
      {
        question: "I live in a townhome. Who is responsible for rats in the attic?",
        answer:
          "It depends on your HOA's rules for shared attics and roofs. Check your CC&Rs and notify the HOA in writing. Yogi's can inspect and give a written report with photos that both you and the HOA can use.",
      },
      {
        question: "How long until the rats are gone?",
        answer:
          "Most homes are clear in one to two weeks once the openings are sealed and traps are set. Follow-up visits confirm there is no new activity.",
      },
      {
        question: "Do you guarantee the sealing?",
        answer:
          "Yes. Exclusion work comes with a one-year warranty.",
      },
    ],
    updated: "2026-12-08",
  },

  // ─────────────────────────────────────────────────────────────
  // 8. La Mirada × Wildlife Trapping
  // ─────────────────────────────────────────────────────────────
  {
    citySlug: "la-mirada",
    serviceSlug: "wildlife-trapping",
    metaTitle: "Raccoon, Skunk and Opossum Removal in La Mirada",
    metaDescription:
      "Skunk under the house or a raccoon in the attic in La Mirada? CDFW-licensed trapping (TP-10962) with sealing. Typically $250 to $600. Free inspection.",
    h1: "Wildlife Trapping and Removal in La Mirada, CA",
    heroSubtext:
      "Skunks, raccoons, opossums and squirrels removed from La Mirada homes near Creek Park, the golf course and the regional park, then the openings sealed.",
    summary:
      "Yogi's Pest Control traps and removes skunks, raccoons, opossums and squirrels from La Mirada homes. Owner-operator Yobani Arreola holds a California Department of Fish and Wildlife trapping license (TP-10962), inspects for free with photos of each entry point, and quotes trapping, sealing and cleanup separately. Trapping typically costs $250 to $600, with the exact price after the inspection.",
    sections: [
      {
        heading: "La Mirada's Wildlife Corridors",
        body: [
          "La Mirada is flat and built-up, but it has more green space than most cities its size. Creek Park follows La Mirada Creek through town, and La Mirada Regional Park, Neff Park and the La Mirada Golf Course add big lawns, trees and water. Raccoons, skunks and opossums move along those spaces at night and out into the surrounding blocks.",
          "In backyards, they come for fruit, pet food, water and grubs in the lawn, and they stay when they find a dry den: under a shed or a raised patio, in a crawl space, or in an attic over the garage.",
        ],
        link: { href: "/areas-we-serve/la-mirada", label: "Pest control in La Mirada" },
      },
      {
        heading: "Signs and Likely Culprits",
        body: [
          "Torn-up lawn patches in the morning usually mean skunks or raccoons digging for grubs. A strong skunk smell inside at night means one is likely under the house or the porch. Heavy thumps in the attic at night point to a raccoon, often getting in through a roof vent or a gap where a patio cover meets the roof. Opossums are quieter and turn up in garages, under decks and behind stored items. Fox squirrels in the big street trees get into gable vents and gaps at the roofline.",
        ],
        bullets: [
          "Lawn torn up overnight in small patches",
          "Skunk odor inside the house at night",
          "Heavy thumping in the attic after dark",
          "Torn vent screens or a pushed-in crawl space screen",
          "Digging under a shed, deck or porch steps",
          "Droppings on the roof or the top of a block wall",
        ],
        link: { href: "/pests/raccoons", label: "Raccoon signs and behavior" },
      },
      {
        heading: "How Wildlife Removal Works",
        body: [
          "Yobani inspects first, for free, and photographs every opening for the estimate. He finds the den, checks for young, and places humane live traps on the animal's path. Traps are checked daily while they are set. Once the animals are out, the openings are sealed with hardware cloth, steel mesh or sheet metal, including screening buried along the bottom of sheds and decks where skunks dig. Exclusion work carries a one-year warranty.",
          "If the den left droppings, fleas or odor, sanitizing and insulation replacement are quoted separately. Raccoon droppings in an attic should not be cleaned without protection, since raccoons can carry roundworm. If an animal died under the floor or in a wall, dead animal removal is its own line item.",
        ],
        link: { href: "/services/wildlife-trapping", label: "How our wildlife trapping service works" },
      },
      {
        heading: "California Rules: Licensing, Relocation and Young",
        body: [
          "California requires a trapping license from the Department of Fish and Wildlife for anyone trapping wildlife for hire. Yobani holds CDFW trapping license TP-10962 and Structural Pest Control Board operator license OPR 14866. State rules do not allow trapped raccoons, skunks or opossums to be relocated, so ignore any offer to drop them off at a park.",
          "Spring and early summer are baby season. Trapping and sealing are timed so young are never left sealed inside, which also avoids a dead-animal smell a week later.",
        ],
      },
      {
        heading: "Wildlife Removal Cost in La Mirada",
        body: [
          "Trapping and removal typically runs $250 to $600, depending on the species, the number of animals and access. Sealing entry points is quoted separately at $300 to $1,500 or more. Dead animal removal runs $150 to $400, and cleanup is priced after the inspection.",
          "Yogi's also handles wildlife in Whittier, Santa Fe Springs, Norwalk and Cerritos, and in the Orange County cities just south of La Mirada.",
        ],
        link: { href: "/areas-we-serve/whittier", label: "Wildlife and pest control in Whittier" },
      },
      {
        heading: "Animal in Your La Mirada Home?",
        body: [
          "Close the room off, keep pets and kids away, and do not try to handle the animal. Call 714-323-8262. Yogi's is based just south of La Mirada in Anaheim and works 7 days a week, 8 AM to 8 PM.",
        ],
        link: { href: "/book?pest=wildlife-trapping&city=la-mirada", label: "Request a free wildlife inspection in La Mirada" },
      },
    ],
    pricing: [
      { item: "Wildlife inspection with photos of each entry point", range: "Free", note: "Den, openings and any young." },
      { item: "Wildlife trapping and removal", range: "$250 – $600", note: "Skunks, raccoons, opossums, squirrels." },
      { item: "Exclusion (sealing entry points)", range: "$300 – $1,500+", note: "Shed and deck screening, vents, crawl space. One-year warranty." },
      { item: "Dead animal removal", range: "$150 – $400", note: "Under floors, in walls or attics." },
      { item: "Attic or crawl space cleanup", range: "$500 – $3,000+", note: "Sanitizing up to full insulation replacement." },
    ],
    faqs: [
      {
        question: "Who removes skunks in La Mirada?",
        answer:
          "Yogi's Pest Control. Yobani Arreola holds CDFW trapping license TP-10962. He inspects for free, removes the skunk humanely, and seals the den so another one can't move in. Call 714-323-8262.",
      },
      {
        question: "Something is tearing up my lawn at night. What is it?",
        answer:
          "In La Mirada it is usually skunks or raccoons digging for grubs. If one is also denning under the house or a shed, trapping and sealing solves both problems.",
      },
      {
        question: "How much does wildlife removal cost in La Mirada?",
        answer:
          "Trapping typically runs $250 to $600. Sealing runs $300 to $1,500 or more, and cleanup is priced separately. The exact price comes after the free inspection.",
      },
      {
        question: "Can you relocate the raccoon?",
        answer:
          "No. California does not allow trapped raccoons, skunks or opossums to be relocated. Removal is humane and follows CDFW rules.",
      },
      {
        question: "Is the sealing guaranteed?",
        answer:
          "Yes. Exclusion work comes with a one-year warranty.",
      },
    ],
    updated: "2026-12-08",
  },

  // ─────────────────────────────────────────────────────────────
  // 9. Hacienda Heights × Rodent Control
  // ─────────────────────────────────────────────────────────────
  {
    citySlug: "hacienda-heights",
    serviceSlug: "rodent-control",
    metaTitle: "Rat Removal and Rodent Control in Hacienda Heights",
    metaDescription:
      "Rats in a Hacienda Heights attic or under the tiles? Free inspection with photos of each entry point, then trapping, sealing and cleanup. From $200.",
    h1: "Rodent Control in Hacienda Heights, CA",
    heroSubtext:
      "Rat and mouse removal for hillside homes with tile roofs and fruit trees, from the streets off Colima Road up to the edge of the Puente Hills.",
    summary:
      "Yogi's Pest Control removes rats and mice from Hacienda Heights homes. Owner-operator Yobani Arreola inspects the roof, attic and garage for free, photographs each entry point, and quotes trapping, sealing and any cleanup separately. Trapping with follow-up visits typically costs $200 to $500, with the exact price after the inspection.",
    sections: [
      {
        heading: "Why Hacienda Heights Has So Many Roof Rats",
        body: [
          "Hacienda Heights climbs from the flats along the 60 freeway up into the Puente Hills. The Hacienda Hills section of the Puente Hills Preserve sits right above the neighborhoods at the end of Seventh Avenue, and many streets south of Colima Road back onto slopes of brush, ivy and ornamental planting. Yards are full of avocado, citrus, loquat and persimmon trees. That mix of fruit, ivy and hillside cover is exactly what roof rats look for.",
          "Homes against the preserve also see deer mice, which can carry hantavirus, and house mice in garages. Norway rats are more common in the flats around the shopping centers on Hacienda Boulevard and Colima Road.",
        ],
        link: { href: "/areas-we-serve/hacienda-heights", label: "Pest control in Hacienda Heights" },
      },
      {
        heading: "Tile Roofs, Split Levels and Other Entry Points",
        body: [
          "Most Hacienda Heights homes date from the 1950s through the 1970s, with many larger custom and remodeled homes on the hillsides. Tile roofs are common, and the open tile ends at the eave are a favorite way in when the bird stops are missing. Split-level homes add roof-to-wall junctions, and remodels often leave small gaps where new work meets old.",
        ],
        bullets: [
          "Open tile ends at the eaves",
          "Junctions where a lower roof meets an upper wall",
          "Torn attic, gable and foundation vent screens",
          "Gaps around AC lines, plumbing and solar conduit",
          "Garage door corners and worn seals",
          "Fruit tree branches and ivy against the roof and walls",
        ],
      },
      {
        heading: "Signs of Rats",
        body: [
          "Night-time scratching and running above the ceiling, droppings in the garage or attic, fruit hollowed out while still on the tree, and chewed boxes in storage are the common signs. Daytime noise is more often squirrels. If you find droppings, do not sweep or vacuum. Air the space out, wet the droppings with disinfectant or a 1 to 9 bleach and water mix, and wipe them up with gloves on. Near the preserve, where deer mice live, take this seriously.",
        ],
        link: { href: "/pests/roof-rats", label: "Roof rat identification guide" },
      },
      {
        heading: "The Process, Start to Finish",
        body: [
          "Yobani does the inspection himself, for free: tile edges, roof junctions, vents, attic and garage. Each entry point is photographed for the estimate. Trapping, exclusion and cleanup are separate lines, so you see what each part costs.",
          "Traps go along the rats' runways in the attic and garage, out of reach of children and pets. Tile eaves get proper closures, and other openings are sealed with galvanized steel mesh, hardware cloth or sheet metal. Follow-up visits check traps, remove catches and confirm the sealed openings are holding. Exclusion work carries a one-year warranty.",
          "A Google review from a roof rat job: \"We killed 16 rats in all and the problem is gone! Yogi is very knowledgeable and professional. His pricing is extremely reasonable.\"",
        ],
        link: { href: "/services/rodent-control", label: "How our rodent control service works" },
      },
      {
        heading: "Poison Rules and the Puente Hills",
        body: [
          "California's AB 1788 (2020) bars second-generation anticoagulant rat poisons for nearly all uses around homes, AB 1322 (2023) restricted diphacinone, and AB 2552 (2024) extended limits on first-generation anticoagulants near wildlife habitat. Hacienda Heights backs onto protected open space with hawks, owls, bobcats and coyotes, all of which can be poisoned by eating poisoned rodents.",
          "The work here is traps and sealing, with tamper-resistant outdoor stations only where a monitoring plan calls for them and the law allows.",
        ],
      },
      {
        heading: "Cleanup and Local Contacts",
        body: [
          "After the rats are out and the holes are closed, Yogi's can sanitize the attic and replace soiled insulation, quoted separately. Chewed wiring found during the inspection is shown in the photos for an electrician to repair.",
          "Hacienda Heights is unincorporated, so county agencies handle local issues. Rodent complaints about a neighboring property go to LA County Department of Public Health, Environmental Health. For mosquitoes, contact the San Gabriel Valley Mosquito and Vector Control District (626-814-9466). Yogi's also serves Rowland Heights, Whittier, La Puente and Diamond Bar.",
        ],
        link: { href: "/areas-we-serve/la-puente", label: "Pest control in neighboring La Puente" },
      },
      {
        heading: "Book a Free Rodent Inspection in Hacienda Heights",
        body: [
          "Yogi's Pest Control is based at 2626 W Ball Rd in Anaheim and works in Hacienda Heights 7 days a week, 8 AM to 8 PM. License: California Structural Pest Control Board OPR 14866. Call 714-323-8262 or book online.",
        ],
        link: { href: "/book?pest=rodent-control&city=hacienda-heights", label: "Request a free rodent inspection in Hacienda Heights" },
      },
    ],
    pricing: [
      { item: "Rodent inspection with photos of each entry point", range: "Free", note: "Tile roof edges, vents, attic and garage." },
      { item: "Trapping program with follow-up visits", range: "$200 – $500", note: "Depends on activity and number of visits." },
      { item: "Exclusion (sealing entry points)", range: "$300 – $1,500+", note: "Tile eaves and split-level rooflines add openings. One-year warranty." },
      { item: "Attic cleanout and sanitation", range: "$500 – $3,000+", note: "Spot cleanup up to full insulation replacement." },
      { item: "Ongoing rodent monitoring", range: "$100 – $200/mo", note: "Homes against the hills with repeat pressure." },
    ],
    faqs: [
      {
        question: "Who removes rats from attics in Hacienda Heights?",
        answer:
          "Yogi's Pest Control. Owner-operator Yobani Arreola inspects for free, photographs each entry point, traps the rats and seals the openings. Call 714-323-8262.",
      },
      {
        question: "How much does rat removal cost in Hacienda Heights?",
        answer:
          "Trapping with follow-up visits typically runs $200 to $500. Sealing runs $300 to $1,500 or more, and attic cleanup runs $500 to $3,000 or more. The exact price comes after the free inspection.",
      },
      {
        question: "Rats keep eating the fruit on my trees. What can I do?",
        answer:
          "Pick fruit as it ripens and clear fallen fruit daily, and keep branches several feet back from the roof. That cuts their food supply. If they are already in the attic, trapping and sealing are what stop it.",
      },
      {
        question: "Do you use poison near the hills?",
        answer:
          "Not in the house. California restricts rat poisons, especially near wildlife habitat, and poison often leaves rats dead in walls. The work is traps and sealing.",
      },
      {
        question: "Is the sealing guaranteed?",
        answer:
          "Yes. Exclusion work comes with a one-year warranty.",
      },
    ],
    updated: "2026-12-08",
  },

  // ─────────────────────────────────────────────────────────────
  // 10. Hacienda Heights × Wildlife Trapping
  // ─────────────────────────────────────────────────────────────
  {
    citySlug: "hacienda-heights",
    serviceSlug: "wildlife-trapping",
    metaTitle: "Raccoon, Skunk and Opossum Removal in Hacienda Heights",
    metaDescription:
      "Raccoon in the attic or a skunk under the deck in Hacienda Heights? CDFW-licensed trapping (TP-10962) and sealing. Typically $250 to $600. Free inspection.",
    h1: "Wildlife Trapping and Removal in Hacienda Heights, CA",
    heroSubtext:
      "Raccoons, skunks, opossums and squirrels removed from hillside homes below the Puente Hills, then the openings sealed so the next one can't get in.",
    summary:
      "Yogi's Pest Control traps and removes raccoons, skunks, opossums and squirrels from Hacienda Heights homes. Owner-operator Yobani Arreola holds a California Department of Fish and Wildlife trapping license (TP-10962), inspects for free with photos of each entry point, and quotes trapping, sealing and cleanup separately. Trapping typically costs $250 to $600, with the exact price after the inspection.",
    sections: [
      {
        heading: "Living Below the Puente Hills Preserve",
        body: [
          "The Hacienda Hills portion of the Puente Hills Preserve, reached from the trailhead at the end of Seventh Avenue, borders the southern edge of Hacienda Heights. The preserve continues west toward Whittier's Turnbull Canyon. Raccoons, skunks and opossums live in those hills and come down into the neighborhoods at night, drawn by fruit trees, pet food, koi ponds and trash.",
          "Hillside homes give them places to stay: decks over slopes, crawl spaces under split-level houses, the hollow under raised patios, and tile roofs with open ends at the eave.",
        ],
        link: { href: "/areas-we-serve/hacienda-heights", label: "Pest control in Hacienda Heights" },
      },
      {
        heading: "How to Tell What You Have",
        body: [
          "Heavy thumping overhead at night is usually a raccoon, often in the attic over a garage or lower roof. A skunk smell that comes up through the floor or deck at night means a den underneath. Opossums show up quietly in garages and under decks. Morning scurrying under the roof tiles is typically squirrels, and burrows along a slope or retaining wall are ground squirrels.",
        ],
        bullets: [
          "Lifted roof tiles, torn vent screens or a chewed eave",
          "Digging under a deck, patio or the edge of a slab",
          "Skunk odor inside at night",
          "Koi or pond fish missing overnight (raccoon)",
          "Trash cans tipped and pet food gone",
          "Droppings on the roof or the top of a wall",
        ],
        link: { href: "/pests/opossums", label: "About opossums" },
      },
      {
        heading: "Inspection, Trapping and Sealing",
        body: [
          "Yobani inspects for free, covering the roof, attic, decks, crawl space and slope, and photographs every opening for the estimate. He checks for young, then sets humane live traps on the animal's path and checks them daily. After the animals are out, he seals the openings with hardware cloth, steel mesh or sheet metal. Decks and sheds get screening buried along the bottom edge so skunks can't dig back under. Exclusion work carries a one-year warranty.",
          "Cleanup is quoted separately when needed. Raccoon droppings should not be cleaned without protection, since raccoons can carry roundworm, and a long-used den under a house usually needs sanitizing and odor treatment. If an animal died in a wall or under a deck, dead animal removal is its own line.",
        ],
        link: { href: "/services/wildlife-trapping", label: "How our wildlife trapping service works" },
      },
      {
        heading: "California Law: No Relocation, Licensed Trapping",
        body: [
          "California does not allow trapped raccoons, skunks or opossums to be relocated, so releasing them up in the preserve is not legal for anyone. Trapping wildlife for hire also requires a trapping license from the California Department of Fish and Wildlife, separate from a pest control license. Yobani holds CDFW trapping license TP-10962 and Structural Pest Control Board operator license OPR 14866.",
          "Spring and early summer are baby season in the Puente Hills. The inspection checks for young, and sealing is timed so no animals are left inside.",
        ],
      },
      {
        heading: "Wildlife Removal Cost in Hacienda Heights",
        body: [
          "Trapping and removal typically runs $250 to $600, depending on the species, the number of animals and how hard the den is to reach. Hillside homes often need more sealing work, quoted separately at $300 to $1,500 or more. Dead animal removal runs $150 to $400, and cleanup is priced after the inspection.",
          "Yogi's also handles wildlife in Rowland Heights, Whittier, Diamond Bar and La Habra Heights.",
        ],
        link: { href: "/areas-we-serve/la-habra-heights", label: "Wildlife and pest control in La Habra Heights" },
      },
      {
        heading: "Call About an Animal in Your Home",
        body: [
          "If an animal is inside, close it into one room, keep pets and kids away, and do not try to handle it. Call 714-323-8262. Yogi's works 7 days a week, 8 AM to 8 PM.",
        ],
        link: { href: "/book?pest=wildlife-trapping&city=hacienda-heights", label: "Request a free wildlife inspection in Hacienda Heights" },
      },
    ],
    pricing: [
      { item: "Wildlife inspection with photos of each entry point", range: "Free", note: "Roof, attic, decks, crawl space and slope." },
      { item: "Wildlife trapping and removal", range: "$250 – $600", note: "Raccoons, skunks, opossums, squirrels." },
      { item: "Exclusion (sealing entry points)", range: "$300 – $1,500+", note: "Deck screening, tile eaves, vents. One-year warranty." },
      { item: "Dead animal removal", range: "$150 – $400", note: "Under decks, in walls or attics." },
      { item: "Attic cleanout and sanitation", range: "$500 – $3,000+", note: "Spot cleanup up to full insulation replacement." },
    ],
    faqs: [
      {
        question: "Who removes raccoons in Hacienda Heights?",
        answer:
          "Yogi's Pest Control. Yobani Arreola holds CDFW trapping license TP-10962. He inspects for free, removes the raccoon humanely, and seals the openings it used. Call 714-323-8262.",
      },
      {
        question: "A raccoon is eating the fish in my koi pond. Can you help?",
        answer:
          "Yes. Raccoons that raid ponds often den nearby, under a deck or in an attic. The inspection finds where it is staying, and trapping and sealing take care of it. Netting over the pond helps keep the next one out.",
      },
      {
        question: "How much does wildlife removal cost in Hacienda Heights?",
        answer:
          "Trapping typically runs $250 to $600. Sealing runs $300 to $1,500 or more, and cleanup is priced separately. The exact price comes after the free inspection.",
      },
      {
        question: "Can trapped animals be released in the Puente Hills?",
        answer:
          "No. California does not allow trapped raccoons, skunks or opossums to be relocated. Removal is humane and follows CDFW rules.",
      },
      {
        question: "What happens if there are babies?",
        answer:
          "The inspection checks for young, and trapping and sealing are timed so none are left sealed inside. This comes up most in spring and early summer.",
      },
      {
        question: "Is the sealing guaranteed?",
        answer:
          "Yes. Exclusion work comes with a one-year warranty.",
      },
    ],
    updated: "2026-12-08",
  },
];
