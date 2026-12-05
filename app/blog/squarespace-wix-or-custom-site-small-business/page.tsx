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
  "title": "Squarespace or Wix vs a custom site for a small business",
  "slug": "squarespace-wix-or-custom-site-small-business",
  "description": "A site builder fits a business that wants to edit its own simple site. A custom site fits when you need features or ownership a builder cannot give you.",
  "category": "Guide",
  "lede": "Pick Squarespace or Wix if you want to edit your own site, your needs fit their templates, and you are fine with a monthly plan. Pick a custom site when you need something the builder cannot do or you want to move your site to any host later.",
  "sections": [
    {
      "heading": "When Squarespace or Wix is the right choice",
      "paragraphs": [
        "I build custom sites, and I also set up and fix Squarespace and Wix sites, so I recommend whichever one fits the business. For many local shops, the builder fits.",
        "If your site needs a home page, a services or menu page, your hours, a contact form and a map, both builders handle all of that. You edit text and photos in your browser, and you can change your holiday hours yourself on a Sunday night.",
        "Both companies also run the hosting, apply security updates and provide the certificate that makes your address start with https. You never have to log in to a server.",
        "Each one sells add-ons for common needs. Squarespace owns Acuity Scheduling for appointments, and Wix offers Wix Bookings. A salon or tattoo shop that takes appointments can often stay on a builder and skip custom work entirely."
      ]
    },
    {
      "heading": "When a custom site makes more sense",
      "paragraphs": [
        "A custom site makes sense when the business needs something a template cannot do well.",
        "A dentist might want a new-patient form that sends answers straight into the practice's own system. A contractor might want a quote calculator that uses square footage and material type. A church might want a sermon archive that visitors can filter by speaker and by book of the Bible.",
        "When I build a custom site, I write code for the pages you need and nothing extra. You get the files, and any developer you hire later can move them to another host.",
        "The trade-off is that bigger changes need a developer. I set up an editor so owners can change text, photos and hours on their own. A new page layout or a new feature still takes a developer's time, and you should plan for that cost."
      ]
    },
    {
      "heading": "What happens if you want to leave",
      "paragraphs": [
        "Ask about leaving before you sign up for anything. Moving a site later costs time, and some platforms make it harder than others.",
        "Wix does not offer a way to export a whole site and run it on another host. If you leave Wix, you rebuild the pages somewhere else.",
        "Squarespace has an export tool on the Import and Export page in its settings. It creates a file you can load into WordPress, and it brings over only some of your content. Your design and your store products need a rebuild.",
        "With either route, buy your domain at a domain registrar under your own name and your own email. You can then point that domain at a new site any time, without asking a former designer for access."
      ]
    },
    {
      "heading": "Compare the costs over a few years",
      "paragraphs": [
        "Builders charge a monthly or yearly plan. Open the pricing page and read what each tier includes. Online booking, store checkout and removing the builder's branding often require a higher tier than the one the page lists first.",
        "A custom site costs more at the start because you pay for the build. After launch you pay for hosting, the domain and any changes you ask for.",
        "Ask any developer, including me, for a written quote that lists the build price, the monthly hosting cost, who pays for the domain, and the hourly rate for changes after launch. Then add up three years of each option side by side before you decide. Keep the quotes and plan details in one folder so you can compare them later."
      ]
    },
    {
      "heading": "Checks you can run on your site this week",
      "paragraphs": [
        "Open your site on your phone with Wi-Fi turned off. Time how long it takes for your business name and hours to appear on the home page.",
        "Then go to pagespeed.web.dev, paste in your address and read the mobile report. If it flags large images, upload smaller versions of your photos. That fix works on Squarespace, Wix and custom sites alike.",
        "Next, log in to the account where you bought your domain. Confirm it uses your name and an email address you control. If a past designer or employee holds it, ask them to transfer it to you this week while you can still reach them.",
        "Last, write down three things you wish your site did. Check whether Acuity Scheduling, Wix Bookings or another builder add-on covers each one. If they cover all three, stay on your builder. If two or more need workarounds, bring that list to a developer and ask what each item would cost to build."
      ]
    }
  ],
  "faq": [
    [
      "Can I switch from Wix to a custom site later?",
      "Yes, but plan to rebuild the pages, because Wix has no tool that exports a whole site. Keep copies of your text and photos on your own computer so the rebuild goes faster."
    ],
    [
      "Is a custom site faster than Squarespace or Wix?",
      "It depends on how someone set up each one. Large photos and stacks of add-ons slow any site down. Run your page through PageSpeed Insights at pagespeed.web.dev to see what slows yours."
    ],
    [
      "Can I update a custom site myself?",
      "Yes, if the developer sets up an editor for text, photos and hours. Ask before the build which changes you can make on your own and which need the developer."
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
  alternates: { canonical: "/blog/squarespace-wix-or-custom-site-small-business" },
  title: { absolute: POST.title },
  description: POST.description,
  // Without its own openGraph a post inherits the blog index's "Blog by Elijah Purcell" as
  // og:title, which is what LinkedIn and Medium showed for every post until 9 Nov 2026.
  openGraph: {
    title: POST.title,
    description: POST.description,
    url: "/blog/squarespace-wix-or-custom-site-small-business",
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
        { name: POST.title, href: "/blog/squarespace-wix-or-custom-site-small-business" },
      ]} />}
      kicker={POST.category}
      title={POST.title}
      meta="5 December 2026, 4 minute read"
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
        slug: "squarespace-wix-or-custom-site-small-business",
        title: POST.title,
        description: POST.description,
        published: "2026-12-05",
      }} />
    </PostLayout>
  );
}
