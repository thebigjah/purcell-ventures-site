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
  "title": "What is a context window and why do AI chats drift?",
  "slug": "what-is-a-context-window-ai-chats-drift",
  "description": "A context window is the text an AI model can read at once. Long chats make early details less reliable, so start a fresh chat with a summary of what matters.",
  "category": "Guide",
  "lede": "A context window is the amount of text an AI model can read at one time, including your messages, its replies and any files you paste. When a conversation grows long, the model handles early instructions less reliably and starts to drift. The fix is simple: start a new chat with a short summary.",
  "sections": [
    {
      "heading": "What a context window holds",
      "paragraphs": [
        "Every time you send a message, the AI tool sends the model the whole conversation so far. That includes your first message, every reply, every pasted email and every uploaded PDF. The model reads all of it again before it writes the next answer.",
        "The context window sets a limit on how much text fits in that bundle. Tools count it in tokens, which are small chunks of words. Most chat apps do not show the count, and the limit applies either way.",
        "A model also knows nothing outside that window except what it learned in training, and that training stops at a cutoff date. If you want it to use your current hours, menu prices or holiday schedule, you have to paste them in."
      ]
    },
    {
      "heading": "Why long conversations drift",
      "paragraphs": [
        "Two things happen as a chat gets long. First, the tool may run out of room. Some tools drop the oldest messages or replace them with a summary the model writes for itself. Your instruction from the start of the chat may no longer sit in front of the model at all.",
        "Second, even when everything still fits, models handle a huge amount of text less reliably than a short message. An instruction you gave early can lose out to a draft you pasted later. If you rewrote your About page several times in one chat, the model may mix lines from every version.",
        "You will see it in specific ways. The AI goes back to a tone you already rejected. It forgets that your shop closes on Mondays. It brings back a sentence you deleted. Those are signs the conversation has gotten too long."
      ]
    },
    {
      "heading": "Start a new chat with a summary",
      "paragraphs": [
        "The most reliable fix is a fresh conversation. Before you leave the old one, ask: \"Summarize the decisions we made, the facts about my business you used, and the final version of the text.\" Read the summary and correct anything wrong.",
        "Then click New chat in ChatGPT or Claude and paste the corrected summary as your first message. The model now starts with only the facts you checked.",
        "Keep each chat to one job. Use one conversation for your Google Business Profile description and a separate one for your holiday email. Mixed topics fill the window faster and give the model more chances to confuse them."
      ]
    },
    {
      "heading": "Put standing rules where every chat can see them",
      "paragraphs": [
        "Some details belong in every conversation: your business name, your hours, your service area and the words you never want on your site. Typing them each time wastes room and invites mistakes.",
        "In Claude, create a Project and add these details to the project instructions or project knowledge. In ChatGPT, open Settings, then Personalization, then Custom instructions, or set up a Project with its own instructions. Every new chat inside that project starts with your rules already loaded.",
        "I use the same idea when I build sites with Claude Code. Each project has a file called CLAUDE.md that the agent reads at the start of every session. It holds the site's details and my rules, so I never repeat them. When a session runs long, I type /clear and start over with that file and a short note about where I left off."
      ]
    },
    {
      "heading": "Write clear instructions and check the output",
      "paragraphs": [
        "I completed 12 Anthropic Academy courses, including AI Fluency: Framework & Foundations. Anthropic's AI Fluency framework names two skills that matter here. Description means stating your goal clearly enough to get useful output. Discernment means judging how useful an output actually is.",
        "Good description keeps the context window small and focused. Tell the model who the text is for, what a good result looks like, an example you like, and your limits, such as a word count or words to avoid. A clear first message saves you a long back-and-forth later.",
        "Good discernment catches drift. Models can state wrong things with full confidence, and long chats make that more likely. Before you publish anything, check every name, price, phone number and date against your own records. The framework calls that ownership Diligence. Your business name goes on the page, so the final check belongs to you."
      ]
    },
    {
      "heading": "Keep private details out of the window",
      "paragraphs": [
        "Everything you paste goes into the context window and travels to the AI company's servers. Leave out customer names, phone numbers, card details and passwords unless your plan and its settings allow that kind of data. Open your account's data controls page and read it before you paste anything sensitive.",
        "This week, open the longest AI chat you have. Ask it for a summary, check that summary, and paste it into a new chat. Then compare the next answer to what the old chat gave you."
      ]
    }
  ],
  "faq": [
    [
      "What is a context window in AI?",
      "A context window is the amount of text an AI model can read at one time. It includes your messages, the model's replies and any files you paste into the chat."
    ],
    [
      "Why does AI forget my instructions in a long chat?",
      "In a long chat, the tool may drop or summarize older messages, and models handle very long text less reliably. Later drafts and replies can override instructions you gave at the start."
    ],
    [
      "How do I stop an AI chat from drifting?",
      "Ask the AI to summarize the decisions and final text, check that summary, then paste it into a new chat. Keep each chat to one task and store standing rules in project instructions."
    ],
    [
      "Does AI know my current hours and prices?",
      "No. A model knows only its training data up to a cutoff date plus what you give it. Paste your current hours, prices and dates into the chat or into your project instructions."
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
  alternates: { canonical: "/blog/what-is-a-context-window-ai-chats-drift" },
  title: { absolute: POST.title },
  description: POST.description,
  // Without its own openGraph a post inherits the blog index's "Blog by Elijah Purcell" as
  // og:title, which is what LinkedIn and Medium showed for every post until 9 Nov 2026.
  openGraph: {
    title: POST.title,
    description: POST.description,
    url: "/blog/what-is-a-context-window-ai-chats-drift",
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
        { name: POST.title, href: "/blog/what-is-a-context-window-ai-chats-drift" },
      ]} />}
      kicker={POST.category}
      title={POST.title}
      meta="13 December 2026, 5 minute read"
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
        slug: "what-is-a-context-window-ai-chats-drift",
        title: POST.title,
        description: POST.description,
        published: "2026-12-13",
      }} />
    </PostLayout>
  );
}
