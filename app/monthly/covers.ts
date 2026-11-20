// PURCELL VENTURES MONTHLY: THE COVER FILE.
//
// Everything on a cover comes from this file. To make a new cover:
//   1. Put the photo in public/monthly/photos/ (approved portraits only).
//   2. Copy one entry in COVERS, give it a new id, and change photo, alt, photoPosition,
//      layout, colours, scrim, lead and lines.
//   3. Open /monthly/covers to see every cover side by side, or /monthly/covers/<id> to see
//      one cover filling the window (that page is what the PNG renderer screenshots).
//   4. To make it the cover of the issue, set ISSUE.coverId to its id.
//   5. Re-render: scripts/render-monthly-covers.sh <out-dir> http://localhost:3000
//      (SCALE=2 for 2160x2880 PNGs). It also rewrites the share card
//      public/monthly/og-issue-<n>.png from the issue cover, so commit that file too.
//
// SWAPPING IN A NEW PHOTO (the Soul ID regenerations): any size and aspect works, because
// the photo fills the cover with object-fit: cover. Best results:
//   - 3:4 portrait (the cover is 3:4), at least 1620x2160, ideally 2048 tall or more.
//     A 2K JPEG exported around quality 82 lands near 0.5 to 1 MB.
//   - Keep the same filename to swap in place, or point `photo` at the new file.
//   - Set photoPosition to the face if the new crop moves it, then check the scrim: a
//     brighter background needs higher scrim numbers where the cover lines sit.
//
// Layouts (the masthead and the type move, the photo always fills the cover):
//   crown    masthead across the top, lines down the left, lead at the bottom
//   base     masthead across the top, lead and a row of three lines along the bottom
//   spine    masthead runs up the left edge, lead in the top right, lines at the bottom
//   footing  masthead along the bottom, lead and lines stacked in the top left
//   frame    paper border, masthead on the paper, photo inset, lead and lines under it
//   banner   solid colour band across the top with the masthead, lead and lines at the bottom
//
// scrim darkens the photo under the type, 0 (none) to 1 (black), at each edge. Each layout
// has defaults, and any number set here overrides that edge. photoFilter is a CSS filter
// for the whole photo, such as "brightness(0.9) contrast(1.1)".
//
// Cover copy follows the house writing rules: every line must match a piece in the issue,
// no em dashes or semicolons.

export type CoverLayout = "crown" | "base" | "spine" | "footing" | "frame" | "banner";

export interface CoverScrim {
  top?: number;
  right?: number;
  bottom?: number;
  left?: number;
}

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
  scrim?: CoverScrim;
  photoFilter?: string;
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
  letter: { kicker: "From the founder", text: "Elijah Purcell, nineteen months in" },
  redPencil: { kicker: "Red Pencil", text: "The editor that hunts the tells of AI writing" },
  rufus: { kicker: "Rufus Rideshare", text: "From one student\u2019s request to the App Store" },
  press: { kicker: "The Press", text: "Fourteen papers and the AI desk that writes them" },
  agents: { kicker: "AI agents", text: "The first job to hand one" },
};

export const COVERS: CoverVariant[] = [
  {
    id: "doorway",
    label: "Crown, the issue cover. Doorway, lines down the darkened left wall.",
    photo: "/monthly/photos/112-doorway.jpg",
    alt: "Elijah Purcell in a dark hallway with daylight behind him, in black and white",
    photoPosition: "50% 50%",
    layout: "crown",
    ink: "#f6f1e6",
    accent: "#f0c879",
    scrim: { top: 0.62, left: 0.86, bottom: 0.9 },
    photoFilter: "contrast(1.04)",
    lead: L.letter,
    lines: [L.redPencil, L.rufus, L.press],
  },
  {
    id: "doorway-base",
    label: "Base. Doorway, lead and a row of three lines across the dark coat at the bottom.",
    photo: "/monthly/photos/112-doorway.jpg",
    alt: "Elijah Purcell in a dark hallway with daylight behind him, in black and white",
    photoPosition: "50% 30%",
    layout: "base",
    ink: "#f6f1e6",
    accent: "#f0c879",
    scrim: { top: 0.62, bottom: 0.94 },
    photoFilter: "contrast(1.04)",
    lead: L.letter,
    lines: [L.redPencil, L.rufus, L.press],
  },
  {
    id: "doorway-frame",
    label: "Frame. Doorway inset on a paper border, every line printed on paper.",
    photo: "/monthly/photos/112-doorway.jpg",
    alt: "Elijah Purcell in a dark hallway with daylight behind him, in black and white",
    photoPosition: "50% 34%",
    layout: "frame",
    ink: "#16120d",
    accent: "#7a5216",
    paper: "#efe8d8",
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
