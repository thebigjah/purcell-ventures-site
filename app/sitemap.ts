import { MetadataRoute } from "next";
import { TRADES } from "./ai-for/trades";
import { MONTHLY_LIVE, ISSUE_1_PUBLISHED } from "./monthly/release";

const BASE = "https://purcellventures.co";

export default function sitemap(): MetadataRoute.Sitemap {
  // Not new Date(). A sitemap built with the current time claims every page changed at
  // the moment of the crawl, which is a timestamp of the request rather than a fact about
  // the page. Google learns the field is noise and stops using it, and then it cannot tell
  // which pages actually changed. This is a literal, and it is meant to be edited by hand
  // when the site is substantively revised. Everything here genuinely was rewritten on
  // 20 August 2026.
  const now = new Date("2026-08-20T00:00:00Z");

  // Pages substantively rewritten on 22 August 2026. Kept separate from `now` on purpose:
  // stamping all 55 URLs with the same fresh date would recreate exactly the noise the
  // comment above warns about. lastmod is only a useful recrawl hint while it stays true.
  const aug22 = new Date("2026-08-22T00:00:00Z");
  return [
    // /services is deliberately noindex and canonicalises to the Mantle site, so
    // listing it here asked Google to index a page that tells Google not to index it.
    // Caught by running this site's own published checklist against it.

    // Deliberately absent: /consulting/book, /uses, /verses and /writing.
    // /consulting/book and /writing are Disallowed in robots.txt. /uses and /verses were
    // unblocked on 9 Nov 2026 but stay out of this list until he chooses to list them.
    // Listing a page in the sitemap while forbidding the crawler to read it is a
    // contradiction Google resolves badly: the URL can surface as a bare link with no
    // description at all.
    //
    // /links WAS in that list until 22 Aug 2026. He asked for it to be unblocked, so it
    // is now allowed in robots.txt and belongs here. The pair has to move together: a
    // sitemap entry for a Disallowed URL is the contradiction described above, and a
    // crawlable page missing from the sitemap is a discovery gap.

    // Home, top priority
    { url: BASE, lastModified: aug22, changeFrequency: "weekly", priority: 1.0 },

    // Division pages, high priority, what the business card links to
    { url: `${BASE}/digital`,     lastModified: aug22, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/consulting`,  lastModified: aug22, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/software`,    lastModified: now, changeFrequency: "monthly", priority: 0.9 },

    // The six free /digital demos, each with its own canonical since 27 Oct 2026
    { url: `${BASE}/digital/ai-faq-builder`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/digital/estimating`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/digital/event-registration`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/digital/expenses`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/digital/inventory`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/digital/loyalty`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },

    // Hub and service pages added 9 Nov 2026. Each exists, carries its own canonical and
    // has no noindex, so leaving it out was a discovery gap.
    { url: `${BASE}/blog`, lastModified: new Date("2026-11-09T00:00:00Z"), changeFrequency: "weekly", priority: 0.8 },

    // Purcell Ventures Monthly. Listed only once app/monthly/release.ts flips MONTHLY_LIVE,
    // because until then both pages are noindex, and a noindex URL in the sitemap is the
    // contradiction described at the top of this file.
    ...(MONTHLY_LIVE ? [
      { url: `${BASE}/monthly`, lastModified: new Date(`${ISSUE_1_PUBLISHED}T00:00:00Z`), changeFrequency: "monthly" as const, priority: 0.8 },
      { url: `${BASE}/monthly/2026-12`, lastModified: new Date(`${ISSUE_1_PUBLISHED}T00:00:00Z`), changeFrequency: "yearly" as const, priority: 0.7 },
    ] : []),
    { url: `${BASE}/sites`, lastModified: new Date("2026-11-09T00:00:00Z"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/portfolio`, lastModified: new Date("2026-11-09T00:00:00Z"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/digital/tools`, lastModified: new Date("2026-11-09T00:00:00Z"), changeFrequency: "monthly", priority: 0.7 },
    // The six tool pages with a written guide are indexable (the rest carry noindex in
    // app/digital/tools/[slug]/layout.tsx), so these six belong here.
    { url: `${BASE}/digital/tools/about-page`, lastModified: new Date("2026-11-09T00:00:00Z"), changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/digital/tools/caption-generator`, lastModified: new Date("2026-11-09T00:00:00Z"), changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/digital/tools/email-composer`, lastModified: new Date("2026-11-09T00:00:00Z"), changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/digital/tools/estimate-generator`, lastModified: new Date("2026-11-09T00:00:00Z"), changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/digital/tools/faq-builder`, lastModified: new Date("2026-11-09T00:00:00Z"), changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/digital/tools/review-response`, lastModified: new Date("2026-11-09T00:00:00Z"), changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/how-we-work`, lastModified: new Date("2026-11-09T00:00:00Z"), changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/pricing-comparison`, lastModified: new Date("2026-11-09T00:00:00Z"), changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/steady`, lastModified: new Date("2026-11-09T00:00:00Z"), changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/contact`, lastModified: new Date("2026-11-09T00:00:00Z"), changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/privacy`, lastModified: new Date("2026-11-09T00:00:00Z"), changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE}/tutorials`, lastModified: new Date("2026-11-09T00:00:00Z"), changeFrequency: "monthly", priority: 0.5 },
    { url: `${BASE}/llms-txt`, lastModified: new Date("2026-11-09T00:00:00Z"), changeFrequency: "monthly", priority: 0.5 },

    // Booking and case studies, conversion paths
    { url: `${BASE}/ai-readiness`,        lastModified: aug22, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/ai-cost-calculator`,  lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/ai-policy-template`,  lastModified: new Date("2026-11-09T00:00:00Z"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/ai-visibility-check`, lastModified: new Date("2026-11-09T00:00:00Z"), changeFrequency: "monthly", priority: 0.8 },
    // Research, first study published 9 Nov 2026, Cobb County study added the same night
    { url: `${BASE}/research`, lastModified: new Date("2026-11-09T00:00:00Z"), changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/research/alabama-small-business-websites-2026`, lastModified: new Date("2026-11-09T00:00:00Z"), changeFrequency: "yearly", priority: 0.7 },
    { url: `${BASE}/research/tuscaloosa-small-business-websites-2026`, lastModified: new Date("2026-11-09T00:00:00Z"), changeFrequency: "yearly", priority: 0.7 },
    { url: `${BASE}/research/cobb-county-small-business-websites-2026`, lastModified: new Date("2026-11-09T00:00:00Z"), changeFrequency: "yearly", priority: 0.7 },
    { url: `${BASE}/partners`,        lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/case-studies`,    lastModified: now, changeFrequency: "monthly", priority: 0.7 },

    // Every post, not the two that happened to be listed. A post absent from the
    // sitemap is a post an engine finds only by walking the index page, if it does.
    { url: `${BASE}/blog/what-is-ai-automation-vs-regular-automation`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/what-does-an-ai-consultant-do-for-a-small-business`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/google-search-console-setup-small-business`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/sell-gift-cards-on-your-website-before-the-holidays`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/how-ssl-certificates-renew`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/website-looks-abandoned-how-to-fix`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/how-local-business-owners-decide-to-hire-web-help`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/year-end-ai-checklist-small-business`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/when-not-to-use-ai-for-a-business-task`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/using-ai-to-turn-customer-reviews-into-a-to-do-list`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/questions-to-ask-a-web-designer-before-you-pay`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/use-ai-to-write-about-page-own-voice`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/website-redesign-or-fixes-four-questions`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/why-ai-gives-different-answers`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/what-is-a-context-window-ai-chats-drift`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/business-address-on-website-text-map-link`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/simple-ai-workflow-small-business`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/online-booking-service-business`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/using-ai-to-prepare-for-a-sales-call`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/website-accessibility-checks-you-can-run-yourself`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/ai-menu-price-list-updates`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/ai-translation-customer-messages`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/squarespace-wix-or-custom-site-small-business`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/using-ai-to-write-job-postings-and-screen-applicants`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/local-service-searches-match-your-site-words`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/website-contact-form-not-working-how-to-test`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/purcell-ventures-monthly-issue-1`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/turn-voice-memo-into-customer-update-with-ai`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/using-ai-to-find-what-your-website-is-missing`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/how-to-find-broken-links-small-business-website`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/business-email-own-domain-setup`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/how-to-reply-to-google-reviews`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/business-hours-google-facebook-yelp-website`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/test-new-ai-tool-before-customers`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/what-is-an-ai-agent-small-business`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/one-page-website-local-business-what-to-include`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/facebook-page-vs-website-small-business`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/ai-customer-emails-that-sound-like-you`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/business-domain-lapse-renewal`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/prompt-usable-answer-first-time`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/who-controls-your-domain-hosting-and-login`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/slow-site-on-phone-causes-free-tests`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/tell-ai-about-your-business`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/automation-augmentation-agency-explained`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/contact-page-that-reaches-you`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/ai-social-media-posts-what-to-hand-off`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/check-ai-answer-before-using`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/google-business-profile-before-website`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/quick-phone-test-business-website`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/keep-out-of-ai-chat-window`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/start-using-ai-this-week-three-safe-first-tasks`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/not-secure-label-website-fix`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/agents-that-cannot-fix-what-they-find`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/shipped-is-not-activated`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/ai-augmented-sales-rep-day`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/why-i-built-crm-from-scratch`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/case-for-charging-19`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/five-workflows-no-code`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/blog/why-most-ai-tools-waste-money`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },

    { url: `${BASE}/blog/121-businesses-near-campus`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },

    // The tap card and its three targets under /card are deliberately absent. They are
    // contact cards reached by tapping a physical card, thin by design, and since
    // 9 Nov 2026 each carries a robots noindex. Listing a noindex URL here would ask
    // Google to index a page that tells it not to.

    // The AI guide. It targets the questions he wants to own at Alabama by answering
    // them properly rather than by claiming a title, which is the only version of
    // that strategy that survives a reader checking it.
    { url: `${BASE}/ai-at-alabama`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/ai-consultant-tuscaloosa`, lastModified: aug22, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/agentic-ai`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    // Cluster pillars, written 9 Nov 2026. Each blog post in a cluster links up to one.
    { url: `${BASE}/ai-consulting`, lastModified: new Date("2026-11-09T00:00:00Z"), changeFrequency: "monthly", priority: 0.9 },
    // Buyer pricing page under the pillar, written 9 Nov 2026.
    { url: `${BASE}/ai-consulting-cost`, lastModified: new Date("2026-11-09T00:00:00Z"), changeFrequency: "monthly", priority: 0.9 },
    // City pages under the pillar, Alabama, Georgia and Tennessee, written 9 Nov 2026
    ...["birmingham-al", "huntsville-al", "montgomery-al", "mobile-al", "auburn-al", "kennesaw-ga", "marietta-ga", "acworth-ga", "chattanooga-tn"].map((city) => (
      { url: `${BASE}/ai-consulting/${city}`, lastModified: new Date("2026-11-09T00:00:00Z"), changeFrequency: "monthly" as const, priority: 0.8 }
    )),
    { url: `${BASE}/ai-design`, lastModified: new Date("2026-11-09T00:00:00Z"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/ai-automation`, lastModified: new Date("2026-11-09T00:00:00Z"), changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/ai-integration`, lastModified: new Date("2026-11-09T00:00:00Z"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/ai-for-small-business`, lastModified: new Date("2026-11-09T00:00:00Z"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/ai-websites`, lastModified: new Date("2026-11-09T00:00:00Z"), changeFrequency: "monthly", priority: 0.8 },
    // "AI for [trade]" set under the AI for small business pillar, written 9 Nov 2026.
    { url: `${BASE}/ai-for`, lastModified: new Date("2026-11-09T00:00:00Z"), changeFrequency: "monthly", priority: 0.7 },
    ...TRADES.map((t) => ({ url: `${BASE}/ai-for/${t.slug}`, lastModified: new Date("2026-11-09T00:00:00Z"), changeFrequency: "monthly" as const, priority: 0.7 })),
    // Reference pages under the AI for small business pillar, written 9 Nov 2026.
    { url: `${BASE}/ai-glossary`, lastModified: new Date("2026-11-09T00:00:00Z"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/ai-small-business-statistics`, lastModified: new Date("2026-11-09T00:00:00Z"), changeFrequency: "monthly", priority: 0.7 },
    // Buyer comparisons, written 9 Nov 2026.
    { url: `${BASE}/compare`, lastModified: new Date("2026-11-09T00:00:00Z"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/compare/custom-ai-agent-vs-zapier`, lastModified: new Date("2026-11-09T00:00:00Z"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/compare/ai-website-builder-vs-custom-site`, lastModified: new Date("2026-11-09T00:00:00Z"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/compare/chatgpt-vs-claude-for-small-business`, lastModified: new Date("2026-11-09T00:00:00Z"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/compare/ai-consultant-vs-agency-vs-freelancer`, lastModified: new Date("2026-11-09T00:00:00Z"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/compare/hire-ai-consultant-vs-do-it-yourself`, lastModified: new Date("2026-11-09T00:00:00Z"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/compare/ai-chatbot-vs-human-receptionist`, lastModified: new Date("2026-11-09T00:00:00Z"), changeFrequency: "monthly", priority: 0.8 },

    { url: `${BASE}/blog/canonical-tag-noindex`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },

    { url: `${BASE}/blog/small-app-security-checklist`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },

    { url: `${BASE}/blog/is-your-business-invisible`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },

    { url: `${BASE}/blog/free-at-alabama`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },

    { url: `${BASE}/blog/what-the-agents-get-wrong`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },

    { url: `${BASE}/blog/new-college-alabama`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },

    { url: `${BASE}/blog/audit-every-business-in-your-town`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },

    { url: `${BASE}/blog/llc-at-seventeen`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },

    { url: `${BASE}/blog/cold-outreach-that-worked`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },

    { url: `${BASE}/blog/claim-your-google-listing`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },

    { url: `${BASE}/blog/audit-your-site-like-a-crawler`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },

    { url: `${BASE}/blog/what-one-operator-can-deliver`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },

    { url: `${BASE}/blog/what-a-website-actually-costs`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },

    { url: `${BASE}/blog/psychology-and-software`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },

    { url: `${BASE}/blog/ai-team-page-honesty`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },

    { url: `${BASE}/blog/can-ai-find-your-business`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },

    { url: `${BASE}/blog/write-a-page-an-ai-will-quote`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },

    { url: `${BASE}/blog/six-sources-one-page`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },

    { url: `${BASE}/blog/what-you-should-own`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },

    { url: `${BASE}/blog/starting-a-business-at-alabama`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },

    // The reporting series. An author byline on a piece ABOUT other people, in a named
    // place, is an entity signal no amount of self-description produces, and it is the
    // only page here that also generates conversations with prospects.
    { url: `${BASE}/blog/tuscaloosa-small-business-online`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },

    { url: `${BASE}/what-is-purcell-ventures`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/press`, lastModified: new Date("2026-11-09T00:00:00Z"), changeFrequency: "monthly", priority: 0.6 },


    // The name-query pages. /who exists specifically to be the answer to
    // "who is Elijah Purcell", and it is the highest-priority page on the site for
    // that query, so it outranks the division pages here on purpose.
    { url: `${BASE}/who`,  lastModified: aug22, changeFrequency: "monthly", priority: 0.95, images: [`${BASE}/brand/elijah.jpg`] },
    { url: `${BASE}/links`, lastModified: aug22, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/team`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },

    // About + personal depth
    { url: `${BASE}/about`,   lastModified: aug22, changeFrequency: "monthly", priority: 0.9, images: [`${BASE}/brand/elijah.jpg`] },
    { url: `${BASE}/now`,     lastModified: now, changeFrequency: "weekly",  priority: 0.6 },
    { url: `${BASE}/faq`,     lastModified: aug22, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/resume`,  lastModified: aug22, changeFrequency: "monthly", priority: 0.7, images: [`${BASE}/brand/elijah.jpg`] },

    // Courses, discoverable
    { url: `${BASE}/courses`,                  lastModified: aug22, changeFrequency: "weekly",  priority: 0.8 },
    { url: `${BASE}/courses/college-apps`,     lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/courses/business-launch`,  lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/courses/ai-automation`,    lastModified: aug22, changeFrequency: "monthly", priority: 0.7 },

    // Field services redirect
  ];
}
