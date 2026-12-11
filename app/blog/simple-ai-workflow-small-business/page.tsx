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
  "title": "Simple AI workflow for a small business in three parts",
  "slug": "simple-ai-workflow-small-business",
  "description": "Pick one trigger, give AI one task, and have a person check the result before it goes out. Here is how to set up that workflow at your shop this week.",
  "category": "Guide",
  "lede": "A simple AI workflow has three parts: one event that starts it, one job the AI does, and one person who reads the result before a customer sees it. Start with the email question you answer most often. Have AI draft the reply, and read every draft before you hit send.",
  "sections": [
    {
      "heading": "What one trigger, one task and one human check mean",
      "paragraphs": [
        "I build and fix websites for local businesses around Tuscaloosa, and AI comes up in a lot of my conversations with owners. The setup I recommend first is small on purpose.",
        "The trigger is the event that starts the work. A new message from your contact form, a new Google review or a new booking request all count. The task is the single thing you want AI to produce, such as a draft reply. The human check is you or a staff member reading that output before it reaches a customer.",
        "Keep each part to one. When a workflow has several triggers and several tasks, you lose track of where a mistake came from."
      ]
    },
    {
      "heading": "Pick one trigger you already handle every day",
      "paragraphs": [
        "Open your email and scroll through the last two weeks. Find the question you answer over and over. A restaurant might see catering requests. A salon might see walk-in questions. A contractor might see estimate requests from the website form.",
        "That repeated message becomes your trigger. In Gmail, open one of those messages, click the three dots, and choose \"Filter messages like these.\" Enter a word that shows up in those emails, click \"Create filter,\" check \"Apply the label,\" and make a new label called \"AI draft.\"",
        "Anthropic's AI Fluency framework calls this step Delegation: deciding whether, when and how AI should take part in a task. A repeated, low-risk reply is a good fit. Complaints, refunds and anything touchy belong with you."
      ]
    },
    {
      "heading": "Write the task so the AI can do it well",
      "paragraphs": [
        "I completed 12 Anthropic Academy courses, including AI Fluency: Framework & Foundations, and the skill I lean on most is what the framework calls Description. That means stating your goal clearly enough to get useful output.",
        "A model knows only its training data up to a cutoff date plus what you put in front of it. It does not know your hours, your prices or your catering minimum. You have to give it those.",
        "Write your instructions once and save them. In Claude, create a Project and paste them into the project instructions. Include who the reply is for, what a good reply looks like, one real reply you wrote and liked, and your rules, such as \"keep it under five sentences\" and \"only quote prices from this list.\""
      ]
    },
    {
      "heading": "Put one person between the AI and your customer",
      "paragraphs": [
        "Models can state wrong things with full confidence. A draft might give the wrong closing time or describe a service you do not offer. AI Fluency calls the skill of judging output Discernment.",
        "Before you send, check every fact, name and number against a source you trust. Compare hours against your Google Business Profile. Compare prices against your current menu or price sheet.",
        "The fourth D, Diligence, means you own what goes out under your name. If the AI wrote it and you sent it, it is your reply. That is why this workflow stops at a draft and waits for you.",
        "Keep passwords, card numbers and private customer details out of the prompt unless your business has approved the tool and its settings for that data. Remove a phone number or street address from a message before you paste it in."
      ]
    },
    {
      "heading": "Two ways to set it up",
      "paragraphs": [
        "Start by hand. When a message shows up under your \"AI draft\" label, copy the customer's question into your Claude Project, read the draft, fix it and send it from Gmail. AI Fluency calls this augmentation, where you and the AI work through the task together.",
        "Once your drafts need few edits, you can move to automation, where the AI carries out defined instructions on its own. In Zapier, create a Zap. Set the trigger to Gmail, \"New Labeled Email,\" and pick your \"AI draft\" label. Add the Anthropic (Claude) action \"Send Message\" with your saved instructions and the email body. Add a final Gmail action, \"Create Draft,\" so the reply waits in your Drafts folder.",
        "This setup sends customer emails to both Zapier and Anthropic, so read the data settings on both accounts first. Then send yourself a test email and confirm a draft appears."
      ]
    },
    {
      "heading": "What to do this week",
      "paragraphs": [
        "Pick the one question you answer most. Make the Gmail label. Write your instructions with one real example reply. Run five messages through by hand and check every draft against your hours and prices.",
        "Keep a note of every fix you make. If you correct the same mistake twice, add a line to your instructions that covers it. That note tells you whether the workflow is ready for Zapier or needs more time by hand."
      ]
    }
  ],
  "faq": [
    [
      "What is a good first AI workflow for a small business?",
      "Drafting replies to the email question you answer most often. A new email under a Gmail label starts it, AI writes a draft from your saved instructions, and you read and edit the draft before you send it."
    ],
    [
      "Should AI send replies to customers on its own?",
      "Have a person read every reply first. Models can state wrong hours, prices or names with confidence, so someone on your team should check every fact, name and number against your own records before a reply goes out."
    ],
    [
      "What should I keep out of AI prompts?",
      "Keep passwords, card numbers and private customer details out unless your business has approved the tool and its settings for that data. Remove phone numbers and street addresses from a message before you paste it in."
    ],
    [
      "Do I need Zapier to start an AI workflow?",
      "You can start without it. Copy the customer's question into a saved Claude Project, read the draft and send it yourself from Gmail. Move to a Zapier Zap with a Gmail trigger and a Create Draft step once your drafts need few edits."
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
  alternates: { canonical: "/blog/simple-ai-workflow-small-business" },
  title: { absolute: POST.title },
  description: POST.description,
  // Without its own openGraph a post inherits the blog index's "Blog by Elijah Purcell" as
  // og:title, which is what LinkedIn and Medium showed for every post until 9 Nov 2026.
  openGraph: {
    title: POST.title,
    description: POST.description,
    url: "/blog/simple-ai-workflow-small-business",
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
        { name: POST.title, href: "/blog/simple-ai-workflow-small-business" },
      ]} />}
      kicker={POST.category}
      title={POST.title}
      meta="11 December 2026, 5 minute read"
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
        slug: "simple-ai-workflow-small-business",
        title: POST.title,
        description: POST.description,
        published: "2026-12-11",
      }} />
    </PostLayout>
  );
}
