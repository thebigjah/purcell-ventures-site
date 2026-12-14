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
  "title": "Why AI gives different answers to the same question",
  "slug": "why-ai-gives-different-answers",
  "description": "AI tools pick each word with some chance and read everything in the chat. A saved prompt with your facts and format gives you consistent answers.",
  "category": "Guide",
  "lede": "AI chat tools write each answer one word at a time and let chance play a small part in every word they pick. They also read everything else in the conversation. Ask the same question twice and you can get two different answers. You can get consistent results when you control what the tool reads.",
  "sections": [
    {
      "heading": "Why the same question gets two answers",
      "paragraphs": [
        "When you type a question, the tool writes its reply one word at a time. At each step it ranks the words that could come next and picks one, and chance plays a small part in that pick. Two runs of the same question can take different turns early, and every word after that follows the new path.",
        "The regular chat apps such as ChatGPT and Claude do not offer a switch that turns this chance off. Other things change the answer too. The tool reads the earlier messages in the chat, so an old conversation about your lunch menu can shape a new question about your catering page. Memory features carry details from past chats into new ones. The companies behind these tools also update their models, so a prompt that worked in spring may behave differently in fall."
      ]
    },
    {
      "heading": "Start a fresh chat for each repeat task",
      "paragraphs": [
        "If you use AI for the same job every week, such as the Friday specials post or replies to Google reviews, open a new chat each time. A clean chat means the tool reads only what you give it.",
        "ChatGPT keeps a memory of past conversations. Open Settings, then Personalization, then Manage memories to see what it saved, and delete anything that has nothing to do with your business work. For a one-off task, turn on Temporary Chat at the top of a new ChatGPT conversation so the tool skips memory for that chat."
      ]
    },
    {
      "heading": "Save one prompt and reuse it word for word",
      "paragraphs": [
        "When you type the request from scratch each time, the input changes, and a changed input gives the tool more room to change its answer. Write the prompt once, save it in your phone's notes app or a shared document, and paste the same text every time.",
        "Anthropic's AI Fluency framework teaches that useful output depends on the context you give the tool. A good saved prompt covers four things: who the work is for, what a good result looks like, one example you liked, and the limits the tool must follow.",
        "Here is one a salon owner could keep: \"Write an Instagram caption for a client's new haircut. Our followers are local clients who book cuts and color. Keep it under 40 words, friendly and plain. Use one emoji at most. Leave out prices. Here is a caption we liked: [paste it].\" Each week, you add only the details of the new photo."
      ]
    },
    {
      "heading": "Give the tool the facts it cannot know",
      "paragraphs": [
        "An AI model knows what it learned in training, up to a cutoff date, plus whatever you put in the chat. It has no way to know you changed your hours last month or added a brisket plate. When it lacks a fact, it may guess, and it writes the guess in the same confident tone as everything else.",
        "Keep a short fact sheet in the same note as your saved prompt: current hours, prices, your service list and your address. Paste both into the chat together.",
        "Before you post anything, read the answer against that fact sheet. Check every name, number, date and quote. The tool can state a wrong detail as smoothly as a right one, and you answer for whatever goes out under your business name."
      ]
    },
    {
      "heading": "Put your standing rules in the settings",
      "paragraphs": [
        "Both major chat tools let you save rules the tool reads before it answers. In ChatGPT, open Settings, then Personalization, then Custom instructions, and add your business name, your tone and any words you want the tool to avoid. In Claude, create a Project for your business and add the same rules under the project instructions. Every chat you start inside that project begins from those rules.",
        "Leave customer names, phone numbers, passwords and payment details out of prompts and settings. Put that kind of data in only after you confirm your tool's plan and privacy settings allow it."
      ]
    },
    {
      "heading": "Test your prompt this week",
      "paragraphs": [
        "Pick one task you repeat. Write the saved prompt and fact sheet, open three fresh chats, and run the prompt in each one. Put the three replies side by side.",
        "If a reply breaks one of your rules or gets a fact wrong, add a line to the prompt that covers it and run the test again. When all three replies use your facts and your format, save that version and use it as written."
      ]
    }
  ],
  "faq": [
    [
      "Why does ChatGPT give a different answer when I ask the same thing twice?",
      "ChatGPT picks each word of its reply with some chance involved, and it also reads earlier messages and saved memories. Starting a fresh chat and pasting the same saved prompt each time removes the differences you control."
    ],
    [
      "Can I make an AI chat tool give the exact same answer every time?",
      "The regular chat apps have no switch that turns off the chance in each answer. You can get replies that follow the same facts and format by reusing one saved prompt, starting fresh chats, and putting standing rules in ChatGPT's custom instructions or a Claude Project."
    ],
    [
      "Should I trust what an AI tool says about my own business?",
      "Check it first. The tool knows only its training data up to a cutoff date and what you paste in, so give it your current hours, prices and services, then compare its answer against that list before you post."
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
  alternates: { canonical: "/blog/why-ai-gives-different-answers" },
  title: { absolute: POST.title },
  description: POST.description,
  // Without its own openGraph a post inherits the blog index's "Blog by Elijah Purcell" as
  // og:title, which is what LinkedIn and Medium showed for every post until 9 Nov 2026.
  openGraph: {
    title: POST.title,
    description: POST.description,
    url: "/blog/why-ai-gives-different-answers",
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
        { name: POST.title, href: "/blog/why-ai-gives-different-answers" },
      ]} />}
      kicker={POST.category}
      title={POST.title}
      meta="14 December 2026, 4 minute read"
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
        slug: "why-ai-gives-different-answers",
        title: POST.title,
        description: POST.description,
        published: "2026-12-14",
      }} />
    </PostLayout>
  );
}
