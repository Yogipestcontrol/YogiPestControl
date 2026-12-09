import type { PestData } from "./pests";

// Skunk entry for the pest library (/pests/skunks). Merge into pestsData in pests.ts,
// add "skunks" to the Wildlife group in src/app/pests/page.tsx, and add an image to
// src/lib/pest-images.ts once /images/pests/skunk.jpg exists.
export const SKUNK_PEST: PestData = {
  slug: "skunks",
  commonName: "Skunks",
  scientificName: "Mephitis mephitis",
  description:
    "The skunk Orange County and southeast LA County homeowners run into is almost always the striped skunk. Skunks forage at night for grubs, insects, fallen fruit and pet food, and they den at ground level: under raised foundations, decks, porches, stoops and sheds. Most calls start with the smell, either spray that drifts into the house through foundation vents or a steady musky odor from a den under the floor. Skunks do not climb well, so they get in through broken crawlspace vent screens, gaps under slabs and loose soil they can dig under. In California, skunks are one of the main wildlife carriers of rabies, and a trapped skunk cannot legally be relocated and released somewhere else. The fix is to trap and remove the skunk, check for young, then seal the opening with heavy mesh so another one cannot move into the same spot.",
  identification: [
    "Black fur with two white stripes running down the back from a white patch on the head",
    "About the size of a house cat, with a long bushy black and white tail",
    "Small cone-shaped holes in lawns and planters where it dug for grubs overnight",
    "A burrow or worn path under a deck, stoop, shed or crawlspace vent",
    "Musky spray odor that is strongest in the evening and early morning, or a steady odor from under the floor",
  ],
  lifecycle:
    "Striped skunks mate in late winter and have one litter a year, usually four to six kits born in late spring. The kits stay in the den for several weeks, then follow their mother out at night to forage before leaving on their own in late summer. That spring and early summer window is when a den under a house most often holds young, which is why the opening should never be sealed until the den has been checked.",
  risks: [
    "One of the main rabies carriers in California; never handle a skunk or one that acts sick or unafraid",
    "Spray odor that soaks into soil, wood and crawlspace insulation and drifts into the house",
    "A skunk sealed under the house can die there, leaving a dead-animal odor problem",
    "Pets that corner a skunk under a deck get sprayed and can be bitten",
  ],
  imageUrl: "/images/pests/skunk.jpg",
  relatedServiceSlug: "wildlife-trapping",
};
