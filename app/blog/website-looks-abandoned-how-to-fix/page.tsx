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
  "title": "Signs your website looks abandoned and how to fix them",
  "slug": "website-looks-abandoned-how-to-fix",
  "description": "An old copyright year, an empty events page and last year's specials make a business look closed. Here is how to find and fix each one on your own site.",
  "category": "Guide",
  "lede": "Visitors read an old copyright year, an events page full of past dates, and last season's specials as signs your business has closed or stopped paying attention. You can fix each one in your site editor, then catch the next one early with a monthly check on your phone.",
  "sections": [
    {
      "heading": "Update the copyright year in your footer",
      "paragraphs": [
        "Scroll to the very bottom of your homepage. If the footer shows a year that has already passed, such as © 2023, a visitor can assume nobody has touched the site since then. When I look over a site for a business owner, I check this line first, because anyone can spot it.",
        "Where you change it depends on your website builder. In Squarespace, click Edit on any page, scroll to the footer and click Edit Footer. In Wix, open the Editor and click the text box in the footer. In WordPress with a newer block theme, go to Appearance, then Editor, then Patterns, and open the Footer template part. Many older WordPress themes keep it under Appearance, then Customize, then Footer.",
        "A typed year means you have to change it every January. You have two ways around that. You can delete the year and keep only the © symbol and your business name. Or, if someone manages your site for you, ask them to replace the typed year with a short piece of code that shows the current year on its own. If you go with the typed year, set a reminder for January 2 in your phone calendar."
      ]
    },
    {
      "heading": "Fix an events page that only shows past dates",
      "paragraphs": [
        "If you host services, live music, classes or sales, open your events page and look at the first item. A fall festival from two years ago at the top of the list tells a visitor that nobody has opened this page since that festival.",
        "Decide how often you actually post events. If you post new ones at least once a month, keep the page and delete each event the day after it ends. If you hold events only a few times a year, take the page out of your main menu and put each upcoming event on your homepage while it is coming up.",
        "If you already keep a Google Calendar for events, you can embed it so the page shows upcoming dates by itself. In Google Calendar, open Settings, click the calendar's name on the left, and turn on Make available to public under Access permissions for events. Then scroll to Integrate calendar and copy the embed code. Paste it into a Code block in Squarespace, an Embed HTML element in Wix, or a Custom HTML block in WordPress.",
        "Put weekly things like Sunday service times or open mic night on a page with no date attached, such as your Visit or About page. They stay accurate there until the times themselves change."
      ]
    },
    {
      "heading": "Take down last season's specials and old prices",
      "paragraphs": [
        "A Valentine's Day special still on your homepage in June makes it look like nobody runs the site. Old prices cause a second problem. A customer shows up expecting the price they saw online, and you end up explaining the difference at the counter.",
        "Open every page that mentions a special, a deal, a seasonal menu or a price, and delete anything that has ended. For a special you bring back every year, write the end date into the text, such as \"Available through February 14,\" so visitors can tell at a glance whether it still applies.",
        "Check PDF menus and price lists too. Open the PDF from your site and compare it to the menu or price list you use today. If they differ, upload the new file, update the link on your menu page, and then delete the old file from your Media Library or file manager so the old prices no longer sit on your site."
      ]
    },
    {
      "heading": "Clear out old holiday notices and check your hours",
      "paragraphs": [
        "A banner that says \"Closed for the holidays, back January 3\" helps for about a week. After that, it makes you look closed. Look at the strip across the very top of your homepage and at any pop-up that appears when the page loads, and remove any notice for a date that has passed.",
        "Next, search your business name on Google and read the hours in your Business Profile. If they don't match your real hours, sign in to Google Business Profile, choose Edit profile, then open Hours. For holidays, use Special hours instead of changing your regular schedule.",
        "Then compare those hours to the ones on your contact page and in your footer. When Google and your website show different hours, a customer has no way to know which one to trust, so make all three match."
      ]
    },
    {
      "heading": "A monthly check you can do on your phone",
      "paragraphs": [
        "Set a recurring reminder in your phone calendar for the first Monday of every month. When it goes off, open your website on your phone the way a customer would.",
        "Read the year in the footer. Open the events page and look at the first date. Read every special and banner on the homepage and ask whether it applies today. Tap your phone number and address to make sure they open the dialer and the map. If you have a blog, check the date on the newest post. If that post is more than a year old, take the blog out of your main menu until you have time to write for it.",
        "Write down anything you can't change in your editor yourself, and send the whole list to the person who manages your site in one message."
      ]
    }
  ],
  "faq": [
    [
      "Do I need a copyright year on my website at all?",
      "No. United States law protects your original work whether or not your footer shows a year. You can show only the © symbol and your business name, and then nothing in the footer needs updating each January."
    ],
    [
      "What should I do with an events page if I only hold a few events a year?",
      "Remove the page from your main menu and announce each event on your homepage in the weeks before it happens. Delete the announcement once the event ends so visitors don't find old dates."
    ],
    [
      "How do I show holiday hours on Google without changing my regular hours?",
      "In Google Business Profile, choose Edit profile, open Hours and add the holiday under Special hours. Google shows those hours only for the dates you pick, and your normal schedule applies on every other day."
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
  alternates: { canonical: "/blog/website-looks-abandoned-how-to-fix" },
  title: { absolute: POST.title },
  description: POST.description,
  // Without its own openGraph a post inherits the blog index's "Blog by Elijah Purcell" as
  // og:title, which is what LinkedIn and Medium showed for every post until 9 Nov 2026.
  openGraph: {
    title: POST.title,
    description: POST.description,
    url: "/blog/website-looks-abandoned-how-to-fix",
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
        { name: POST.title, href: "/blog/website-looks-abandoned-how-to-fix" },
      ]} />}
      kicker={POST.category}
      title={POST.title}
      meta="23 December 2026, 5 minute read"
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
        slug: "website-looks-abandoned-how-to-fix",
        title: POST.title,
        description: POST.description,
        published: "2026-12-23",
      }} />
    </PostLayout>
  );
}
