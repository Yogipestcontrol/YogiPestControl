/**
 * Real job stories from Yobani's own work orders.
 *
 * Rules for this file:
 * - Only write what the job record and the photos actually show. No invented
 *   numbers, cities, timelines or results.
 * - `city` only when the job record shows it. Never a street, address or name.
 * - Every story starts as `published: false`. Flip it to true only after the
 *   owner approves the text and the photos, and only after the approved photos
 *   are copied into public/jobs/<slug>/ (tests check that the files exist).
 * - Photos come from the review folder outside the repo (job-stories-review/),
 *   where they were resized, stripped of EXIF and checked for anything private.
 */

export type JobStoryPhoto = {
  /** Path under public/, e.g. /jobs/<slug>/01.jpg */
  src: string;
  alt: string;
  caption: string;
  /** Marks the pair shown side by side at the top of the story. */
  role?: "before" | "after";
};

export type JobStory = {
  slug: string;
  title: string;
  /** Only if the job record shows it. */
  city?: string;
  /** Service slug from servicesData; drives the booking link and which service page shows it. */
  service: string;
  /** Other service pages this story should also appear on. */
  alsoServices?: string[];
  /** YYYY-MM of the job. */
  month: string;
  problem: string;
  whatWeFound: string;
  whatWeDid: string[];
  result: string;
  photos: JobStoryPhoto[];
  published: boolean;
};

