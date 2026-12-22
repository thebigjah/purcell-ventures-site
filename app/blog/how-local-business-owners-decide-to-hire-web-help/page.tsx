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
  "title": "How local business owners decide to hire web help",
  "slug": "how-local-business-owners-decide-to-hire-web-help",
  "description": "Local owners hire web help when one visible problem costs them, and they pick the person who explains it plainly and keeps accounts in their name.",
  "category": "Business",
  "lede": "Local owners usually hire web help when one specific problem costs them something they can see. They choose the person who explains it in plain words. Running Purcell Ventures as a first-year student at the University of Alabama has taught me that clear logins, a clear scope and clear hours decide the rest.",
  "sections": [
    {
      "heading": "One specific problem starts the conversation",
      "paragraphs": [
        "Owners around Tuscaloosa usually reach out about one thing they noticed. The menu on the site shows old prices. Google lists the wrong Sunday hours. The booking button opens a blank page. The contact form sends messages to an inbox nobody checks.",
        "That one problem decides whether they hire anyone at all. A general feeling that the site looks dated rarely moves an owner to act. A broken form that a customer mentions at the register gets their attention right away.",
        "You can find your own version of this problem this afternoon. Open your website on your phone and tap every button on the home page. Fill out your own contact form and confirm the message lands in your inbox. Search your business name on Google Maps and read your hours out loud."
      ]
    },
    {
      "heading": "Owners want to know who holds the logins",
      "paragraphs": [
        "The next question I hear is some version of who will control the site after the work ends. Owners have good reason to ask. A past designer may have registered the domain under their own email, and then the owner can't renew it or move it without tracking that person down.",
        "I set up every account in the owner's name and email, and I ask the owner to add me as a user. The owner can remove me at any time without asking me for anything.",
        "Check three logins this week. First, sign in to the company that holds your domain, such as GoDaddy, Namecheap or Squarespace Domains, and confirm the account email belongs to you. Second, sign in to the tool that runs your site, such as Wix, Squarespace or WordPress, and do the same. Third, open your Google Business Profile, go to Business Profile settings, then People and access, and confirm you appear as the primary owner."
      ]
    },
    {
      "heading": "Plain explanations earn trust",
      "paragraphs": [
        "When owners meet a first-year student, they want proof that I understand their business. The proof that works best is a plain explanation of the job.",
        "I tell them what is broken, what I will change, and how they can check the result on their own phone. If I use a term like DNS or SSL, I say what it does in one sentence and move on.",
        "Use this test with anyone you consider hiring. Ask them to explain the fix as if you will repeat it to your staff the next morning. If you can't repeat it after the call, ask them to explain it again until you can."
      ]
    },
    {
      "heading": "A written scope helps owners say yes",
      "paragraphs": [
        "Owners decide faster when the whole job fits on one page. I write down which pages change, what each change is, when the work ends and how the owner signs off.",
        "The scope also covers what happens afterward. It lists who keeps each login, how the owner gets a copy of every file, and what happens if they stop working with me.",
        "Before you call anyone, write your own short version. List the problem you found, the pages it touches and the result you want a customer to see. Bring that note to the first conversation so the talk stays on your business."
      ]
    },
    {
      "heading": "Clear hours matter to busy owners",
      "paragraphs": [
        "My week includes classes, exams and study time, so I tell owners up front when I answer messages and how they can reach me for something urgent. A clear answer lets an owner plan around it.",
        "I also meet owners in person around Tuscaloosa when I can. Looking at the site on the owner's own phone at their counter shows me exactly what their customers see.",
        "Ask anyone you hire two questions in writing. When do you answer messages? Who handles an urgent problem, such as a site that won't load on a Friday night? Save the reply in the same folder as your logins."
      ]
    },
    {
      "heading": "Your checklist for this week",
      "paragraphs": [
        "Set aside one afternoon and work through this list.",
        "Submit your own contact form and confirm the email arrives. Read your hours on Google Maps and correct any mistakes through your Google Business Profile. Sign in to your domain account and your website builder and confirm both use your email. Write a short note that names the one problem you most want fixed and the pages it affects.",
        "When you finish, you will know exactly what to ask for, and you will own every account that a helper needs to touch."
      ]
    }
  ],
  "faq": [
    [
      "What should I check before I hire someone to fix my website?",
      "Confirm that you own the logins for your domain, your website builder and your Google Business Profile. Then write down the one problem you want fixed and the pages it touches."
    ],
    [
      "How do I know if I own my domain name?",
      "Sign in to the company that holds your domain, such as GoDaddy, Namecheap or Squarespace Domains. If the account uses your email and you can see the renewal settings, you control the domain."
    ],
    [
      "Should a web designer have my main password?",
      "Add the designer as a user or manager under your own account instead. You keep your main password, and you can remove their access at any time."
    ],
    [
      "Is it smart to hire a student to work on my website?",
      "Judge a student by the same standards as anyone else. Look for plain explanations, a written scope, accounts set up in your name and clear answers about when they respond to messages."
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
  alternates: { canonical: "/blog/how-local-business-owners-decide-to-hire-web-help" },
  title: { absolute: POST.title },
  description: POST.description,
  // Without its own openGraph a post inherits the blog index's "Blog by Elijah Purcell" as
  // og:title, which is what LinkedIn and Medium showed for every post until 9 Nov 2026.
  openGraph: {
    title: POST.title,
    description: POST.description,
    url: "/blog/how-local-business-owners-decide-to-hire-web-help",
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
        { name: POST.title, href: "/blog/how-local-business-owners-decide-to-hire-web-help" },
      ]} />}
      kicker={POST.category}
      title={POST.title}
      meta="22 December 2026, 4 minute read"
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
        slug: "how-local-business-owners-decide-to-hire-web-help",
        title: POST.title,
        description: POST.description,
        published: "2026-12-22",
      }} />
    </PostLayout>
  );
}
