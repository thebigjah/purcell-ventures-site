// PURCELL VENTURES MONTHLY: THE COVER FILE.
//
// Everything on a cover comes from this file. To make a new cover:
//   1. Put the photo in public/monthly/photos/ (approved portraits only).
//   2. Copy one entry in COVERS, give it a new id, and change photo, alt, photoPosition,
//      layout, colours, lead and lines.
//   3. Open /monthly/covers to see every cover side by side, or /monthly/covers/<id> to see
//      one cover filling the window (that page is what the PNG renderer screenshots).
//   4. To make it the cover of the issue, set ISSUE.coverId to its id.
//
// Layouts (the masthead and the type move, the photo always fills the cover):
//   crown    masthead across the top, lines down the left, lead at the bottom
//   spine    masthead runs up the left edge, lead in the top right, lines at the bottom
//   footing  masthead along the bottom, lead and lines stacked in the top left
//   frame    paper border, masthead on the paper, photo inset, lead and lines under it
//   banner   solid colour band across the top with the masthead, lead and lines at the bottom
//
// photoPosition is CSS object-position: "50% 30%" keeps the point 50% across and 30% down
// in view when the layout crops the photo. Only "frame" crops much, the others are 3:4 like
// the photos.
//
// Cover copy follows the house writing rules: every line must match a piece in the issue,
// no slogans, no em dashes or semicolons.

export type CoverLayout = "crown" | "spine" | "footing" | "frame" | "banner";

export interface CoverLine {
  kicker: string;
  text: string;
}

export interface CoverVariant {
  id: string;
  /** A note for choosing between covers. Never shown on the cover itself. */
  label: string;
  photo: string;
  alt: string;
  photoPosition: string;
  layout: CoverLayout;
  /** Masthead and cover line colour. */
  ink: string;
  /** Kicker colour. */
  accent: string;
  /** Ground colour for the frame border and the banner band. */
  paper?: string;
  lead: CoverLine;
  lines: CoverLine[];
}

export const ISSUE = {
  number: 1,
  slug: "2026-12",
  dateLine: "November and December 2026",
  coverId: "doorway",
};

// The lines for Issue 1. Each one points at a piece in app/monthly/2026-12/page.tsx.
const L = {
  letter: { kicker: "From the founder", text: "Nineteen months of Purcell Ventures" },
  redPencil: { kicker: "Red Pencil", text: "An editor that finds the habits of AI writing" },
  rufus: { kicker: "Rufus Rideshare", text: "A student ride app, now on the App Store" },
  press: { kicker: "The Press", text: "Fourteen papers and the AI desk that writes them" },
  agents: { kicker: "AI agents", text: "The small business jobs that suit one" },
};

export const COVERS: CoverVariant[] = [
  {
    id: "doorway",
    label: "Crown. Black and white doorway, masthead over the ceiling.",
    photo: "/monthly/photos/112-doorway.jpg",
    alt: "Elijah Purcell in a dark hallway with daylight behind him, in black and white",
    photoPosition: "50% 50%",
    layout: "crown",
    ink: "#f4efe4",
    accent: "#e3bd6a",
    lead: L.letter,
    lines: [L.redPencil, L.rufus, L.press],
  },
  {
    id: "stairs",
    label: "Spine. Low angle on stone stairs, masthead up the left edge.",
    photo: "/monthly/photos/133-stairs.jpg",
    alt: "Elijah Purcell in a long black coat at the top of stone stairs under a cloudy sky",
    photoPosition: "50% 50%",
    layout: "spine",
    ink: "#f4efe4",
    accent: "#f0c879",
    lead: L.redPencil,
    lines: [L.rufus, L.press, L.agents],
  },
  {
    id: "fog",
    label: "Footing. Black and white fog under a spotlight, masthead along the bottom.",
    photo: "/monthly/photos/119-fog.jpg",
    alt: "Elijah Purcell in fog under a single beam of light, in black and white",
    photoPosition: "50% 50%",
    layout: "footing",
    ink: "#f4efe4",
    accent: "#e3bd6a",
    lead: L.press,
    lines: [L.redPencil, L.rufus, L.agents],
  },
  {
    id: "street",
    label: "Frame. Wet street at night, inset on a paper border.",
    photo: "/monthly/photos/124-street.jpg",
    alt: "Elijah Purcell on a wet city street at night under a streetlamp",
    photoPosition: "50% 42%",
    layout: "frame",
    ink: "#16120d",
    accent: "#7a5216",
    paper: "#efe8d8",
    lead: L.rufus,
    lines: [L.redPencil, L.press, L.agents],
  },
  {
    id: "haze",
    label: "Banner. Low angle at dusk, masthead reversed out of a gold band.",
    photo: "/monthly/photos/106-haze.jpg",
    alt: "Elijah Purcell at dusk on a street, seen from a low angle with haze behind him",
    photoPosition: "50% 100%",
    layout: "banner",
    ink: "#f4efe4",
    accent: "#f0c879",
    paper: "#c0913a",
    lead: L.agents,
    lines: [L.redPencil, L.rufus, L.press],
  },
];

export function coverById(id: string): CoverVariant | undefined {
  return COVERS.find((c) => c.id === id);
}
