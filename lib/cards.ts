// Every NFC contact card, one entry per person.
//
// Three things read this list:
//   /c/<slug>               the web card, for Android and any phone without the App Clip
//   /c/<slug>/contact.vcf   the vCard file that page saves
//   /c/<slug>/contact.json  what the PV Card App Clip (~/pv-card) reads on an iPhone
//
// To add someone: add an entry, put a square photo at public/c/<slug>/photo.jpg, deploy,
// then write https://purcellventures.co/c/<slug> to their tag. No App Store update.
// Elijah's original tags say purcellventures.co/card, which the App Clip maps to "elijah".

export type Labeled = { label: string; value: string };

export type Card = {
  slug: string;
  givenName: string;
  familyName: string;
  organization?: string;
  jobTitle?: string;
  phones: Labeled[];
  emails: Labeled[];
  urls: Labeled[];
  address?: { street?: string; city?: string; state?: string; postalCode?: string; country?: string };
  /** Path under public/, square, at least 400 px. */
  photo?: string;
  /** The number "Text" opens. */
  textNumber?: string;
  /** The site the card links to after saving. */
  website?: string;
  /** Button colour on the web card and in the App Clip. */
  accent?: string;
  /** Company look for the web card, a key of THEMES. Cards without one use the default. */
  theme?: keyof typeof THEMES;
};

// One look per company, so a client's card reads as theirs and not as Purcell Ventures.
// Everyone at the same company shares the entry.
export type Theme = {
  bg: string;
  fg: string;
  muted: string;
  rule: string;
  /** Web card button colour. Overrides the card's accent, which the App Clip keeps using. */
  accent?: string;
  /** Logo shown above the photo, path under public/. */
  logo?: string;
  logoAlt?: string;
  /** Stylesheet for the fonts below, e.g. Google Fonts. */
  fontsHref?: string;
  displayFont?: string;
  bodyFont?: string;
  /** Corner radius for the photo and button. 0 = square. */
  radius?: number;
  /** Square photo instead of a circle. */
  squarePhoto?: boolean;
  /** Company links shown under the company name on the web card. */
  links?: { label: string; detail?: string; href: string; action: string }[];
  footer?: string;
};

export const THEMES = {
  // Colours, fonts and logo from iqinstalls.com.
  "iq-installs": {
    bg: "#0F2A4A",
    fg: "#F4F8FB",
    muted: "#A9C7DF",
    rule: "#1E3A5F",
    accent: "#90B8D8",
    logo: "/c/iq-installs/logo.png",
    logoAlt: "IQ Installs, Floors and Gutters",
    fontsHref: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600&family=Nunito:wght@400;600;700&display=swap",
    displayFont: "'Playfair Display', Georgia, serif",
    bodyFont: "Nunito, ui-sans-serif, -apple-system, 'Segoe UI', Roboto, sans-serif",
    radius: 0,
    squarePhoto: true,
    links: [
      { label: "Book a free estimate", detail: "Pick a time on the website", href: "https://iqinstalls.com/#booking", action: "book" },
      { label: "Flooring", detail: "LVP, hardwood, engineered, refinishing", href: "https://iqinstalls.com/#services", action: "see" },
      { label: "Gutters", detail: "Installation and what it costs", href: "https://iqinstalls.com/gutter-installation-cost-atlanta/", action: "see" },
    ],
    footer: "Acworth, Kennesaw, Marietta and metro Atlanta. Licensed and insured.",
  },
} satisfies Record<string, Theme>;

