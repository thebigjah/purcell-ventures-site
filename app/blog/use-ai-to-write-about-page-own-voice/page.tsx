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
  "title": "Use AI to write your About page in your own voice",
  "slug": "use-ai-to-write-about-page-own-voice",
  "description": "Write your About page notes yourself, paste them into the AI with a sample of how you talk, and ask it to edit for order and clarity. Then check every fact.",
  "category": "Guide",
  "lede": "Write the first draft yourself, even if it is rough, then paste it into an AI tool like ChatGPT or Claude with a sample of how you actually talk. Ask the AI to fix order, grammar and length while keeping your words. Then check every name, date and fact before you publish.",
  "sections": [
    {
      "heading": "Write your notes before you open the AI",
      "paragraphs": [
        "Open a blank Google Doc or a note on your phone. Answer these questions in whatever words come to you: Why did you start this business? What do you do on a normal day? What do customers thank you for? Who works with you, and what does each person handle?",
        "Write the way you would answer a customer standing at your counter. Typos are fine. Half sentences are fine. The AI needs your phrases, your stories and your facts, and it has no way to come up with the real ones on its own.",
        "If typing feels slow, talk instead. In Google Docs on Chrome, open the Tools menu, click Voice typing, and answer the same questions out loud. The doc types what you say."
      ]
    },
    {
      "heading": "Give the AI a sample of how you talk",
      "paragraphs": [
        "Paste your notes into the chat. Below them, paste something else you wrote in your normal voice, such as a Facebook post, a reply to a Google review, or a text you sent a regular customer. The AI uses that sample to match your sentence length and word choice.",
        "Then tell it who reads the page and what the page should do. Here is a prompt you can copy and adjust: Here are my notes for the About page of my barbershop in Northport. The people reading it are new customers deciding whether to book. Below the notes is a Facebook post I wrote, so you can match how I talk. Edit my notes into an About page under 300 words. Keep my phrases wherever you can. Do not add any facts, awards, years or claims that are missing from my notes. Use short paragraphs and plain words.",
        "Anthropic's AI Fluency framework calls this step description, which means stating your goal, your reader and your limits clearly enough that the AI can give you something useful. The line telling it to add no new facts does the most work. Without that line, chatbots tend to fill gaps with confident details that never happened."
      ]
    },
    {
      "heading": "Compare the draft to your notes line by line",
      "paragraphs": [
        "Put your notes and the AI draft side by side. For each sentence in the draft, find the part of your notes it came from. If you cannot find a source, delete the sentence or rewrite it with a real detail from your business.",
        "Watch for words you never say out loud. AI drafts lean on words like passionate, dedicated, journey and elevate. If a regular customer would raise an eyebrow hearing you say it, swap in the word you actually use.",
        "You can also make the AI show its changes. Type this: List every sentence where you changed my wording, and put my original next to your version. Then pick whichever version sounds more like you."
      ]
    },
    {
      "heading": "Check every fact before you publish",
      "paragraphs": [
        "AI models can state wrong things with full confidence. Check the year you opened, your address, your hours, any license or certification, and the spelling of every staff name against your own records, your Google Business Profile, or the license lookup on your state board's website.",
        "A model only knows the text it learned from, which stops at a training cutoff date its maker publishes, plus whatever you paste into the chat. It cannot know you moved last spring or hired a new stylist unless your notes say so. Put every current detail in your notes."
      ]
    },
    {
      "heading": "Keep private details out of the chat",
      "paragraphs": [
        "Your About page is public, so most of what goes into it is safe to share. Leave out anything you would not post on the page itself, including customer names, home addresses, private phone numbers, passwords and account logins.",
        "If you want to name an employee or tell a customer's story on the page, ask that person first. Get the yes in a text so you have a record of it."
      ]
    },
    {
      "heading": "Read it out loud, then publish it",
      "paragraphs": [
        "Read the final version out loud. Anywhere you stumble, rewrite that sentence using the words you just said instead of the words on the screen. You own every line on the page, whether you typed it or the AI did.",
        "Then open your site editor in Wix, Squarespace, WordPress or Shopify, find the About page, and paste the text in. Add one real photo of you or your team at work. When your hours, staff or services change, update the page that same week."
      ]
    }
  ],
  "faq": [
    [
      "Which AI tool should I use to write my About page?",
      "Any general chatbot such as ChatGPT, Claude or Gemini can handle this job. Your notes and your prompt matter more than the tool, so use the one you already have an account for."
    ],
    [
      "Can AI write my About page if I give it no information?",
      "It will produce a page, but the details will be generic or made up. Give it your own rough notes first so the finished page contains real facts about your business."
    ],
    [
      "How do I keep an AI-written About page from sounding fake?",
      "Paste in something you already wrote, like a Facebook post, and tell the AI to keep your phrases. Then cut any word you would never use in conversation with a customer."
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
  alternates: { canonical: "/blog/use-ai-to-write-about-page-own-voice" },
  title: { absolute: POST.title },
  description: POST.description,
  // Without its own openGraph a post inherits the blog index's "Blog by Elijah Purcell" as
  // og:title, which is what LinkedIn and Medium showed for every post until 9 Nov 2026.
  openGraph: {
    title: POST.title,
    description: POST.description,
    url: "/blog/use-ai-to-write-about-page-own-voice",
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
        { name: POST.title, href: "/blog/use-ai-to-write-about-page-own-voice" },
      ]} />}
      kicker={POST.category}
      title={POST.title}
      meta="16 December 2026, 4 minute read"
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
        slug: "use-ai-to-write-about-page-own-voice",
        title: POST.title,
        description: POST.description,
        published: "2026-12-16",
      }} />
    </PostLayout>
  );
}
