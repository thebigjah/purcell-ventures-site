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
  "title": "Using AI to prepare for a sales call with a new customer",
  "slug": "using-ai-to-prepare-for-a-sales-call",
  "description": "Give AI your notes, the customer's own words and your pricing rules, then ask it for questions and a call plan. Check every fact it gives you before the call.",
  "category": "Guide",
  "lede": "To prepare for a sales call with AI, paste in what the customer already told you, describe your services and limits, and ask the AI for a call plan and a list of questions. Then check every fact it gives you against your own records before the call starts.",
  "sections": [
    {
      "heading": "Decide which parts of call prep AI should handle",
      "paragraphs": [
        "I completed 12 Anthropic Academy courses, including AI Fluency: Framework & Foundations. Anthropic's AI Fluency framework starts with Delegation, which means deciding whether, when and how AI should take part in a task. I run that check before every sales call I prep with AI.",
        "AI does well with the sorting work. It can pull a customer's scattered messages into one summary, list the questions you still need answered, and suggest an order for the conversation. I keep the price, the schedule and any promise about the work for myself. Those depend on my calendar and my costs, and the AI has no view of either.",
        "The framework calls this kind of back and forth augmentation. You and the AI think through the call together, and you make every decision."
      ]
    },
    {
      "heading": "Give the AI what the customer already told you",
      "paragraphs": [
        "A model knows its training data up to a cutoff date and whatever you put in front of it. It has no idea who your new customer is. If you skip this step, you get generic advice that could fit any business in any town.",
        "Before you open the chat, gather the customer's own words. Copy the message from your contact form, the text thread, or your notes from the voicemail. If they run a business, copy the text from their website's About page and Services page too. Paste all of it into the chat as plain text.",
        "Then remove anything private. Delete phone numbers, home addresses, email addresses and payment details unless you have confirmed that your AI tool and its settings fit that kind of data. In ChatGPT, open Settings, then Data controls, and look at the \"Improve the model for everyone\" switch. In Claude, open Settings, then Privacy, and look at \"Help improve Claude.\" Decide on purpose how you want each one set."
      ]
    },
    {
      "heading": "Write a prompt with real context",
      "paragraphs": [
        "Anthropic's framework calls this step Description, which means stating your goal clearly enough to get useful output. Tell the AI who the work is for and what a good result looks like. Give it an example, and list your constraints.",
        "Here is a prompt you can copy and fill in: \"I own a [type of business] in Tuscaloosa. A new customer contacted me about [the job]. Their message and my notes are below. I have a phone call with them tomorrow. Give me a short summary of what they want, a list of questions I still need answered, concerns they might raise, and a simple order for the call. Do not suggest prices. Do not add details about the customer that are not in my notes.\"",
        "If you had a past call that went well, add a few lines about how you opened it and what you asked. That gives the AI an example of your style, so the plan sounds like you."
      ]
    },
    {
      "heading": "Check the output before you use it",
      "paragraphs": [
        "Models can state wrong things with full confidence. Discernment, the third D, means judging how useful an output actually is. Read every line before the call.",
        "Check each fact against its source. If the summary says the customer needs the job done by a certain date, find that date in their message. If it names their business, their street or their staff, compare each one to their website or your notes. Cross out anything you cannot trace back to something the customer said.",
        "Then trim the question list. Delete any question the customer already answered in writing. Asking it again tells them you skipped their message. Read the remaining questions out loud and reword any that sound stiff."
      ]
    },
    {
      "heading": "Stay responsible for what you say on the call",
      "paragraphs": [
        "The fourth D, Diligence, means you own how you used AI and what you do with its output. The customer hears you on the call, so say only what you mean and can deliver.",
        "Keep the plan on paper or on a second screen and use it as a checklist. Ask your questions in your own words and listen to the answers. If the customer brings up something the plan missed, follow their lead.",
        "After the call, type up your notes, paste them into the same chat, and ask for a draft follow-up email that repeats what you agreed on. Edit that draft yourself and confirm every price, date and detail before you hit send.",
        "This week, pick one upcoming call, gather the customer's messages, and try the prompt above. Compare the plan to what you would have done on your own, and keep the parts that helped."
      ]
    }
  ],
  "faq": [
    [
      "Can AI tell me what price to quote a new customer?",
      "No. AI does not know your costs, your schedule or your current rates, so it cannot set a fair price for you. Use it to organize your notes and questions, and set the price yourself."
    ],
    [
      "Is it safe to paste a customer's message into ChatGPT or Claude?",
      "Remove phone numbers, addresses, email addresses and payment details first. Then check your privacy settings, such as Data controls in ChatGPT or Privacy in Claude, and decide on purpose whether the company can use your chats to improve its models."
    ],
    [
      "Why does AI make up details about my customer?",
      "Models can state wrong things with confidence, and they only know their training data plus what you give them. Tell the AI not to add details that are missing from your notes, then check every fact against the customer's own message."
    ],
    [
      "What should I ask AI for before a sales call?",
      "Ask for a short summary of what the customer wants, the questions you still need answered, concerns they might raise, and an order for the call. Then read and edit every line before you use it."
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
  alternates: { canonical: "/blog/using-ai-to-prepare-for-a-sales-call" },
  title: { absolute: POST.title },
  description: POST.description,
  // Without its own openGraph a post inherits the blog index's "Blog by Elijah Purcell" as
  // og:title, which is what LinkedIn and Medium showed for every post until 9 Nov 2026.
  openGraph: {
    title: POST.title,
    description: POST.description,
    url: "/blog/using-ai-to-prepare-for-a-sales-call",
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
        { name: POST.title, href: "/blog/using-ai-to-prepare-for-a-sales-call" },
      ]} />}
      kicker={POST.category}
      title={POST.title}
      meta="9 December 2026, 5 minute read"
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
        slug: "using-ai-to-prepare-for-a-sales-call",
        title: POST.title,
        description: POST.description,
        published: "2026-12-09",
      }} />
    </PostLayout>
  );
}
