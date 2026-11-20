import type { Metadata } from "next";
import Link from "next/link";
import Cover from "./Cover";
import { ISSUE, COVERS, coverById } from "./covers";
import { FONT_CSS, COVER_CSS, ISSUE_CSS } from "./styles";

// /monthly: every issue of Purcell Ventures Monthly, newest first. One issue so far.
// noindex while Issue 1's founder's letter is still a draft (see LETTER_IS_DRAFT in 2026-12).

export const metadata: Metadata = {
  title: { absolute: "Purcell Ventures Monthly" },
  description: "The Purcell Ventures magazine, about the company's own work in AI systems, custom software and publishing.",
  alternates: { canonical: "/monthly" },
  robots: { index: false, follow: true },
};

export default function MonthlyIndex() {
  const cover = coverById(ISSUE.coverId) ?? COVERS[0];
  return (
    <main className="mi">
      <style dangerouslySetInnerHTML={{ __html: FONT_CSS + COVER_CSS + ISSUE_CSS }} />
      <section className="ui-wrap" aria-labelledby="monthly-title">
        <h1 id="monthly-title" className="mi-nameplate">Purcell Ventures Monthly</h1>
        <p className="mi-issue">The Purcell Ventures magazine, about the company&apos;s own work. Published by Purcell Ventures LLC.</p>
        <div className="mi-index">
          <Link className="mi-index__cover" href={`/monthly/${ISSUE.slug}`} aria-label={`Read Issue ${ISSUE.number}`}>
            <Cover c={cover} priority />
          </Link>
          <div>
            <p className="mi-kicker">Issue {ISSUE.number}, {ISSUE.dateLine}</p>
            <h2>Red Pencil, Rufus Rideshare, the Press and AI agents</h2>
            <p className="mi-stand">
              An editor that finds the habits of AI writing, the company&apos;s first App Store release, how fourteen papers get
              written, and the small business jobs that suit an AI agent.
            </p>
            <p><Link href={`/monthly/${ISSUE.slug}`}>Read Issue {ISSUE.number}</Link></p>
          </div>
        </div>
      </section>
    </main>
  );
}