export const jobStories: JobStory[] = [
  {
    slug: "tile-roof-vents-and-eaves-tustin",
    title: "Closing up a tile roof after raccoon droppings turned up",
    city: "Tustin",
    service: "exclusion-repairs",
    alsoServices: ["wildlife-trapping"],
    month: "2026-09",
    problem:
      "Raccoon droppings were found on the roof of this tile-roof home, and animals had several ways to get into the roof.",
    whatWeFound:
      "On the inspection, Yobani found four T-vents on the roof with no steel mesh over them, two corner eaves that were open, one oval vent that needed new mesh, and two chimneys with no caps.",
    whatWeDid: [
      "Picked up the raccoon droppings from the roof tiles.",
      "Capped the four T-vents with steel mesh, fastened with screws.",
      "Closed off the two open corner eaves.",
      "Put new steel mesh on the oval vent.",
      "Came back the next day to install the two chimney caps, which had been on back order.",
    ],
    result:
      "Every repair on the estimate was finished over two visits. The vents, eaves and chimneys that were open on the inspection are now closed.",
    photos: [
      {
        src: "/jobs/tile-roof-vents-and-eaves-tustin/01-droppings-on-tile-roof.jpg",
        alt: "Dustpan full of raccoon droppings picked up from a concrete tile roof",
        caption: "Raccoon droppings picked up from the roof tiles.",
        role: "before",
      },
      {
        src: "/jobs/tile-roof-vents-and-eaves-tustin/05-roof-vent-mesh.jpg",
        alt: "Roof vent on a tile roof with steel mesh screwed over the opening",
        caption: "A roof vent after it was capped with steel mesh.",
        role: "after",
      },
      {
        src: "/jobs/tile-roof-vents-and-eaves-tustin/02-corner-eave-mesh.jpg",
        alt: "Corner eave on a tile roof with steel mesh covering the gap",
        caption: "One of the corner eaves, closed off.",
      },
      {
        src: "/jobs/tile-roof-vents-and-eaves-tustin/06-roof-vents-mesh-pair.jpg",
        alt: "Two roof vents on a tile roof, both covered with steel mesh",
        caption: "Two of the T-vents, both capped.",
      },
    ],
    published: false,
  },
  {
    slug: "attic-cleanout-capistrano-beach",
    title: "Sealing a house, trapping the rats, then cleaning out the attic",
    city: "Capistrano Beach",
    service: "attic-cleanout",
    alsoServices: ["rodent-control", "exclusion-repairs"],
    month: "2026-09",
    problem:
      "Rodents had been getting into this home, and the attic insulation was full of droppings.",
    whatWeFound:
      "The inspection turned up entry points all over the house: three holes under the cabinets, two holes in a room, a hole in the garage drywall near the dryer, gaps on both sides of the chimney, an opening where the AC line runs into the house, two lower vents with no mesh, a gap at a top corner of the house, an open dryer vent and T-vent on the roof, and no chimney cap.",
    whatWeDid: [
      "Sealed the entry points on the estimate, mostly with steel mesh, and set traps in the attic, the garage and the home.",
      "Installed the chimney cap on the next visit and checked the traps.",
      "Checked the traps again on a later visit. No activity on the traps either time.",
      "Came back for the cleanout: removed all the old insulation and vacuumed up the droppings.",
      "Disinfected the attic and the inside of the home.",
      "Blew in new insulation across the attic.",
    ],
    result:
      "The openings were sealed first and the traps came up empty on two checks before the cleanout. The attic now has clean, new insulation, and the sealing work is covered by our one-year warranty.",
    photos: [
      {
        src: "/jobs/attic-cleanout-capistrano-beach/01-debris-vacuumed-from-attic.jpg",
        alt: "Vacuum canister filled with droppings and dirty insulation removed from an attic",
        caption: "Some of what came out of the attic: droppings and old insulation.",
        role: "before",
      },
      {
        src: "/jobs/attic-cleanout-capistrano-beach/04-new-insulation-3.jpg",
        alt: "Attic with a fresh, even layer of new blown-in insulation",
        caption: "The same attic after the cleanout, with new blown-in insulation.",
        role: "after",
      },
      {
        src: "/jobs/attic-cleanout-capistrano-beach/02-new-insulation-1.jpg",
        alt: "New blown-in insulation around attic framing and ducts",
        caption: "New insulation around the framing and ducts.",
      },
    ],
    published: false,
  },
  {
    slug: "skunk-in-crawlspace-anaheim",
    title: "A dead skunk in the crawlspace, and the vents that needed closing",
    city: "Anaheim",
    service: "dead-animal-removal",
    alsoServices: ["exclusion-repairs", "wildlife-trapping"],
    month: "2026-08",
    problem: "A skunk had died in the crawlspace under this house.",
    whatWeFound:
      "The dead skunk was in the crawlspace, and three of the lower perimeter vents (the screened openings near the ground that let air under the house) needed new steel mesh.",
    whatWeDid: [
      "Removed the dead skunk from the crawlspace.",
      "Sterilized the crawlspace to cut down on the odor and bacteria left behind.",
      "Sealed the three lower perimeter vents with new steel mesh.",
      "Set a humane cage trap on the property the next day.",
      "Came back to pick up skunks caught in the cage. Three were taken off the property between September and October.",
    ],
    result:
      "The crawlspace was cleaned and the three vents were closed with new mesh. We let the homeowner know some smell can linger for a while after the treatment while it does its work.",
    photos: [
      {
        src: "/jobs/skunk-in-crawlspace-anaheim/01-crawlspace-dig-hole.jpg",
        alt: "Flashlight view of the dirt in a crawlspace under a house",
        caption: "Inside the crawlspace under the house.",
        role: "before",
      },
      {
        src: "/jobs/skunk-in-crawlspace-anaheim/03-lower-vent-mesh-brick.jpg",
        alt: "Lower perimeter vent in a brick wall covered with new steel mesh",
        caption: "One of the three lower vents with new steel mesh.",
        role: "after",
      },
      {
        src: "/jobs/skunk-in-crawlspace-anaheim/05-lower-vent-mesh-meter.jpg",
        alt: "Lower vent in a stucco wall with new steel mesh fastened over it",
        caption: "Another lower vent, meshed and fastened.",
      },
    ],
    published: false,
  },
];

export function publishedJobStories(): JobStory[] {
  return jobStories.filter((s) => s.published);
}

export function getPublishedJobStory(slug: string): JobStory | undefined {
  return publishedJobStories().find((s) => s.slug === slug);
}

/** Published stories for a service page: the story's main service or any of its alsoServices. */
export function publishedJobStoriesForService(serviceSlug: string): JobStory[] {
  return publishedJobStories().filter(
    (s) => s.service === serviceSlug || (s.alsoServices ?? []).includes(serviceSlug),
  );
}

/** "2026-09" -> "September 2026" */
export function jobMonthLabel(month: string): string {
  const [y, m] = month.split("-").map(Number);
  const names = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];
  return `${names[m - 1] ?? ""} ${y}`.trim();
}
