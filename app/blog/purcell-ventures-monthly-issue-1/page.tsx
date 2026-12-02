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
  "title": "Purcell Ventures Monthly, Issue 1: what is inside",
  "slug": "purcell-ventures-monthly-issue-1",
  "description": "I published Issue 1 of Purcell Ventures Monthly on 1 December 2026. Here are its six stories, from Rufus Rideshare to PV Card, and where to read them.",
  "category": "News",
  "lede": "On 1 December 2026 I published Issue 1 of Purcell Ventures Monthly, a magazine about the work my company does. It has six stories: my founder's letter, Red Pencil, Rufus Rideshare, the Press, the first job to hand an AI agent, and PV Card.",
  "sections": [
    {
      "heading": "Why I started a magazine",
      "paragraphs": [
        "Purcell Ventures builds AI systems and custom software for small businesses, advises owners on where AI fits their work, and builds websites when a business needs one. Most of that work never shows on a website, so I wanted one place where clients and partners can see what we built and why.",
        "Each issue brings readers up to date on the company and its projects. I edit every issue, and I write the founder's letter myself. Four AI writers inside COSMIC, the agent system I built, research and draft the features for Purcell Ventures Press, and I read and approve every piece before it publishes."
      ]
    },
    {
      "heading": "My founder's letter",
      "paragraphs": [
        "The letter explains why I started the company. I watched people with more money or better technology win customers away from mom-and-pop owners who had served their towns for decades. An owner who keeps inventory with pen and paper spends hours that software would save, and I want small owners to have the AI tools and custom software that larger competitors already pay for.",
        "I filed the company in Georgia in April 2025 and run it from Tuscaloosa, where I study psychology and data science in the Honors College at The University of Alabama."
      ]
    },
    {
      "heading": "Rufus Rideshare, our first App Store app",
      "paragraphs": [
        "A student at Georgia College & State University asked me in September 2026 for a way to help students get rides from other students they can see and choose. Apple approved Rufus for the App Store on 8 October 2026.",
        "Everyone signs in with a school email address, so riders only see other students. Before a rider says yes, the app shows the driver, the car and the last four digits of its plate. One tap shares a ride with a friend or parent, and Rufus takes no money: a driver suggests a gas share, and the two students settle it themselves."
      ]
    },
    {
      "heading": "How PV Card fixes the save button",
      "paragraphs": [
        "I hand out a business card with an NFC chip inside. People tapped it, saw my contact on their iPhone, pressed the blue checkmark and assumed it saved. On that screen the checkmark closes the preview, and the contact goes nowhere.",
        "So I built PV Card, an iPhone app with an App Clip. Tap the card, press Open, and my details land on the New Contact screen, where the checkmark does save. Android phones still get a web card with one Save contact button."
      ]
    },
    {
      "heading": "What Red Pencil and the Press do",
      "paragraphs": [
        "Red Pencil is an editor we are building to catch the habits that make writing read as machine-made. A rule-based scan flags em dashes, semicolons and stock phrases, a language model rewrites the flagged sentences, and every change shows as struck and inserted words with a one-line reason. It is not public yet.",
        "The Press runs fourteen papers, from The Tuscaloosa Storefront to Closing Date, which lists open scholarships by deadline. The issue explains who writes them and the house rule that a quotation runs only if the person wrote those exact words."
      ]
    },
    {
      "heading": "The first job to hand an AI agent",
      "paragraphs": [
        "The last feature is for owners curious about AI agents. An agent takes a goal and works through the steps using accounts you connect, such as an inbox or a spreadsheet. The best first jobs come up every week and end in a draft a person reads, like reminder texts for tomorrow's bookings.",
        "Anything that moves money stays with a person, and so do replies to upset customers. The story ends with a first test: write instructions for one weekly job, run the agent on last week's emails that you already answered, and compare its drafts with what you sent."
      ]
    }
  ],
  "faq": [
    [
      "Where can I read Purcell Ventures Monthly?",
      "Issue 1 is free to read at purcellventures.co/monthly/2026-12, and purcellventures.co/monthly lists every issue."
    ]
  ],
  "image": "/monthly/issue-1-cover.jpg",
  "imageAlt": "Cover of Purcell Ventures Monthly, Issue 1: Elijah Purcell in a doorway, with cover lines for Red Pencil, Rufus Rideshare and the Press",
  "ogImage": "/monthly/og-issue-1.png",
  "closing": "The full issue has every story with its sources. [Read Issue 1 of Purcell Ventures Monthly](/monthly/2026-12)."
};

// One [anchor](/path) per paragraph becomes a Link: the cluster pillar link (blog.py LINK_MD).
function linked(t: string) {
  const m = t.match(/^([\s\S]*?)\[([^\]]+)\]\((\/[a-z0-9\/-]*)\)([\s\S]*)$/);
  if (!m) return t;
  return <>{m[1]}<Link href={m[3]}>{m[2]}</Link>{m[4]}</>;
}

export const metadata = {
  alternates: { canonical: "/blog/purcell-ventures-monthly-issue-1" },
  title: { absolute: POST.title },
  description: POST.description,
  // Without its own openGraph a post inherits the blog index's "Blog by Elijah Purcell" as
  // og:title, which is what LinkedIn and Medium showed for every post until 9 Nov 2026.
  openGraph: {
    title: POST.title,
    description: POST.description,
    url: "/blog/purcell-ventures-monthly-issue-1",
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
        { name: POST.title, href: "/blog/purcell-ventures-monthly-issue-1" },
      ]} />}
      kicker={POST.category}
      title={POST.title}
      meta="2 December 2026, 3 minute read"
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
        slug: "purcell-ventures-monthly-issue-1",
        title: POST.title,
        description: POST.description,
        published: "2026-12-02",
      }} />
    </PostLayout>
  );
}