export const CARDS: Card[] = [
  {
    slug: "elijah",
    givenName: "Elijah",
    familyName: "Purcell",
    organization: "Purcell Ventures LLC",
    jobTitle: "Founder/CEO",
    phones: [
      { label: "mobile", value: "+17702805319" },
      { label: "work", value: "+12054627839" },
    ],
    emails: [
      { label: "home", value: "elijahpurcell@gmail.com" },
      { label: "work", value: "elijah@purcellventures.co" },
    ],
    urls: [
      { label: "homepage", value: "https://purcellventures.co" },
      { label: "LinkedIn", value: "https://www.linkedin.com/in/theelijahpurcell" },
      { label: "GitHub", value: "https://github.com/thebigjah" },
      { label: "Instagram", value: "https://instagram.com/theelijahpurcell" },
    ],
    photo: "/c/elijah/photo.jpg",
    textNumber: "+17702805319",
    website: "https://purcellventures.co",
    accent: "#b8901f",
  },
  {
    slug: "brent",
    givenName: "Brent",
    familyName: "Purcell",
    organization: "IQ Installs",
    jobTitle: "Owner",
    phones: [{ label: "work", value: "+14702232206" }],
    emails: [{ label: "work", value: "brent@iqinstalls.com" }],
    urls: [
      { label: "homepage", value: "https://iqinstalls.com" },
      { label: "LinkedIn", value: "https://www.linkedin.com/in/brentpurcell/" },
      { label: "IQ Installs Instagram", value: "https://www.instagram.com/iqinstalls/" },
      { label: "IQ Installs Facebook", value: "https://www.facebook.com/profile.php?id=61591252531405" },
      { label: "IQ Installs LinkedIn", value: "https://www.linkedin.com/company/iq-installs/" },
      { label: "Google reviews", value: "https://g.page/r/CdoR5j1hEiToEBM" },
    ],
    address: { city: "Acworth", state: "GA", country: "USA" },
    photo: "/c/brent/photo.jpg",
    textNumber: "+14702232206",
    website: "https://iqinstalls.com",
    accent: "#1a5fa8",
    theme: "iq-installs",
  },
  {
    slug: "ann",
    givenName: "Ann",
    familyName: "Purcell",
    organization: "IQ Installs",
    phones: [{ label: "work", value: "+14702232206" }],
    emails: [{ label: "work", value: "sales@iqinstalls.com" }],
    urls: [
      { label: "homepage", value: "https://iqinstalls.com" },
      { label: "LinkedIn", value: "https://www.linkedin.com/in/ann-purcell-7a28191b2/" },
      { label: "IQ Installs Instagram", value: "https://www.instagram.com/iqinstalls/" },
      { label: "IQ Installs Facebook", value: "https://www.facebook.com/profile.php?id=61591252531405" },
      { label: "IQ Installs LinkedIn", value: "https://www.linkedin.com/company/iq-installs/" },
      { label: "Google reviews", value: "https://g.page/r/CdoR5j1hEiToEBM" },
    ],
    address: { city: "Acworth", state: "GA", country: "USA" },
    photo: "/c/ann/photo.jpg",
    textNumber: "+14702232206",
    website: "https://iqinstalls.com",
    accent: "#1a5fa8",
    theme: "iq-installs",
  },
];

export function getCard(slug: string): Card | undefined {
  return CARDS.find((c) => c.slug === slug);
}

export function fullName(c: Card) {
  return `${c.givenName} ${c.familyName}`.trim();
}

// vCard 3.0, the version iOS, Android and Outlook all import. Lines fold at 75 octets
// and end in CRLF, per RFC 2426, or some Android contact apps drop the photo.
function esc(s: string) {
  return s.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/([,;])/g, "\\$1");
}

function fold(line: string) {
  const out: string[] = [];
  let rest = line;
  out.push(rest.slice(0, 75));
  rest = rest.slice(75);
  while (rest.length) {
    out.push(" " + rest.slice(0, 74));
    rest = rest.slice(74);
  }
  return out.join("\r\n");
}

const PHONE_TYPE: Record<string, string> = { mobile: "CELL", cell: "CELL", work: "WORK", home: "HOME", main: "MAIN" };
const EMAIL_TYPE: Record<string, string> = { work: "WORK", home: "HOME" };

export function toVCard(c: Card, photoBase64?: string) {
  const L: string[] = ["BEGIN:VCARD", "VERSION:3.0"];
  L.push(`N:${esc(c.familyName)};${esc(c.givenName)};;;`);
  L.push(`FN:${esc(fullName(c))}`);
  if (c.organization) L.push(`ORG:${esc(c.organization)}`);
  if (c.jobTitle) L.push(`TITLE:${esc(c.jobTitle)}`);
  c.phones.forEach((p, i) => {
    const t = PHONE_TYPE[p.label.toLowerCase()] ?? "VOICE";
    L.push(`TEL;TYPE=${t},VOICE${i === 0 ? ";TYPE=pref" : ""}:${p.value}`);
  });
  c.emails.forEach((e, i) => {
    const t = EMAIL_TYPE[e.label.toLowerCase()];
    L.push(`EMAIL;TYPE=INTERNET${t ? "," + t : ""}${i === 0 ? ";TYPE=pref" : ""}:${e.value}`);
  });
  let item = 0;
  for (const u of c.urls) {
    if (u.label === "homepage") L.push(`URL:${u.value}`);
    else {
      item += 1;
      L.push(`item${item}.URL:${u.value}`, `item${item}.X-ABLabel:${esc(u.label)}`);
    }
  }
  if (c.address) {
    const a = c.address;
    L.push(`ADR;TYPE=WORK:;;${esc(a.street ?? "")};${esc(a.city ?? "")};${esc(a.state ?? "")};${esc(a.postalCode ?? "")};${esc(a.country ?? "")}`);
  }
  if (photoBase64) L.push(`PHOTO;ENCODING=b;TYPE=JPEG:${photoBase64}`);
  L.push("END:VCARD");
  return L.map(fold).join("\r\n") + "\r\n";
}
