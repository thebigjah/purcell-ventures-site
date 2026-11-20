// Styles for /monthly. Inline like app/portfolio so the design gate reads them.
// Faces: Panchang 800 for the nameplate, Zodiak 700 for headlines (both Fontshare, free for
// commercial use), Satoshi from the site for everything else.

export const FONT_CSS = `
@font-face { font-family: "Panchang"; font-weight: 800; font-display: swap; src: url("/fonts/Panchang-800.woff2") format("woff2"); }
@font-face { font-family: "Zodiak"; font-weight: 700; font-display: swap; src: url("/fonts/Zodiak-700.woff2") format("woff2"); }
`;

export const COVER_CSS = `
.mc { position: relative; margin: 0; width: 100%; aspect-ratio: 3 / 4; container-type: inline-size; overflow: hidden;
  background: var(--mc-paper); color: var(--mc-ink); font-family: var(--font-body);
  --s-top: 0; --s-right: 0; --s-bottom: 0; --s-left: 0; }
.mc__photo { position: absolute; inset: 0; }
.mc__photo img { width: 100%; height: 100%; object-fit: cover; object-position: var(--mc-pos); display: block; filter: var(--mc-filter, none); }
/* The scrim tones the photo locally under the type. Each edge fades from its --s-* opacity
   to clear, so the face stays untouched. Layouts set defaults, covers.ts overrides them. */
.mc__scrim { position: absolute; inset: 0; pointer-events: none; background:
  linear-gradient(90deg, rgba(0,0,0,var(--s-left)) 0%, rgba(0,0,0,calc(var(--s-left) * 0.55)) 24%, rgba(0,0,0,0) 44%),
  linear-gradient(270deg, rgba(0,0,0,var(--s-right)) 0%, rgba(0,0,0,0) 40%),
  linear-gradient(180deg, rgba(0,0,0,var(--s-top)) 0%, rgba(0,0,0,calc(var(--s-top) * 0.5)) 18%, rgba(0,0,0,0) 32%),
  linear-gradient(0deg, rgba(0,0,0,var(--s-bottom)) 0%, rgba(0,0,0,calc(var(--s-bottom) * 0.6)) 24%, rgba(0,0,0,0) 50%); }
.mc__mast, .mc__lead, .mc__lines { position: absolute; z-index: 2; }
.mc__mast { display: flex; flex-direction: column; }
.mc__house { display: block; font: 700 2.5cqw/1 var(--font-body); letter-spacing: 0.34em; text-transform: uppercase; }
.mc__name { display: block; font: 800 11.8cqw/0.92 "Panchang", var(--font-display); text-transform: uppercase; letter-spacing: -0.015em; white-space: nowrap; }
.mc__folio { display: flex; gap: 4cqw; font: 500 2.2cqw/1 var(--font-body); letter-spacing: 0.16em; text-transform: uppercase; }
.mc__kicker { display: block; color: var(--mc-accent); font: 700 2.5cqw/1.1 var(--font-body); letter-spacing: 0.14em; text-transform: uppercase; margin-bottom: 1.2cqw; }
.mc__head { display: block; font: 700 7.6cqw/1.02 "Zodiak", var(--font-display); letter-spacing: -0.01em; text-wrap: balance; }
.mc__lines { list-style: none; margin: 0; padding: 0; display: grid; gap: 3.6cqw; }
.mc__line { display: block; font: 500 3.3cqw/1.2 var(--font-body); text-wrap: balance; }
.mc--crown, .mc--base, .mc--spine, .mc--footing, .mc--banner {
  text-shadow: 0 0.15cqw 0.5cqw rgba(0, 0, 0, 0.6), 0 0 2.4cqw rgba(0, 0, 0, 0.45); }

/* CROWN: masthead across the top, lines down the left, lead at the bottom */
.mc--crown { --s-top: 0.55; --s-left: 0.7; --s-bottom: 0.82; }
.mc--crown .mc__mast { top: 5cqw; left: 5cqw; right: 5cqw; }
.mc--crown .mc__name { margin: 1.6cqw 0 2cqw; }
.mc--crown .mc__folio { padding-top: 1.8cqw; border-top: 0.3cqw solid currentColor; }
.mc--crown .mc__lines { left: 5cqw; top: 37cqw; width: 23.5cqw; gap: 3.2cqw; }
.mc--crown .mc__line { font-size: 3.3cqw; }
.mc--crown .mc__lead { left: 5cqw; right: 5cqw; bottom: 6cqw; }
.mc--crown .mc__head { font-size: 8.6cqw; }

/* BASE: masthead across the top, lead and a ruled row of three lines along the bottom */
.mc--base { --s-top: 0.55; --s-bottom: 0.92; }
.mc--base .mc__mast { top: 5cqw; left: 5cqw; right: 5cqw; }
.mc--base .mc__name { margin: 1.6cqw 0 2cqw; }
.mc--base .mc__folio { padding-top: 1.8cqw; border-top: 0.3cqw solid currentColor; }
.mc--base .mc__lead { left: 5cqw; right: 10cqw; bottom: 29cqw; }
.mc--base .mc__head { font-size: 8.4cqw; }
.mc--base .mc__lines { left: 5cqw; right: 5cqw; bottom: 5.5cqw; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 4cqw;
  padding-top: 2.6cqw; border-top: 0.3cqw solid currentColor; }
.mc--base .mc__line { font-size: 3.2cqw; }

/* SPINE: masthead up the left edge, lead top right, lines across the bottom */
.mc--spine { --s-top: 0.55; --s-left: 0.6; --s-bottom: 0.85; }
.mc--spine .mc__mast { left: 4cqw; top: 5cqw; bottom: 5cqw; writing-mode: vertical-rl; transform: rotate(180deg); gap: 1.4cqw; }
.mc--spine .mc__name { font-size: 15.5cqw; }
.mc--spine .mc__lead { right: 5cqw; top: 6cqw; width: 40cqw; text-align: right; }
.mc--spine .mc__head { font-size: 6.4cqw; }
.mc--spine .mc__lines { left: 30cqw; right: 5cqw; bottom: 5.5cqw; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 3cqw; }
.mc--spine .mc__line { font-size: 3cqw; }

/* FOOTING: masthead along the bottom, lead and lines stacked top left */
.mc--footing { --s-top: 0.35; --s-left: 0.66; --s-bottom: 0.86; }
.mc--footing .mc__mast { left: 5cqw; right: 5cqw; bottom: 5cqw; }
.mc--footing .mc__name { margin: 1.4cqw 0 2cqw; }
.mc--footing .mc__folio { padding-top: 1.8cqw; border-top: 0.3cqw solid currentColor; }
.mc--footing .mc__lead { left: 5cqw; top: 6cqw; width: 56cqw; }
.mc--footing .mc__head { font-size: 6.4cqw; }
.mc--footing .mc__lines { left: 5cqw; top: 40cqw; width: 27cqw; gap: 3cqw; }
.mc--footing .mc__line { font-size: 3.1cqw; }

/* FRAME: paper border, masthead on the paper, photo inset, copy under it */
.mc--frame .mc__photo { top: 27cqw; left: 4.5cqw; right: 4.5cqw; bottom: 40cqw; }
.mc--frame .mc__mast { top: 4.5cqw; left: 4.5cqw; right: 4.5cqw; }
.mc--frame .mc__name { margin: 1.4cqw 0 1.8cqw; }
.mc--frame .mc__lead { left: 4.5cqw; bottom: 4.5cqw; width: 46cqw; }
.mc--frame .mc__head { font-size: 5.8cqw; }
.mc--frame .mc__lines { right: 4.5cqw; bottom: 4.5cqw; width: 41cqw; gap: 2cqw; }
.mc--frame .mc__line { font-size: 2.8cqw; }
.mc--frame .mc__kicker { margin-bottom: 0.8cqw; }

/* BANNER: gold band with the masthead, lead and lines along the bottom */
.mc--banner { --s-bottom: 0.88; }
.mc--banner .mc__mast { top: 0; left: 0; right: 0; height: 27cqw; padding: 4.6cqw 5cqw 0; background: var(--mc-paper); color: #120e08; text-shadow: none; }
.mc--banner .mc__name { margin: 1.4cqw 0 1.8cqw; }
.mc--banner .mc__photo { top: 27cqw; }
.mc--banner .mc__lead { left: 5cqw; bottom: 6cqw; width: 50cqw; }
.mc--banner .mc__head { font-size: 6.6cqw; }
.mc--banner .mc__lines { right: 5cqw; bottom: 6cqw; width: 33cqw; gap: 2.8cqw; }
.mc--banner .mc__line { font-size: 3cqw; }
`;

