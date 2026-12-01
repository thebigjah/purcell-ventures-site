import type { Metadata } from "next";
import Cover from "../../Cover";
import { ISSUE, COVERS, coverById } from "../../covers";
import { FONT_CSS, COVER_CSS, GALLERY_CSS } from "../../styles";

// /monthly/covers/og: the 1200x630 share card, built from the issue cover. The render
// script screenshots it to public/monthly/og-issue-<n>.png, which the OpenGraph and
// Twitter tags point at. Re-render after changing the cover photo or lines.

export const metadata: Metadata = { robots: { index: false, follow: false } };

const OG_CSS = `
.og { position: fixed; inset: 0; z-index: 2147483647; background: #07060a; display: grid; place-items: center; }
.og__card { width: 1200px; height: 630px; display: grid; grid-template-columns: 472px 1fr; background: #07060a; color: #f4efe4; }
.og__cover .mc { width: 472px; }
.og__text { padding: 64px 64px 56px; display: flex; flex-direction: column; }
.og__house { font: 700 18px/1 var(--font-body); letter-spacing: 0.34em; text-transform: uppercase; }
.og__name { font: 800 84px/0.92 "Panchang", var(--font-display); text-transform: uppercase; letter-spacing: -0.015em; margin: 14px 0 18px; }
.og__issue { font: 500 17px/1.3 var(--font-body); letter-spacing: 0.14em; text-transform: uppercase; color: #e3bd6a; padding-top: 14px; margin-top: 16px; border-top: 2px solid #f4efe4; }
.og__head { font: 700 52px/1.06 "Zodiak", var(--font-display); margin-top: auto; text-wrap: balance; }
.og__by { font: 500 21px/1.3 var(--font-body); color: #d9d0bc; margin-top: 16px; }
`;

export default function OgCard() {
  const c = coverById(ISSUE.coverId) ?? COVERS[0];
  return (
    <main className="og">
      <style dangerouslySetInnerHTML={{ __html: FONT_CSS + COVER_CSS + GALLERY_CSS + OG_CSS }} />
      <div className="og__card">
        <div className="og__cover"><Cover c={c} priority /></div>
        <div className="og__text">
          <span className="og__house">Purcell Ventures Monthly</span>
          <span className="og__issue">Issue {ISSUE.number}, {ISSUE.dateLine}</span>
          <span className="og__head">Red Pencil, Rufus Rideshare and the AI team behind fourteen papers</span>
          <span className="og__by">Edited by Elijah Purcell</span>
        </div>
      </div>
    </main>
  );
}
