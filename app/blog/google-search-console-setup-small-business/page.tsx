import Image from "next/image";
import Link from "next/link";
import PostByline from "@/app/components/PostByline";
import PostFaq from "@/app/components/PostFaq";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import { PostLayout } from "@/app/components/ui";

// Written by the daily blog engine (~/blog-engine), held overnight for Elijah's veto.

interface Data {
  title: string; slug: string; description: string; category: string;
  lede: string; sections: { heading: string; paragraphs: string[] }[];
  faq: [string, string][];
  image?: string; imageAlt?: string; ogImage?: string; closing?: string;
}

const POST: Data = {
  "title": "Google Search Console setup for a small business site",
  "slug": "google-search-console-setup-small-business",
  "description": "Add your domain in Google Search Console, verify it with a DNS record, submit your sitemap, then check Performance, Page indexing and Security issues.",
  "category": "Guide",
  "lede": "Go to search.google.com/search-console, sign in with a Google account your business controls, add your domain and verify it with a DNS record. Then submit your sitemap. Once data appears, check three reports: Performance, Page indexing and Security issues.",
  "sections": [
    {
      "heading": "Add your site and prove you own it",
      "paragraphs": [
        "Search Console is free. Use a Google account that belongs to the business, because an account that belongs to a former employee or an old web designer can leave you locked out later.",
        "Google offers two property types: Domain and URL prefix. I recommend Domain for most small businesses. It covers every version of your address, including the ones with and without www.",
        "Type your domain, such as yourbusiness.com, and click Continue. Google gives you a line of text called a TXT record. Copy it.",
        "Next, log in to the company that manages your domain's DNS. This is often the company where you bought the domain. Find the page named DNS, DNS records or Manage DNS. Add a new record, choose TXT as the type, paste Google's text into the value field and save.",
        "Return to Search Console and click Verify. If it fails, wait and try again later, because DNS changes can take time to spread. Leave the TXT record in place after you pass, since Google checks it again from time to time.",
        "If you cannot reach your DNS settings, choose URL prefix and enter your full address, including https. That option lets you verify with an HTML tag or an uploaded file. Many website builders have a field for the tag in their SEO or site verification settings."
      ]
    },
    {
      "heading": "Submit your sitemap",
      "paragraphs": [
        "A sitemap is a file that lists the pages on your site. It helps Google find them.",
        "Try opening yourbusiness.com/sitemap.xml in your browser, with your own domain in place of the example. Squarespace and Wix create a sitemap at that address. WordPress creates one at /wp-sitemap.xml, and some SEO plugins use /sitemap_index.xml.",
        "When you find the page that loads, copy its full address. In Search Console, open Sitemaps in the left menu, paste the address and click Submit. Look for a status of Success. If you see Couldn't fetch, check the address for typos first."
      ]
    },
    {
      "heading": "Report 1: Performance",
      "paragraphs": [
        "Open Performance in the left menu. If you see a choice between Search results and other options, pick Search results. A new property needs some time to collect data, so come back in a few days if the report is empty.",
        "Clicks count the visits people made from Google Search to your site. Impressions count how often your site appeared in results. Turn on Average position to see roughly where you appeared.",
        "Start with the Queries tab. Read the list and separate searches for your business name from searches for a service, such as 'brake repair' or 'gel manicure'. Service searches show you what people want before they know your name.",
        "Then click the Pages tab. Pick a page with many impressions and few clicks. Search for one of its queries and read the title Google shows for you. If the title says only 'Home' or 'Services', rewrite it to name the service and your city."
      ]
    },
    {
      "heading": "Report 2: Page indexing",
      "paragraphs": [
        "Open Pages under Indexing. This report shows how many of your pages Google has indexed and how many it has left out. A page must be in the index before it can appear in search results.",
        "Some excluded pages are normal. 'Page with redirect' usually covers old addresses that send visitors to a new one. 'Alternate page with proper canonical tag' usually covers duplicate versions of the same page.",
        "Look for your important pages: home, services, menu, location and contact. Click each reason in the list to see the addresses under it. Pay attention to 'Excluded by noindex tag', 'Not found (404)' and 'Blocked by robots.txt'.",
        "A noindex tag tells Google to leave a page out. On WordPress, go to Settings, then Reading, and make sure you have unchecked 'Discourage search engines from indexing this site'. People sometimes leave that box checked after a site launches.",
        "To check one page, paste its full address into the URL inspection bar at the top of Search Console. If you fixed a problem on that page, click Request indexing. Google still decides whether and when to add it."
      ]
    },
    {
      "heading": "Report 3: Security issues",
      "paragraphs": [
        "Open Security issues under Security & Manual Actions. This report tells you if Google has found signs of hacked pages, malware or deceptive content on your site. You want to see 'No issues detected'.",
        "If you see a problem, read the details and save the sample addresses Google lists. Send them to your web host or the person who maintains your site. After they fix every affected page, use the Request Review button in the report.",
        "While you are there, open Manual actions in the same menu. It shows whether a person at Google has penalized your site for breaking its spam policies."
      ]
    },
    {
      "heading": "What to do this week",
      "paragraphs": [
        "Set up the property and submit your sitemap in one sitting. Then open Settings, choose Users and permissions, and confirm that your business account appears as an owner. Remove anyone who no longer works with you.",
        "Put a monthly reminder on your calendar to open the three reports. Write down one service query from Performance, one important page that Page indexing lists as missing and the status of Security issues. Fix the missing page first, then work on the title of the page that matches your query.",
        "Search Console also sends email alerts when it finds certain new problems. Make sure those messages go to an inbox you read."
      ]
    }
  ],
  "faq": [
    [
      "Is Google Search Console free for small businesses?",
      "Yes. Google Search Console is free. You need a Google account and a way to prove you own the site, such as adding a TXT record to your domain's DNS settings."
    ],
    [
      "Should I choose a Domain or URL prefix property?",
      "Choose Domain if you can edit your DNS settings, because it covers every version of your address, with and without www. Choose URL prefix if you cannot reach your DNS settings, since it lets you verify with an HTML tag or an uploaded file."
    ],
    [
      "Why is my page missing from Google?",
      "Open Pages under Indexing in Search Console and find the reason Google lists for that page. Common ones include a noindex tag, a 404 error and a robots.txt block. Fix the cause, then paste the address into the URL inspection bar and click Request indexing."
    ],
    [
      "How often should I check Google Search Console?",
      "Once a month works well for most small business sites. Open Performance, Page indexing and Security issues each time, and read any email alerts from Search Console when they arrive."
    ]
  ]
};