export const ISSUE_CSS = `
.mi { padding-top: 104px; --mi-measure: 62ch; }
.mi a { color: var(--gold-text); text-underline-offset: 3px; }
.mi a:focus-visible { outline: 2px solid var(--gold-text); outline-offset: 3px; }
.mi p { margin: 0 0 1.1em; }
.mi h2, .mi h3 { font-family: "Zodiak", var(--font-display); font-weight: 700; margin: 0; text-wrap: balance; letter-spacing: -0.01em; }

.mi-open { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: clamp(40px, 6vw, 96px); align-items: start; padding-bottom: clamp(72px, 10vw, 140px); }
.mi-open__cover { max-width: 560px; position: sticky; top: 96px; }
.mi-nameplate { font: 800 clamp(30px, 4.4vw, 60px)/0.95 "Panchang", var(--font-display); text-transform: uppercase; margin: 0 0 10px; letter-spacing: -0.015em; }
.mi-issue { color: var(--muted); font-size: 16px; margin: 0 0 clamp(36px, 5vw, 56px) !important; }
.mi-contents { list-style: none; margin: 0; padding: 0; display: grid; gap: clamp(26px, 3vw, 36px); }
.mi-contents a { color: var(--fg); text-decoration: none; display: grid; grid-template-columns: 3.2ch minmax(0, 1fr); column-gap: 18px; }
.mi-contents a:hover .mi-contents__title { color: var(--gold-text); }
.mi-contents__n { font: 800 15px/1.6 "Panchang", var(--font-display); color: var(--gold-text); }
.mi-contents__kicker { display: block; color: var(--gold-text); font-size: 14px; margin-bottom: 4px; }
.mi-contents__title { display: block; font: 700 clamp(22px, 2.2vw, 28px)/1.15 "Zodiak", var(--font-display); }
.mi-contents__by { display: block; color: var(--muted); font-size: 15px; margin-top: 6px; }

.mi-piece { padding-block: clamp(72px, 10vw, 136px); scroll-margin-top: 80px; }
.mi-piece__head { display: grid; grid-template-columns: minmax(0, 1fr); max-width: 1040px; margin-bottom: clamp(36px, 5vw, 64px); }
.mi-kicker { color: var(--gold-text); font-size: 15px; margin: 0 0 14px !important; }
.mi-piece h2 { font-size: clamp(36px, 5.6vw, 76px); line-height: 1.02; margin-bottom: 24px; }
.mi-stand { font-size: clamp(19px, 1.7vw, 23px); line-height: 1.5; color: var(--fg); max-width: 58ch; }
.mi-by { color: var(--muted); font-size: 15px; margin-top: 8px !important; }
.mi-by span { display: block; font-size: 14px; color: var(--subtle); margin-top: 2px; }

.mi-body { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, var(--mi-measure)); gap: clamp(32px, 6vw, 96px); align-items: start; }
.mi-text { font-size: 18px; line-height: 1.68; color: var(--fg-2); grid-column: 2; grid-row: 1; }
.mi-text h3 { font-size: clamp(22px, 2vw, 26px); color: var(--fg); margin: 1.8em 0 0.6em; }
.mi-text > p:first-child:not(.mi-draft)::first-letter, .mi-text > .mi-draft + p::first-letter { float: left; font: 700 4.6em/0.82 "Zodiak", var(--font-display); color: var(--gold-text); margin: 0.06em 0.1em 0 0; }
.mi-side { grid-column: 1; grid-row: 1; font-size: 15px; line-height: 1.55; color: var(--muted); position: sticky; top: 104px; }
.mi-side h3 { font: 700 15px/1.3 var(--font-body); color: var(--fg); margin: 0 0 10px; letter-spacing: 0; }
.mi-side ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }

.mi-quote { margin: 1.6em 0; font: 700 clamp(24px, 2.4vw, 32px)/1.25 "Zodiak", var(--font-display); color: var(--gold-text); }
.mi-quote p { margin: 0 0 10px; }
.mi-quote cite { display: block; font: 400 15px/1.4 var(--font-body); color: var(--muted); font-style: normal; }

.mi-phones { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(10px, 1.6vw, 20px); margin: 2em 0; align-items: start; }
.mi-phones img { width: 100%; height: auto; display: block; }
.mi-phones img:nth-child(2) { margin-top: 32px; }
.mi-phones img:nth-child(3) { margin-top: 64px; }
.mi-fine { font-size: 14px; color: var(--subtle); }

.mi-draft { color: var(--gold-text); font-weight: 700; }
.mi-sign { font: 700 22px/1.3 "Zodiak", var(--font-display); color: var(--fg); margin-top: 1.6em !important; }
.mi-sign span { display: block; font: 400 15px/1.4 var(--font-body); color: var(--muted); }

.mi-credits { padding-block: clamp(64px, 9vw, 120px) clamp(72px, 10vw, 128px); }
.mi-credits h2 { font-size: clamp(28px, 3vw, 40px); margin-bottom: 32px; }
.mi-credits__grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 28px clamp(32px, 6vw, 96px); max-width: 1040px; font-size: 15px; line-height: 1.6; color: var(--muted); }
.mi-credits__grid h3 { font: 700 15px/1.3 var(--font-body); color: var(--fg); margin: 0 0 6px; letter-spacing: 0; }

.mi-index { display: grid; grid-template-columns: minmax(0, 420px) minmax(0, 1fr); gap: clamp(32px, 6vw, 96px); align-items: end; padding-bottom: clamp(72px, 10vw, 128px); }
.mi-index h2 { font-size: clamp(32px, 4vw, 52px); margin: 0 0 16px; }
.mi-index a.mi-index__cover { display: block; }
.mi-index a.mi-index__cover:focus-visible { outline: 2px solid var(--gold-text); outline-offset: 4px; }

@media (max-width: 860px) {
  .mi { padding-top: 92px; }
  .mi-open { grid-template-columns: minmax(0, 1fr); gap: 40px; }
  .mi-open__cover { max-width: none; position: static; margin-inline: calc(-1 * var(--gutter)) calc(-1 * var(--gutter-r)); }
  .mi-body { grid-template-columns: minmax(0, 1fr); }
  .mi-text { grid-column: 1; grid-row: 1; font-size: 17px; }
  .mi-side { grid-column: 1; grid-row: 2; position: static; }
  .mi-credits__grid { grid-template-columns: minmax(0, 1fr); }
  .mi-index { grid-template-columns: minmax(0, 1fr); }
  .mi-phones img:nth-child(2) { margin-top: 18px; }
  .mi-phones img:nth-child(3) { margin-top: 36px; }
}
`;

export const GALLERY_CSS = `
.mg { padding: 104px 0 96px; }
.mg h1 { font: 700 clamp(32px, 4vw, 52px)/1.05 "Zodiak", var(--font-display); margin: 0 0 12px; }
.mg > .ui-wrap > p { color: var(--muted); max-width: 64ch; margin: 0 0 40px; }
.mg-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr)); gap: 48px 32px; }
.mg-grid figcaption, .mg-note { color: var(--muted); font-size: 15px; line-height: 1.5; margin-top: 12px; }
.mg-note a { color: var(--gold-text); }
.mg-note a:focus-visible { outline: 2px solid var(--gold-text); outline-offset: 3px; }

.mc-solo { position: fixed; inset: 0; z-index: 2147483647; background: #000; display: grid; place-items: center; }
.mc-solo .mc { width: min(100vw, 75vh); }
/* The Next.js dev badge sits above everything in development and would land in the PNGs. */
nextjs-portal { display: none; }
`;
