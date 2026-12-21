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
  "title": "Year-end AI checklist for small businesses",
  "slug": "year-end-ai-checklist-small-business",
  "description": "Check your card statement and app store for AI charges, keep tools tied to a real task, fix privacy settings, and test one new AI task in January.",
  "category": "Guide",
  "lede": "Before January, open your bank or card statement and list every AI tool your business pays for. Keep the tools you used this month for a task you can name. Cancel the rest before the next renewal date. Then choose one new task to test with AI in January, with a set end date.",
  "sections": [
    {
      "heading": "Find every AI charge and free account",
      "paragraphs": [
        "Start with your business card statement for the last few months. Search the merchant names for OpenAI, Anthropic, Google, Microsoft, Adobe, Canva and any app you downloaded this year. Write each one on a sheet with the monthly charge and the renewal date.",
        "On an iPhone, open Settings, tap your name at the top, then tap Subscriptions. On an Android phone, open the Google Play Store app, tap your profile picture, then tap Payments & subscriptions and Subscriptions. App store charges often show up under Apple or Google on your statement instead of the app's name, so this step catches them.",
        "Then check software you already pay for. In Google Workspace, sign in to the Admin console and open Billing, then Subscriptions. In Microsoft 365, open the Microsoft 365 admin center and go to Billing, then Your products. Look for Gemini or Copilot on those pages and note whether you pay extra for them.",
        "Add the free accounts too. If a staff member drafts emails in a free chatbot account, that account holds whatever they pasted into it. Write the person's name next to each account so you know who to ask."
      ]
    },
    {
      "heading": "Ask what each tool did in December",
      "paragraphs": [
        "For each tool on your sheet, write answers to these questions. What task did this tool do for us in December? Who read the result before a customer saw it? Would anyone notice if we canceled it on January 1?",
        "If you can name the task and the person who checked the work, keep the tool. A salon that drafts its weekly Instagram captions in a chatbot, with the front desk manager reading each caption before it posts, has a clear answer.",
        "If nobody can name a task, cancel before the renewal date on your sheet. If two tools do the same job, such as two image generators, keep the one your staff opens more often and cancel the other.",
        "Anthropic's AI Fluency framework starts here, with deciding whether AI should take part in a task at all. For some tasks the right call is to leave AI out. Replies to an upset customer, refund disputes and anything a licensing board could ask about should stay with a person."
      ]
    },
    {
      "heading": "Check privacy settings on the tools you keep",
      "paragraphs": [
        "Open each tool you plan to keep and find its data settings. In ChatGPT, click your profile picture, open Settings, then Data controls, and look at the switch labeled Improve the model for everyone. In Claude, open Settings, then Privacy, and look at the setting for helping improve Claude. Choose on purpose whether your chats can go toward training.",
        "Write one rule for staff and tape it next to the front desk computer: no customer names, phone numbers, health details, card numbers or passwords go into an AI tool unless the owner approved that tool and its settings for that kind of data. A dental office or a tattoo shop that keeps signed consent forms has extra reason to follow this rule closely.",
        "Check who can log in. If a former employee still knows the password to a shared account, change it today and turn on two-step verification in the account's security settings."
      ]
    },
    {
      "heading": "Write a short brief your AI tools read first",
      "paragraphs": [
        "AI tools write better drafts when you tell them who the work is for, what a good result looks like and what to avoid. Open a document and describe your business in a few lines: your town, your regular customers, the tone you use on your sign and menu, and words you never use.",
        "Paste in one past post you liked, such as a Facebook post your regulars commented on. Then list your limits, such as a maximum length, no prices unless you supply them and no promises about wait times.",
        "In ChatGPT, you can save this brief under Settings, then Personalization, then Custom instructions. In Claude, you can create a Project and paste the brief into the project instructions, so every chat in that Project starts with it.",
        "Update the brief before January. A model knows only what it learned before its training cutoff plus what you give it. Put your 2027 hours, new prices and holiday closures into the brief, or the tool will guess."
      ]
    },
    {
      "heading": "Pick one task to test in January",
      "paragraphs": [
        "Choose a task you repeat every week and can check in a few minutes. Good options include first drafts of replies to Google reviews, a weekly specials post or an opening checklist for new staff. Put a start date and an end date on your calendar, such as January 4 to January 29.",
        "The AI Fluency framework describes a few ways to work with AI. In automation, the tool follows set instructions, such as turning your notes into a review reply. In augmentation, you work through a problem together, such as planning a spring promotion and asking the tool to point out gaps in your plan. In agency, you set a tool up to handle future tasks for you. For a first test, stick with the first two, where you read every output before it goes anywhere.",
        "Models can state wrong facts with full confidence. Check every name, date, price and quote against your own records before you post a draft. If a draft says you open at 8 and you open at 9, fix it and add the correct hours to your brief.",
        "On the end date, read your notes and decide whether the tool saved your staff time on that task. If it did, add it to your keep list for February. If you rewrote most of each draft by hand, end the test and try a different task in February."
      ]
    }
  ],
  "faq": [
    [
      "Should a small business cancel AI tools it rarely uses?",
      "Yes, if nobody on staff can point to a specific job the tool handled recently. Cancel it before the renewal date shown in your account settings or your phone's subscription list. If you pay for two tools that cover the same job, keep the one your staff uses more."
    ],
    [
      "Is it safe to put customer information into ChatGPT or Claude?",
      "Only after you approve that tool and its data settings for that kind of information. By default, leave out names, phone numbers, health details, card numbers and passwords. Review the training setting under Data controls in ChatGPT or Privacy in Claude."
    ],
    [
      "Why does an AI tool get my business hours or prices wrong?",
      "The model works from training data that stops at a cutoff date, plus whatever you type in. It cannot know your current hours or prices unless you supply them. Save them in custom instructions or a Project brief, and compare each draft to your own records before posting."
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
  alternates: { canonical: "/blog/year-end-ai-checklist-small-business" },
  title: { absolute: POST.title },
  description: POST.description,
  // Without its own openGraph a post inherits the blog index's "Blog by Elijah Purcell" as
  // og:title, which is what LinkedIn and Medium showed for every post until 9 Nov 2026.
  openGraph: {
    title: POST.title,
    description: POST.description,
    url: "/blog/year-end-ai-checklist-small-business",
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
        { name: POST.title, href: "/blog/year-end-ai-checklist-small-business" },
      ]} />}
      kicker={POST.category}
      title={POST.title}
      meta="21 December 2026, 5 minute read"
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
        slug: "year-end-ai-checklist-small-business",
        title: POST.title,
        description: POST.description,
        published: "2026-12-21",
      }} />
    </PostLayout>
  );
}