// One [anchor](/path) per paragraph becomes a Link: the cluster pillar link (blog.py LINK_MD).
function linked(t: string) {
  const m = t.match(/^([\s\S]*?)\[([^\]]+)\]\((\/[a-z0-9\/-]*)\)([\s\S]*)$/);
  if (!m) return t;
  return <>{m[1]}<Link href={m[3]}>{m[2]}</Link>{m[4]}</>;
}

export const metadata = {
  alternates: { canonical: "/blog/google-search-console-setup-small-business" },
  title: { absolute: POST.title },
  description: POST.description,
  // Without its own openGraph a post inherits the blog index's "Blog by Elijah Purcell" as
  // og:title, which is what LinkedIn and Medium showed for every post until 9 Nov 2026.
  openGraph: {
    title: POST.title,
    description: POST.description,
    url: "/blog/google-search-console-setup-small-business",
    type: "article",
    images: [POST.ogImage ?? "/opengraph-image"],
  },
};

export default function Post() {
  return (
    <PostLayout
      crumbs={<Breadcrumbs trail={[
        { name: "Home", href: "/" },
        { name: "Blog", href: "/blog" },
        { name: POST.title, href: "/blog/google-search-console-setup-small-business" },
      ]} />}
      kicker={POST.category}
      title={POST.title}
      meta="31 December 2026, 5 minute read"
    >
      {POST.image && (
        <Image src={POST.image} alt={POST.imageAlt ?? ""} width={1200} height={1600} priority
          sizes="(max-width: 760px) 100vw, 640px" style={{ width: "100%", height: "auto", marginBottom: 24 }} />
      )}
      <p>{POST.lede}</p>

      {POST.sections.map((s) => (
        <section key={s.heading}>
          <h2>{s.heading}</h2>
          {s.paragraphs.map((t, i) => <p key={i}>{linked(t)}</p>)}
        </section>
      ))}

      {POST.closing ? <p>{linked(POST.closing)}</p> : (
        <p>
          I check small business websites around Tuscaloosa for problems like these. If you
          want me to look at yours, <Link href="/contact">send me the address</Link>.
        </p>
      )}

      <PostFaq qa={POST.faq} />

      <PostByline post={{
        slug: "google-search-console-setup-small-business",
        title: POST.title,
        description: POST.description,
        published: "2026-12-31",
      }} />
    </PostLayout>
  );
}
