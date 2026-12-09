import type { ServiceContent } from "./local-seo-types";

// Full guides for the three highest-ticket services that previously relied on the thin
// base entries in services.ts: exclusion repairs, attic cleanout and wildlife trapping.
// Prices must agree with /pest-control-cost and the base FAQs in services.ts.
// Same published ranges apply in southeast Los Angeles County.
export const SERVICE_CONTENT_MONEY: ServiceContent[] = [
  // ───────────────────────────── Exclusion repairs ─────────────────────────────
  {
    slug: "exclusion-repairs",
    metaTitle: "Rodent Exclusion Orange County: Seal Entry Points",
    metaDescription:
      "Rodent and wildlife exclusion in Orange County and SE LA County: every entry point photographed, sealed with steel mesh and sheet metal, 1-year warranty.",
    sections: [
      {
        heading: "Trapping vs. sealing: two different jobs",
        body: [
          "Trapping removes the rats, mice or animals that are inside your house today. Exclusion, which is the sealing part, closes the openings they used so the next ones cannot follow. They are priced as separate line items because they are separate jobs, and most homes with an active rodent problem need both.",
          "Trapping without sealing is the reason so many people pay for rat removal twice. Roof rats travel the same routes every night and leave scent trails, so an open roof return or a torn vent screen keeps drawing new rats from the neighbor's palm or the greenbelt behind the house. Sealing without trapping has the opposite problem: rats shut inside will chew a new way out or die in a wall.",
          "Yobani Arreola, the owner, does the inspection and the sealing himself. Inspections are free, and the estimate comes with a photo of each entry point he found, so you can see exactly what you are paying to close.",
        ],
        link: { href: "/services/rodent-control", label: "How rodent trapping and follow-up visits work" },
      },
      {
        heading: "What an exclusion quote covers",
        body: [
          "A good exclusion quote should tell you where every opening is, what will go over it, and what is not included. Ours is built from the inspection, so it lists the openings on your house rather than a flat package price.",
        ],
        bullets: [
          "Every entry point we found, with a photo and its location: roofline, attic vents, foundation and crawlspace vents, garage door, pipe and AC line penetrations",
          "The material for each opening, such as hardware cloth over a vent, sheet metal at a roof return or steel mesh packed into a pipe gap",
          "Areas that need a ladder or roof access, which take longer and affect the price",
          "Trapping, if rodents or animals are still inside, as its own line item",
          "Attic or crawlspace cleanup, only if the inspection shows it is needed, as its own line item",
          "The one-year warranty on the sealing work",
        ],
      },
      {
        heading: "Exclusion materials: steel mesh, hardware cloth and sheet metal",
        body: [
          "Rats can squeeze through an opening about half an inch wide and mice through about a quarter inch, so the material has to be something they cannot chew and the gap has to be closed tight. Expanding foam on its own is not a rodent barrier. Rats chew through it in a night, so we do not use it as the seal.",
        ],
        bullets: [
          "Galvanized hardware cloth over attic, gable, eave and foundation vents, sized small enough to stop mice",
          "Heavier galvanized mesh for crawlspace vents and deck or shed skirting where raccoons, skunks or opossums are the problem",
          "Steel mesh packed into gaps around plumbing, gas lines, cable and AC line sets, finished with sealant",
          "Sheet metal flashing at roof returns, fascia gaps and where a patio cover or addition meets the original roof",
          "Eave closures on tile roofs so rats cannot walk in under the first row of tiles",
          "Door sweeps and garage door seals where daylight shows at the bottom or corners",
        ],
      },
      {
        heading: "Tile roofs, shingle roofs and why the roof changes the price",
        body: [
          "Concrete and clay tile roofs are common across Orange County and southeast LA County, and they leave a gap under the bottom row of tiles at the eave. On many homes that gap runs the full length of the roofline, and it opens straight into the attic. Closing it means fitting eave closures along every run, so a tile roof usually takes more material and labor than a composition shingle roof of the same size.",
          "On shingle roofs the usual problem spots are roof returns, where the eave meets the side wall, along with gaps behind fascia boards and gutters and damaged gable or roof vents. Two-story homes, steep pitches and rooflines broken up by additions take longer because more of the work is done from a ladder or on the roof.",
        ],
        link: { href: "/blog/rodent-exclusion-cost-orange-county-2026", label: "Rodent exclusion cost and what drives it" },
      },
      {
        heading: "Seal first or trap first? How we decide the order",
        body: [
          "On most roof rat jobs we seal the main entry points first and then trap the rats left inside, with follow-up visits until the traps stay empty. One customer described the order this way in her review: \"He sealed up all the holes to prevent them from getting back in, then set traps and successfully got rid of the rats that were already inside.\"",
          "When an attic has heavy activity, or we cannot yet tell which openings the rats are using, trapping starts first and the final sealing follows once activity drops. Either way, traps stay in place after sealing so any rat that was missed gets caught, and fresh activity tells us whether an opening needs another look.",
          "Wildlife is different. A raccoon, skunk or opossum has to be out, and we check for young, before the last opening is closed. Sealing an animal in is the fastest way to end up with a dead animal under the floor.",
        ],
      },
      {
        heading: "The one-year warranty on exclusion work",
        body: [
          "Our exclusion (sealing) work comes with a one-year warranty. If rodents get back in through an opening we sealed, call and we will come back and look at it. Ask at the inspection what the warranty covers on your house, since it applies to the openings listed on your quote.",
          "A warranty is only as good as the list behind it, which is another reason every opening is photographed before any work starts. You know which openings were sealed, and so do we.",
        ],
      },
    ],
    pricing: [
      { item: "Exclusion inspection", range: "Free", note: "Exterior, roofline, garage and attic or crawlspace as needed, with a photo of each entry point" },
      { item: "Exclusion (sealing entry points)", range: "$300 – $1,500+", note: "Depends on the number of openings, roof type, height and access" },
      { item: "Rodent trapping with follow-up visits", range: "$200 – $500", note: "Quoted separately when rodents are still inside" },
      { item: "Wildlife trapping", range: "$250 – $600", note: "For raccoons, opossums, skunks or squirrels; quoted separately" },
      { item: "Ongoing rodent monitoring", range: "$100 – $200/mo", note: "Optional, for properties with steady outside pressure" },
    ],
    extraFaqs: [
      {
        question: "Do I need exclusion if I am already trapping?",
        answer: "Usually, yes. Trapping removes the rodents inside now, but the openings they used stay open and new rodents follow the same scent trails in. Sealing is what stops the repeat trapping bills.",
      },
      {
        question: "Do you use spray foam to seal rat holes?",
        answer: "Not as the seal. Rats chew through foam quickly. We use galvanized hardware cloth, steel mesh, sheet metal and eave closures, with sealant over mesh where it makes sense.",
      },
      {
        question: "Is there a warranty on exclusion work?",
        answer: "Yes. Exclusion (sealing) work comes with a one-year warranty on the openings we sealed. If rodents get back in through one of them, call and we come back to check it.",
      },
      {
        question: "How much does rodent exclusion cost?",
        answer: "Most homes fall between $300 and $1,500, and some go higher. The number of openings, a tile roof, a two-story roofline and attic or crawlspace access are the main price drivers. You get the exact price after the free inspection.",
      },
      {
        question: "Do you do exclusion in Los Angeles County?",
        answer: "Yes, in selected southeast Los Angeles County cities as well as Orange County. The same published price ranges apply, and the exact price comes after the free inspection.",
      },
    ],
    cityLinks: [
      { href: "/areas-we-serve/costa-mesa/rodent-control", anchor: "rodent control and sealing in Costa Mesa" },
      { href: "/areas-we-serve/anaheim", anchor: "rodent exclusion in Anaheim" },
      { href: "/areas-we-serve/irvine", anchor: "attic rat proofing in Irvine" },
      { href: "/areas-we-serve/tustin", anchor: "roof rat exclusion in Tustin" },
      { href: "/areas-we-serve/santa-ana", anchor: "sealing rat entry points in Santa Ana" },
      { href: "/areas-we-serve/garden-grove", anchor: "rodent exclusion in Garden Grove" },
      { href: "/areas-we-serve/fullerton", anchor: "vent screen and roofline sealing in Fullerton" },
      { href: "/areas-we-serve/orange", anchor: "rodent proofing in Orange" },
      { href: "/areas-we-serve/huntington-beach", anchor: "rodent exclusion in Huntington Beach" },
      { href: "/areas-we-serve/newport-beach", anchor: "tile roof rat sealing in Newport Beach" },
    ],
    related: [
      { href: "/blog/rodent-exclusion-cost-orange-county-2026", anchor: "How much rodent exclusion costs in Orange County" },
      { href: "/blog/how-rodents-enter-orange-county-attics", anchor: "How rodents get into Orange County attics" },
      { href: "/services/rodent-control", anchor: "Rodent control and trapping" },
      { href: "/services/wildlife-trapping", anchor: "Wildlife trapping and removal" },
      { href: "/services/attic-cleanout", anchor: "Attic cleanout and insulation replacement" },
      { href: "/pests/roof-rats", anchor: "Roof rats" },
      { href: "/pest-control-cost", anchor: "Pest control prices" },
    ],
    updated: "2026-12-08",
  },

  // ───────────────────────────── Attic cleanout ─────────────────────────────
  {
    slug: "attic-cleanout",
    metaTitle: "Attic Cleanout Orange County: Rodent Droppings & Insulation",
    metaDescription:
      "Attic cleanout after rats or wildlife in Orange County and SE LA County: droppings removal, sanitizing and insulation replacement. Free inspection.",
    sections: [
      {
        heading: "Attic cleanout after rats or wildlife: four different scopes",
        body: [
          "\"Attic cleanout\" can mean a two-hour job or a multi-day one, which is why the published range runs from $500 to $3,000 or more. The work breaks down into four scopes: spot cleanup, full insulation removal, sanitizing and deodorizing, and new insulation. Some attics need one of them, a badly contaminated attic needs all four, and your quote lists each one separately so you can see what you are paying for.",
          "Cleanup comes after the rodents or animals are out and the entry points are sealed. Putting new insulation into an attic that rats can still reach just gives them a fresh place to nest.",
        ],
        link: { href: "/services/exclusion-repairs", label: "Sealing the attic before cleanup" },
      },
      {
        heading: "Spot cleanup of droppings and nesting material",
        body: [
          "Spot cleanup fits an attic where the activity was short-lived or limited to a few areas: along the rat runways, near the entry point and around one or two nests. The droppings, nesting material and any dead rodents are wetted with disinfectant, removed by hand and bagged. The insulation stays in place.",
          "This is the low end of the range. The price depends mostly on how many areas are affected and how easy they are to reach.",
        ],
      },
      {
        heading: "Full insulation removal and disposal",
        body: [
          "When insulation is matted, soaked with urine, full of droppings across large areas, or holds a raccoon latrine, cleaning around it does not work. The odor and contamination stay in the insulation. In those attics the old insulation is removed, bagged and hauled away for disposal.",
          "Full removal is the biggest single cost in most cleanouts. Square footage, insulation depth and how hard the attic is to work in (a low roof pitch, a small hatch, ducts and equipment in the way) drive the labor.",
        ],
      },
      {
        heading: "Sanitizing and deodorizing the attic",
        body: [
          "Once the droppings and contaminated material are out, the exposed joists, framing and drywall backing are treated with a disinfectant. If odor is part of the problem, from urine, a den or a dead animal, an enzyme-based deodorizer is applied to break it down rather than cover it.",
          "Sanitizing is often paired with spot cleanup on lighter jobs and always follows full removal. The size of the treated area sets the price.",
        ],
      },
      {
        heading: "Insulation replacement",
        body: [
          "After a full removal, the attic needs new insulation to bring it back to working order. It goes in after the attic is sealed and sanitized so the new material is not contaminated again. The price depends on the square footage, the type of insulation and how deep it is installed.",
          "If you are not sure how much insulation your attic had before, the inspection photos show the current depth and condition, and we talk through what makes sense for your house.",
        ],
      },
      {
        heading: "What drives the price of an attic cleanout",
        body: [
          "These are the factors that move a quote from the low end of $500 to $3,000 or more toward the top, or past it.",
        ],
        bullets: [
          "Which scopes the attic needs: spot cleanup alone, or removal, sanitizing and new insulation together",
          "Attic square footage and how much of it is contaminated",
          "Insulation depth and type",
          "Access: hatch size and location, roof pitch, headroom, and ducts or equipment in the way",
          "Raccoon latrines or dead animals, which take more care to remove",
          "Disposal of the removed material",
        ],
      },
      {
        heading: "Damaged wiring and ductwork",
        body: [
          "Rats and squirrels chew wiring, and rats and raccoons tear into flexible ducts and the insulation wrap around them. We look for both during the inspection and the cleanout. We do not repair wiring or ducts; we point out damaged wiring or ducts and photograph them so you can have an electrician or HVAC tech repair them.",
        ],
      },
      {
        heading: "Is it safe to clean rodent droppings yourself?",
        body: [
          "For a few droppings in a garage, yes, if you follow the CDC method. Do not sweep or vacuum droppings with a household vacuum, because that puts contaminated dust in the air. Air the space out for at least 30 minutes, wear rubber or plastic gloves, spray the droppings and nesting material with disinfectant or a mix of 1 part bleach to 9 parts water, let it soak about 5 minutes, then wipe it up with paper towels and bag it.",
          "The hantavirus that makes people sick in California is carried mainly by deer mice, and the Orange County Mosquito and Vector Control District reports that roughly 10 to 12 percent of deer mice in Orange County carry it. An attic full of droppings and soiled insulation is a different job from a few droppings in a garage, and that is the point where a professional cleanout makes sense.",
        ],
        link: { href: "/blog/health-risks-of-rodent-infestations-in-southern-california", label: "Health risks of rodent infestations" },
      },
      {
        heading: "Does homeowners insurance cover attic cleanout?",
        body: [
          "Sometimes, but do not count on it. Many policies treat rodent and wildlife damage as a maintenance issue and exclude it, while others cover specific resulting damage. Check your policy or ask your agent before the work starts. The inspection photos of entry points and contamination are yours to share with your insurer if you file a claim.",
        ],
      },
    ],
    pricing: [
      { item: "Attic inspection", range: "Free", note: "Contamination, insulation condition and entry points, with photos" },
      { item: "Attic cleanout and sanitation", range: "$500 – $3,000+", note: "Spot cleanup near the low end; full removal, sanitizing and new insulation toward the top or above" },
      { item: "Exclusion (sealing entry points)", range: "$300 – $1,500+", note: "Done before cleanup so the attic stays clean" },
      { item: "Rodent trapping with follow-up visits", range: "$200 – $500", note: "If rodents are still active" },
      { item: "Dead animal removal", range: "$150 – $400", note: "When the odor comes from a dead rodent or animal" },
    ],
    extraFaqs: [
      {
        question: "Do I need to replace all my attic insulation after rats?",
        answer: "Not always. If the droppings and nesting are limited to a few areas, spot cleanup and sanitizing may be enough. Insulation that is matted, urine-soaked or contaminated across large areas should be removed and replaced.",
      },
      {
        question: "Should the attic be sealed before it is cleaned?",
        answer: "Yes. If the entry points are still open, new rodents can move in and contaminate the new insulation. Sealing and trapping come first, then cleanup.",
      },
      {
        question: "Do you repair chewed wiring or damaged ducts?",
        answer: "No. We point out damaged wiring or ducts and photograph them so you can have an electrician or HVAC tech repair them.",
      },
      {
        question: "How much does an attic cleanout cost?",
        answer: "The published range is $500 to $3,000 or more. Spot cleanup lands near the low end; full insulation removal, sanitizing and new insulation in a large attic land near the top or above. The exact price comes after the free inspection.",
      },
    ],
    cityLinks: [
      { href: "/areas-we-serve/irvine", anchor: "attic cleanout in Irvine" },
      { href: "/areas-we-serve/tustin", anchor: "attic rodent cleanup in Tustin" },
      { href: "/areas-we-serve/costa-mesa", anchor: "attic insulation replacement in Costa Mesa" },
      { href: "/areas-we-serve/newport-beach", anchor: "attic cleanout in Newport Beach" },
      { href: "/areas-we-serve/anaheim", anchor: "attic sanitizing in Anaheim" },
      { href: "/areas-we-serve/orange", anchor: "attic cleanout in Orange" },
      { href: "/areas-we-serve/fullerton", anchor: "rodent droppings cleanup in Fullerton" },
      { href: "/areas-we-serve/huntington-beach", anchor: "attic cleanout in Huntington Beach" },
      { href: "/areas-we-serve/mission-viejo", anchor: "attic insulation removal in Mission Viejo" },
    ],
    related: [
      { href: "/services/rodent-control", anchor: "Rodent control" },
      { href: "/services/exclusion-repairs", anchor: "Exclusion repairs" },
      { href: "/services/dead-animal-removal", anchor: "Dead animal removal" },
      { href: "/blog/health-risks-of-rodent-infestations-in-southern-california", anchor: "Health risks of rodent infestations" },
      { href: "/blog/how-rodents-enter-orange-county-attics", anchor: "How rodents enter Orange County attics" },
      { href: "/pests/roof-rats", anchor: "Roof rats" },
      { href: "/pest-control-cost", anchor: "Pest control prices" },
    ],
    updated: "2026-12-08",
  },

  // ───────────────────────────── Wildlife trapping ─────────────────────────────
  {
    slug: "wildlife-trapping",
    metaTitle: "Wildlife Removal Orange County: Raccoons, Skunks, Opossums",
    metaDescription:
      "Raccoon, skunk, opossum and squirrel removal from attics and crawlspaces in Orange County and SE LA County. CDFW trapping license. Free inspection.",
    sections: [
      {
        heading: "Wildlife removal for raccoons, opossums, skunks and squirrels",
        body: [
          "Yogi's Pest Control traps and removes raccoons, opossums, skunks and tree squirrels from attics, crawlspaces, garages and the space under decks and sheds in Orange County and selected southeast Los Angeles County cities. Owner Yobani Arreola does the inspection and the work himself. The inspection is free, trapping typically runs $250 to $600, and sealing or cleanup is quoted separately. The exact price comes after the inspection.",
          "In California a structural pest control license only covers trapping rats, mice, voles, moles and gophers for hire. Trapping raccoons, skunks, opossums or squirrels for a customer also takes a trapping license from the California Department of Fish and Wildlife. Yobani holds both: Structural Pest Control Board operator license OPR 14866 and CDFW trapping license TP-10962. Ask any company you are considering for theirs.",
        ],
      },
      {
        heading: "Raccoons in the attic or under the house",
        body: [
          "Raccoons are the heaviest animal we pull out of attics, and they sound like it: thumping and walking overhead at dusk and through the night, sometimes with chirping or chattering from kits. They get in by tearing open roof vents, pulling up tiles or shingles at the eave, or ripping through a soffit or crawlspace vent screen. Outside, you may see torn vent covers, lifted roof tiles or a pile of droppings in one spot on the roof or deck.",
          "That pile is a latrine, and it matters. Raccoon droppings can carry raccoon roundworm eggs, which are dangerous to people and pets, so do not sweep or shovel it up. Raccoons also have young in spring, and a mother with kits in an attic will defend them. If you hear more than one animal, or small high-pitched sounds, tell us when you call.",
        ],
        link: { href: "/pests/raccoons", label: "Raccoons: identification and signs" },
      },
      {
        heading: "Opossums under decks, sheds and in garages",
        body: [
          "Opossums are slow and rarely aggressive. A cornered one will hiss, show its teeth or play dead. They move between several dens, so the one under your deck may be there some nights and not others. They get into crawlspaces through broken foundation vent screens and into garages through open doors and pet doors, and they are drawn by pet food, fallen fruit and open trash.",
          "The bigger concern is fleas. The Orange County Mosquito and Vector Control District links flea-borne typhus in Orange County to fleas carried by opossums and free-roaming cats, so an opossum living under the house is worth dealing with even if it never causes damage.",
        ],
        link: { href: "/pests/opossums", label: "Opossums: identification and signs" },
      },
      {
        heading: "Skunks under the house or deck",
        body: [
          "A skunk usually announces itself by smell: musky spray that comes and goes, strongest in the evening and early morning, or drifting into the house through foundation vents and heater registers. Other signs are small cone-shaped holes in the lawn where it dug for grubs and a worn path or burrow under a deck, stoop or shed. Skunks den at ground level and do not climb well.",
          "Do not crawl in to look, and do not block the opening yet. A cornered skunk sprays, skunks are one of the main rabies carriers in California, and a skunk sealed under the house becomes a dead-animal problem. One customer called us about exactly this: \"Disgusting smell from a crawlspace skunk. Yobani responded same day and identified the cause and location for no cost.\"",
        ],
        link: { href: "/blog/skunk-smell-under-house-orange-county", label: "Skunk smell under the house: what to do" },
      },
      {
        heading: "Squirrels in the attic",
        body: [
          "If the running and scratching in your attic happens in the daytime, especially early morning, it is more likely a tree squirrel than a rat. In Orange County that is usually the fox squirrel. Squirrels chew their way in at fascia boards, roof returns and roof or gable vents, leaving holes a few inches across, and they build bulky nests from leaves and shredded insulation.",
          "They also chew wiring. We look for chewed wires during the inspection and point out damaged wiring so you can have an electrician repair it. Ground squirrels, the ones that dig burrows in yards and slopes, are a different problem from squirrels in an attic; tell us which you are seeing when you call.",
        ],
        link: { href: "/pests/squirrels", label: "Squirrels: identification and signs" },
      },
      {
        heading: "How a wildlife job works in a crawlspace or attic",
        body: [
          "The steps are the same whether the animal is overhead or under the floor. What changes is where the traps go and how the opening gets closed.",
        ],
        bullets: [
          "Free inspection: we identify the animal from tracks, droppings, hair on screen edges, damage and the sounds you describe, find every entry point and photograph each one",
          "Quote: trapping, sealing and any cleanup are separate line items",
          "Trapping: humane live traps are set at the entry or along the path the animal uses, and checked every day while they are set, as California rules require",
          "Removal: trapped animals are removed from your property and handled under California Department of Fish and Wildlife rules",
          "Young: in spring and early summer we check for young before anything is closed, so no animals are sealed in",
          "Sealing: crawlspace vents get heavy galvanized mesh, roof and attic openings get mesh or sheet metal, and decks and sheds can get a buried mesh skirt so animals cannot dig back under",
          "Cleanup: droppings, nesting material, latrines or a dead animal are handled as attic cleanout or dead animal removal if needed",
        ],
        link: { href: "/services/exclusion-repairs", label: "Exclusion repairs after wildlife removal" },
      },
      {
        heading: "California rules: why trapped wildlife is not relocated",
        body: [
          "California does not allow trapped raccoons, skunks or opossums to be driven somewhere else and let go. Under state rules (14 CCR 465.5), a trapped animal cannot be relocated and released in a new area. Moving animals can spread disease to new areas, and an animal dropped in unfamiliar territory often does not survive. Be wary of any company that promises to relocate a raccoon or skunk to the hills.",
          "That is also why you should not trap these animals yourself and drive them to a park. Leave it to someone licensed to trap wildlife for hire.",
        ],
      },
      {
        heading: "What to do right now if an animal is in your house",
        body: [
          "If an animal is in a living space, garage or under the house right now, these steps keep people and pets safe until we get there.",
        ],
        bullets: [
          "Keep kids and pets away, and close the door to the room if the animal is inside the house",
          "Do not try to catch, corner or handle the animal",
          "Do not close the vent, hole or crawlspace door it used; it may have young inside or no other way out",
          "Do not pour bleach, ammonia or mothballs into a crawlspace or attic",
          "Bring pet food and water bowls inside at night",
          "Call 714-323-8262; we answer 7 days a week, 8 AM to 8 PM",
        ],
      },
    ],
    pricing: [
      { item: "Wildlife inspection", range: "Free", note: "Species, entry points with photos, and signs of young" },
      { item: "Wildlife trapping and removal", range: "$250 – $600", note: "Depends on the animal, how many there are and how many visits it takes" },
      { item: "Exclusion (sealing entry points)", range: "$300 – $1,500+", note: "Vents, roof openings, deck and shed skirts" },
      { item: "Dead animal removal", range: "$150 – $400", note: "Depends on access and cleanup needed" },
      { item: "Attic cleanout and sanitation", range: "$500 – $3,000+", note: "Only if droppings, latrines or nesting contaminated the attic" },
    ],
    extraFaqs: [
      {
        question: "Can you relocate the raccoon or skunk somewhere else?",
        answer: "No. California does not allow trapped raccoons, skunks or opossums to be relocated and released in another area. We trap and remove the animal humanely under California Department of Fish and Wildlife rules.",
      },
      {
        question: "Do you have a license to trap wildlife?",
        answer: "Yes. Yobani Arreola holds a California Department of Fish and Wildlife trapping license, TP-10962, along with Structural Pest Control Board operator license OPR 14866. A pest control license alone does not cover trapping raccoons, skunks, opossums or squirrels for hire.",
      },
      {
        question: "What if there are babies in the attic or under the house?",
        answer: "Tell us when you call. Raccoons, skunks, opossums and squirrels all raise young in spring and summer. We check for young before closing any opening, so no animals are sealed inside.",
      },
      {
        question: "How much does raccoon or skunk removal cost?",
        answer: "Wildlife trapping typically runs $250 to $600, depending on the animal, the number of animals and the number of visits. Sealing the entry and any cleanup are quoted separately. The exact price comes after the free inspection.",
      },
      {
        question: "Do you remove wildlife in Los Angeles County?",
        answer: "Yes, in selected southeast Los Angeles County cities as well as Orange County. The same published price ranges apply.",
      },
    ],
    cityLinks: [
      { href: "/areas-we-serve/orange", anchor: "raccoon removal in Orange" },
      { href: "/areas-we-serve/tustin", anchor: "wildlife trapping in Tustin" },
      { href: "/areas-we-serve/irvine", anchor: "skunk removal in Irvine" },
      { href: "/areas-we-serve/yorba-linda", anchor: "raccoon and opossum removal in Yorba Linda" },
      { href: "/areas-we-serve/mission-viejo", anchor: "wildlife removal in Mission Viejo" },
      { href: "/areas-we-serve/laguna-niguel", anchor: "raccoon removal in Laguna Niguel" },
      { href: "/areas-we-serve/fullerton", anchor: "skunk and opossum removal in Fullerton" },
      { href: "/areas-we-serve/anaheim", anchor: "wildlife trapping in Anaheim" },
      { href: "/areas-we-serve/huntington-beach", anchor: "opossum removal in Huntington Beach" },
      { href: "/areas-we-serve/costa-mesa", anchor: "squirrel removal in Costa Mesa" },
    ],
    related: [
      { href: "/pests/raccoons", anchor: "Raccoons" },
      { href: "/pests/opossums", anchor: "Opossums" },
      { href: "/pests/skunks", anchor: "Skunks" },
      { href: "/pests/squirrels", anchor: "Squirrels" },
      { href: "/blog/raccoons-in-orange-county-prevention-and-removal", anchor: "Raccoons in Orange County: prevention and removal" },
      { href: "/blog/skunk-smell-under-house-orange-county", anchor: "Skunk smell under the house" },
      { href: "/services/dead-animal-removal", anchor: "Dead animal removal" },
      { href: "/services/attic-cleanout", anchor: "Attic cleanout after wildlife" },
    ],
    updated: "2026-12-08",
  },
];

export const getServiceContentMoney = (slug: string) => SERVICE_CONTENT_MONEY.find((s) => s.slug === slug);
