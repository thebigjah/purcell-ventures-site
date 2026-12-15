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
  "title": "Website redesign or fixes: four questions to decide",
  "slug": "website-redesign-or-fixes-four-questions",
  "description": "You can decide between a website redesign and targeted fixes yourself by answering four questions about editing, phones, accuracy and ownership.",
  "category": "Guide",
  "lede": "Your site needs a full redesign when you cannot edit it, it fails on a phone, or you do not control the domain and hosting. If you can log in, the site works on your phone, and you own the accounts, a few targeted fixes usually cover what you need.",
  "sections": [
    {
      "heading": "Can you change your hours yourself today?",
      "paragraphs": [
        "I start every site review with this test. Try to log in to your site's editor and change your business hours. On Squarespace, go to squarespace.com and click Log in. On Wix, go to wix.com and click Log In. On WordPress, add /wp-admin to the end of your web address.",
        "If you get in, change the hours, click Save or Publish, and see the change on the live site, you pass. If you have no login, or the person who built the site holds the only password, write that down. A site you cannot edit falls out of date, and that problem keeps coming back no matter how many small fixes you pay for.",
        "Some older sites run on code the builder wrote by hand, with no editor at all. Every change then goes through a developer. That setup leans toward a redesign onto a platform you can manage yourself."
      ]
    },
    {
      "heading": "Does the site work on your phone?",
      "paragraphs": [
        "Open your site on your own phone, the way a customer would. Do three things. Tap your phone number and see whether the dialer opens. Open the menu and visit every page. Fill out your contact form and send yourself a test message, then check that it reaches your inbox.",
        "Watch for text you have to pinch to read, buttons that sit too close together, and pages that scroll sideways. Then go to pagespeed.web.dev, paste in your address, and look at the Mobile tab. The report names specific problems, such as oversized images.",
        "Slow images, a broken form or a phone number that does not open the dialer are targeted fixes. A layout that shrinks the whole desktop page onto the phone screen usually means the site came from before phone-friendly design. Patching that one page at a time takes more work than rebuilding."
      ]
    },
    {
      "heading": "Does the site describe the business you run now?",
      "paragraphs": [
        "Print your home page and your services page, or open them next to a notepad. Read every line and mark anything that no longer matches the business. Check prices, staff names, the list of services, hours, the address and the photos of your space.",
        "If your marks cover a few lines here and there, you have an editing job. If you changed what you sell, moved, rebranded or added a whole line of work, the pages and the menu may not fit the business anymore.",
        "If you started as a plumber and now do full remodels, you need new pages, new photos and a new menu layout. At that point a redesign often makes more sense than rewriting old pages one by one."
      ]
    },
    {
      "heading": "Do you own the domain and the hosting account?",
      "paragraphs": [
        "Find out who holds the accounts for your domain name and your hosting. Search your email for receipts from a registrar such as GoDaddy, Namecheap, Squarespace Domains or Cloudflare. Then enter your web address at lookup.icann.org to see the registrar on record.",
        "You want your name or your business's name on the domain, with an email address you check. You also want your own login to the hosting account. If a former employee, a relative or a past web designer controls either one, get access back before you spend money on anything else.",
        "This question matters more than the other three. A new site on a domain you do not control puts the new work at risk too. Fixing ownership comes first on either path."
      ]
    },
    {
      "heading": "How to read your answers",
      "paragraphs": [
        "Mark each question pass or fail. If all four pass, list the specific problems you found and fix them one at a time. Start with anything that stops a customer from calling, booking or finding your address.",
        "If question one or question two fails, a redesign is likely the better use of your money. Those two failures affect every page, and small fixes leave the real problem in place.",
        "If only question three fails, decide by size. A few outdated lines call for edits. A business that changed what it sells calls for new pages and often a new layout.",
        "If question four fails, fix access first. Then go back through the other three questions with the accounts in your hands."
      ]
    },
    {
      "heading": "Write it down before you get a quote",
      "paragraphs": [
        "Put your answers on one page. Add screenshots of anything that looked broken on your phone. Note the platform name, the registrar name and who holds each login.",
        "That page gives any web designer what they need to quote the right job. It also keeps you from paying for a rebuild when a short list of fixes would do."
      ]
    }
  ],
  "faq": [
    [
      "How do I know if my website needs a redesign?",
      "Your website likely needs a redesign if you cannot edit it yourself, it shrinks or breaks on a phone, or your business changed enough that the pages no longer fit. Old hours, slow images or a broken form call for targeted fixes instead."
    ],
    [
      "What should I fix first on my business website?",
      "Fix access first. Make sure you own the domain and have your own login to the hosting and the site editor. After that, fix anything that stops a customer from calling, booking or finding your address on a phone."
    ],
    [
      "How can I check my website on a phone for free?",
      "Open the site on your own phone, tap the phone number, visit every page and send a test message through the contact form. Then paste your address into pagespeed.web.dev and read the Mobile tab for specific problems."
    ],
    [
      "How do I find out who owns my domain name?",
      "Search your email for receipts from a registrar such as GoDaddy, Namecheap or Cloudflare, and enter your web address at lookup.icann.org. The domain should list your name or your business's name with an email address you check."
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
  alternates: { canonical: "/blog/website-redesign-or-fixes-four-questions" },
  title: { absolute: POST.title },
  description: POST.description,
  // Without its own openGraph a post inherits the blog index's "Blog by Elijah Purcell" as
  // og:title, which is what LinkedIn and Medium showed for every post until 9 Nov 2026.
  openGraph: {
    title: POST.title,
    description: POST.description,
    url: "/blog/website-redesign-or-fixes-four-questions",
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
        { name: POST.title, href: "/blog/website-redesign-or-fixes-four-questions" },
      ]} />}
      kicker={POST.category}
      title={POST.title}
      meta="15 December 2026, 5 minute read"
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
        slug: "website-redesign-or-fixes-four-questions",
        title: POST.title,
        description: POST.description,
        published: "2026-12-15",
      }} />
    </PostLayout>
  );
}
