// Structured data for Purcell Ventures Monthly.
//
// The company and Elijah are declared once, site-wide, in app/layout.tsx under the @ids
// below. These nodes point at those @ids, and the Person node repeats his sameAs list so
// the magazine pages carry the identity on their own. Keep PERSON_SAME_AS in step with
// the Person node in app/layout.tsx.
//
// The AI desk bylines (Wren Waverly, Silas Sutton, Sable Sinclair, Paige Pryor) are not
// people, so the schema never calls them Person. Their pieces name the Press's AI writing
// desk as author, with the byline as alternateName, and Elijah as editor.

import { ISSUE, COVERS, coverById } from "./covers";
import { MONTHLY_LIVE, ISSUE_1_PUBLISHED } from "./release";

export const SITE = "https://purcellventures.co";
export const ORG_ID = `${SITE}/#organization`;
export const PERSON_ID = "https://elijahpurcell.com/#person";
export const PERIODICAL_ID = `${SITE}/monthly#periodical`;
export const OG_IMAGE = `/monthly/og-issue-${ISSUE.number}.png`;

export const PERSON_SAME_AS = [
  "https://www.linkedin.com/in/theelijahpurcell",
  "https://github.com/thebigjah",
  "https://www.instagram.com/theelijahpurcell/",
  "https://elijahpurcell.com/",
  "https://www.crunchbase.com/person/elijah-purcell-b4eb",
  "https://orcid.org/0009-0000-7829-9258",
  "https://www.producthunt.com/@elijahpurcell",
  "https://www.kaggle.com/elijahpurcell",
  "https://medium.com/@elijahpurcell",
  "https://devpost.com/elijahpurcell",
  "https://wellfound.com/u/elijah-purcell",
];

const PERSON = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Elijah Purcell",
  jobTitle: "Founder/CEO",
  worksFor: { "@id": ORG_ID },
  url: "https://elijahpurcell.com/",
  sameAs: PERSON_SAME_AS,
};

const ORG = {
  "@type": "Organization",
  "@id": ORG_ID,
  name: "Purcell Ventures LLC",
  url: SITE,
  founder: { "@id": PERSON_ID },
};

const PERIODICAL = {
  "@type": "Periodical",
  "@id": PERIODICAL_ID,
  name: "Purcell Ventures Monthly",
  url: `${SITE}/monthly`,
  inLanguage: "en-US",
  publisher: { "@id": ORG_ID },
  editor: { "@id": PERSON_ID },
  founder: { "@id": PERSON_ID },
  about: [{ "@id": ORG_ID }, { "@id": PERSON_ID }],
};

export type PieceLD = { id: string; title: string; stand: string; by: string };

export function issueGraph(pieces: PieceLD[]) {
  const url = `${SITE}/monthly/${ISSUE.slug}`;
  const issueId = `${url}#issue`;
  const cover = coverById(ISSUE.coverId) ?? COVERS[0];
  const published = MONTHLY_LIVE ? { datePublished: ISSUE_1_PUBLISHED } : {};
  const articles = pieces.map((p) => ({
    "@type": "Article",
    "@id": `${url}#${p.id}`,
    url: `${url}#${p.id}`,
    headline: p.title,
    description: p.stand,
    isPartOf: { "@id": issueId },
    publisher: { "@id": ORG_ID },
    editor: { "@id": PERSON_ID },
    image: `${SITE}${OG_IMAGE}`,
    inLanguage: "en-US",
    ...published,
    author: p.by === "Elijah Purcell"
      ? { "@id": PERSON_ID }
      : {
          "@type": "Organization",
          name: "Purcell Ventures Press AI writing desk",
          alternateName: p.by,
          description: "Software agents that research and draft for Purcell Ventures Press. Elijah Purcell edits and approves every piece.",
          parentOrganization: { "@id": ORG_ID },
        },
  }));
  return {
    "@context": "https://schema.org",
    "@graph": [
      ORG,
      PERSON,
      PERIODICAL,
      {
        "@type": "PublicationIssue",
        "@id": issueId,
        url,
        name: `Purcell Ventures Monthly, Issue ${ISSUE.number}`,
        issueNumber: String(ISSUE.number),
        description: `${ISSUE.dateLine}.`,
        isPartOf: { "@id": PERIODICAL_ID },
        publisher: { "@id": ORG_ID },
        editor: { "@id": PERSON_ID },
        image: { "@type": "ImageObject", url: `${SITE}${cover.photo}`, caption: "Cover portrait: AI-generated from photographs of Elijah Purcell" },
        hasPart: articles.map((a) => ({ "@id": a["@id"] })),
        ...published,
      },
      ...articles,
    ],
  };
}

export function periodicalGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      ORG,
      PERSON,
      { ...PERIODICAL, hasPart: { "@id": `${SITE}/monthly/${ISSUE.slug}#issue` } },
    ],
  };
}
