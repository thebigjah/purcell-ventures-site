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
  "title": "Questions to ask a web designer before you pay",
  "slug": "questions-to-ask-a-web-designer-before-you-pay",
  "description": "Ask who will own the domain and hosting, who holds the logins, what the price covers, and how you can leave. Here are the questions and the answers to expect.",
  "category": "Guide",
  "lede": "Before you pay anyone to build or fix your website, ask who will own the domain, who will hold the logins, what the price covers in writing, what happens after launch, and how you can leave. The answers tell you whether you will control your own site.",
  "sections": [
    {
      "heading": "Who will own my domain name?",
      "paragraphs": [
        "Your domain name is the address people type to reach you, like yourshop.com. Ask the person you hire whose name and email will go on the registration. The right answer is yours. When I set up a domain for a client, I create the account in the owner's name with the owner's email, and I ask for my own access as a helper.",
        "You can check this yourself today if you already have a site. Go to lookup.icann.org, type your domain, and read the Registrant section. Many registrars hide the owner's details behind a privacy service, so also read the Registrar line. That line tells you which company holds your domain. Then try to log in to that company's website with your own email. If you cannot get in, find out who can.",
        "Hosting works the same way. Ask whose account the site will live on and whose card will pay the bill. If the builder wants to host it on their own account, ask them to write that down along with what it costs to move the site out later."
      ]
    },
    {
      "heading": "Who will have the passwords when the job ends?",
      "paragraphs": [
        "A website touches several accounts: the domain registrar, the hosting company, the website editor, your business email, Google Analytics and Google Search Console. Ask for a written list of every account the project will use and who owns each one.",
        "Ask the builder to add themselves as a user on each account under their own login. Most tools have a page for this. In Google Analytics, open Admin, then Account access management. In Google Search Console, open Settings, then Users and permissions. You stay the owner, and you can remove them yourself when the work ends.",
        "Keep your own passwords in a password manager or a notebook in a locked drawer. Do not send them over text or email."
      ]
    },
    {
      "heading": "What exactly does the price cover?",
      "paragraphs": [
        "Ask for a written quote that lists each page, each feature and each task. A clear quote names things like a contact form that sends to a specific email address, a menu page, or online booking. A vague line such as 'website design' leaves room for surprise bills later.",
        "Ask how many rounds of changes the price includes and what a change after that costs.",
        "Ask what you pay up front and what you pay at the end. A deposit before work starts is normal. Paying the full amount before you see anything gives you less say if the project stalls.",
        "Ask who supplies the photos and the written text. If the builder uses stock photos, ask whether the license covers your business and whether it stays with you."
      ]
    },
    {
      "heading": "What happens after the site goes live?",
      "paragraphs": [
        "Websites need care after launch. Plugins and themes need updates, contact forms can stop sending, and hosting plans renew. Ask who handles each of those jobs and what it costs per month or per year.",
        "Ask how backups work. You want to hear where the backup files live, how often the site saves a copy, and whether you can download a copy yourself. If the builder says the host handles it, ask them to show you the backup page in the hosting dashboard.",
        "Ask how you will request a fix and how fast they usually reply. Then ask them to show you how to make small edits yourself, such as changing your hours. A short walkthrough of the editor at launch saves you a phone call every time your holiday hours change."
      ]
    },
    {
      "heading": "How can I leave if it stops working out?",
      "paragraphs": [
        "Ask this one directly and listen to how they answer. A builder who plans to treat you fairly will explain the exit without hesitation.",
        "Ask whether you can download a full copy of the site, including the files and the database, and move it to another host. Some site builders keep your design on their own platform. That can still be a fine choice, and you should know it before you pay.",
        "Ask whether the contract includes a cancellation clause and what you owe if you end it early. Get that answer in the same written agreement as the price."
      ]
    },
    {
      "heading": "What to do this week",
      "paragraphs": [
        "If you have a website now, look up your domain on lookup.icann.org and confirm you can log in to the registrar with your own email. If you plan to hire someone soon, copy the headings from this post into a note on your phone and bring them to the first meeting.",
        "Write the answers down while they talk. A builder who answers each question plainly and puts it in writing gives you a solid reason to trust them with your money."
      ]
    }
  ],
  "faq": [
    [
      "Who should own my website's domain name?",
      "You should. The registration should list your name or business name and your email, and you should be able to log in to the registrar account yourself. Your web builder can have their own access as a helper on that account."
    ],
    [
      "Should I give my web designer my passwords?",
      "Give them their own login on each account. Google Analytics, Google Search Console and most hosting dashboards let you add a user, and you can remove that user yourself when the work ends."
    ],
    [
      "How do I check who owns my domain?",
      "Go to lookup.icann.org, type your domain and read the Registrant and Registrar sections. Then try to log in to that registrar with your own email. If you cannot, find out who holds the account."
    ],
    [
      "What should a website quote include?",
      "A written list of every page, feature and task, the rounds of changes included, what you pay up front and at the end, and who supplies the photos and text. It should also say what you owe if you cancel early."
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
  alternates: { canonical: "/blog/questions-to-ask-a-web-designer-before-you-pay" },
  title: { absolute: POST.title },
  description: POST.description,
  // Without its own openGraph a post inherits the blog index's "Blog by Elijah Purcell" as
  // og:title, which is what LinkedIn and Medium showed for every post until 9 Nov 2026.
  openGraph: {
    title: POST.title,
    description: POST.description,
    url: "/blog/questions-to-ask-a-web-designer-before-you-pay",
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
        { name: POST.title, href: "/blog/questions-to-ask-a-web-designer-before-you-pay" },
      ]} />}
      kicker={POST.category}
      title={POST.title}
      meta="17 December 2026, 5 minute read"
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
        slug: "questions-to-ask-a-web-designer-before-you-pay",
        title: POST.title,
        description: POST.description,
        published: "2026-12-17",
      }} />
    </PostLayout>
  );
}
