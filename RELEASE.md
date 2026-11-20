# Releasing Purcell Ventures Monthly

Branch `monthly-issue-1` holds the whole magazine with the release switch off. Nothing is
pushed. Pushing any branch starts a Vercel build, so push once, at release.

## Hold until the Soul ID photos are done

1. Drop the new 112 portrait over `public/monthly/photos/112-doorway.jpg` (same name), or add
   it and point `photo` at it in `app/monthly/covers.ts`. 3:4, at least 1620x2160, JPEG around
   quality 82.
2. Check `photoPosition` and `scrim` for the `doorway` entry against the new photo at
   `http://localhost:3000/monthly/covers/doorway`.
3. Re-render covers and the share card, then commit `public/monthly/og-issue-1.png`:
   `SCALE=2 scripts/render-monthly-covers.sh ~/Pictures/Headshots-2026-11/covers`

## Before the switch

4. Elijah rewrites the founder's letter in `app/monthly/2026-12/page.tsx` in his own words.
5. Elijah picks the cover: set `ISSUE.coverId` in `app/monthly/covers.ts` (`doorway`,
   `doorway-base` or `doorway-frame`), then re-run step 3 if it changed.

## The switch

6. In `app/monthly/release.ts` set `MONTHLY_LIVE = true` and `ISSUE_1_PUBLISHED` to the
   release date. That one commit removes the noindex and the DRAFT label, adds both URLs to
   the sitemap, and turns on the links in the nav (Proof menu), the footer and the homepage.
7. `npx next build` passes, then merge `monthly-issue-1` into master and push once.
8. Confirm it is live: `curl -s https://purcellventures.co/monthly/2026-12 | grep -o '<meta name="robots"[^>]*>'`
   prints `index, follow`, and `https://purcellventures.co/sitemap.xml` lists both URLs.
   A rate-limited deploy fails silently, so check the live text, not the push.
9. In `~/elijahpurcell-site`, merge branch `monthly-link` into master and push.
10. Optional, same day: add a line for `/monthly` to `public/llms.txt` on the PV site.

## Search engines

11. Google Search Console, property purcellventures.co: Sitemaps, resubmit `sitemap.xml`.
12. Google Search Console, URL Inspection: request indexing for
    `https://purcellventures.co/monthly` and `https://purcellventures.co/monthly/2026-12`.
13. Bing Webmaster Tools: Sitemaps, resubmit `sitemap.xml`. URL Submission: submit both URLs.
14. Same two steps for `https://elijahpurcell.com/` in both consoles, since its home page now
    links the magazine.
15. Check the share card: paste the issue URL into the LinkedIn Post Inspector and confirm it
    shows `og-issue-1.png`.
16. Validate the structured data at https://validator.schema.org with the issue URL
    (Periodical, PublicationIssue, five Articles).
