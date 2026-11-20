import type { Metadata } from "next";
import Link from "next/link";
import Cover from "../Cover";
import { ISSUE, COVERS } from "../covers";
import { FONT_CSS, COVER_CSS, GALLERY_CSS } from "../styles";

// /monthly/covers: every cover variant side by side, for choosing. Not linked from the site.
// Edit app/monthly/covers.ts to change photos and lines.

export const metadata: Metadata = {
  title: { absolute: "Cover variants, Purcell Ventures Monthly" },
  robots: { index: false, follow: false },
};

export default function CoverGallery() {
  return (
    <main className="mg">
      <style dangerouslySetInnerHTML={{ __html: FONT_CSS + COVER_CSS + GALLERY_CSS }} />
      <div className="ui-wrap">
        <h1>Cover variants for Issue {ISSUE.number}</h1>
        <p>
          {COVERS.length} covers built from app/monthly/covers.ts. The issue uses &ldquo;{ISSUE.coverId}&rdquo;. Each one opens on
          its own at full size.
        </p>
        <div className="mg-grid">
          {COVERS.map((c) => (
            <figure key={c.id} style={{ margin: 0 }}>
              <Cover c={c} />
              <figcaption className="mg-note">
                <Link href={`/monthly/covers/${c.id}`}>{c.id}</Link>. {c.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </main>
  );
}
