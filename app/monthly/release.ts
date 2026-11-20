// THE RELEASE SWITCH for Purcell Ventures Monthly. One file, read by every page that
// mentions the magazine.
//
// MONTHLY_LIVE = false (now, a draft):
//   /monthly and the issue are noindex, the founder's letter shows a DRAFT label, the
//   sitemap leaves both URLs out, and the nav, footer and homepage do not link to them.
// MONTHLY_LIVE = true (release):
//   all of that turns on together. Set ISSUE_1_PUBLISHED to the real release date in the
//   same commit. Full checklist: RELEASE.md at the repo root.
export const MONTHLY_LIVE = false;

/** ISO date the issue goes public. Used for datePublished in the JSON-LD and the sitemap. */
export const ISSUE_1_PUBLISHED = "2026-12-01";
