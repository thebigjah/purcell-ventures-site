import type { CSSProperties } from "react";
import { ISSUE, type CoverVariant } from "./covers";

// One cover. Every size inside it is in container units (cqw), so the same cover renders
// identically as a thumbnail, in the issue, and at full size for the PNG export.

export default function Cover({ c, priority = false }: { c: CoverVariant; priority?: boolean }) {
  const vars: Record<string, string | number> = {
    "--mc-ink": c.ink,
    "--mc-accent": c.accent,
    "--mc-paper": c.paper ?? "#0b0a09",
    "--mc-pos": c.photoPosition,
  };
  if (c.photoFilter) vars["--mc-filter"] = c.photoFilter;
  // Only the edges a cover sets override its layout's scrim defaults.
  for (const edge of ["top", "right", "bottom", "left"] as const) {
    const v = c.scrim?.[edge];
    if (v !== undefined) vars[`--s-${edge}`] = v;
  }

  return (
    <figure className={`mc mc--${c.layout}`} style={vars as CSSProperties} aria-label={`Cover of Purcell Ventures Monthly, Issue ${ISSUE.number}`}>
      <div className="mc__photo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={c.photo} alt={c.alt} loading={priority ? "eager" : "lazy"} decoding="async" />
      </div>
      <div className="mc__scrim" aria-hidden="true" />

      <div className="mc__mast">
        <span className="mc__house">Purcell Ventures</span>
        <span className="mc__name">Monthly</span>
        <span className="mc__folio">
          <span>Issue {ISSUE.number}</span>
          <span>{ISSUE.dateLine}</span>
        </span>
      </div>

      <div className="mc__lead">
        <span className="mc__kicker">{c.lead.kicker}</span>
        <span className="mc__head">{c.lead.text}</span>
      </div>

      <ul className="mc__lines">
        {c.lines.map((l) => (
          <li key={l.kicker}>
            <span className="mc__kicker">{l.kicker}</span>
            <span className="mc__line">{l.text}</span>
          </li>
        ))}
      </ul>
    </figure>
  );
}
