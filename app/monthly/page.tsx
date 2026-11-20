import type { Metadata } from "next";
import Link from "next/link";
import Cover from "./Cover";
import { ISSUE, COVERS, coverById } from "./covers";
import { FONT_CSS, COVER_CSS, ISSUE_CSS } from "./styles";
import { MONTHLY_LIVE } from "./release";
import { periodicalGraph, OG_IMAGE } from "./seo";

// /monthly: every issue of Purcell Ventures Monthly, newest first. One issue so far.
// Indexing follows MONTHLY_LIVE in ./release.ts.

const TITLE = "Purcell Ventures Monthly: the magazine of Elijah Purcell's company";
const DESCRIPTION =
  "Purcell Ventures Monthly is the magazine of Purcell Ventures LLC, the AI and software company founded by Elijah Purcell. Issue 1: Red Pencil, Rufus Rideshare and Purcell Ventures Press.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/monthly" },
  robots: MONTHLY_LIVE ? { index: true, follow: true } : { index: false, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/monthly",
    type: "website",
    siteName: "Purcell Ventures",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Purcell Ventures Monthly, Issue 1 cover" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
};

export default function MonthlyIndex() {
  const cover = coverById(ISSUE.coverId) ?? COVERS[0];
  return (
    <main className="mi">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(periodicalGraph()) }} />
      <style dangerouslySetInnerHTML={{ __html: FONT_CSS + COVER_CSS + ISSUE_CSS }} />
      <section className="ui-wrap" aria-labelledby="monthly-title">
        <h1 id="monthly-title" className="mi-nameplate">Purcell Ventures Monthly</h1>
        <p className="mi-issue">The magazine of Purcell Ventures LLC, edited by Elijah Purcell.</p>
        <div className="mi-index">
          <Link className="mi-index__cover" href={`/monthly/${ISSUE.slug}`} aria-label={`Read Issue ${ISSUE.number}`}>
            <Cover c={cover} priority />
          </Link>
          <div>
            <p className="mi-kicker">Issue {ISSUE.number}, {ISSUE.dateLine}</p>
            <h2>Red Pencil, Rufus and fourteen papers</h2>
            <p className="mi-stand">
              The editor Purcell Ventures is building to catch AI writing, the company&apos;s first App Store release, the AI
              desk behind Purcell Ventures Press, and the first job to hand an AI agent.
            </p>
            <p><Link href={`/monthly/${ISSUE.slug}`}>Read Issue {ISSUE.number}</Link></p>
          </div>
        </div>
      </section>
    </main>
  );
}
