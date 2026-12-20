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
  "title": "When not to use AI for a business task",
  "slug": "when-not-to-use-ai-for-a-business-task",
  "description": "Keep AI off tasks that need private customer data, current facts you can't check, or your personal judgment. Here is a quick test to run before you start.",
  "category": "Guide",
  "lede": "Skip AI when a task needs private customer details, facts you have no way to check, or a decision only you can make and answer for. Anthropic's AI Fluency framework calls this choice Delegation, and it comes before any prompt you write.",
  "sections": [
    {
      "heading": "Ask the delegation question first",
      "paragraphs": [
        "I completed 12 Anthropic Academy courses, including AI Fluency: Framework & Foundations. That framework names four skills, and the first one is Delegation. Delegation means deciding whether, when and how AI should take part in a task.",
        "It is easy to skip the whether part and jump straight to typing a prompt. That habit causes most of the trouble I see when owners start using AI tools.",
        "The framework also names three ways to work with AI. Automation means AI carries out instructions you define. Augmentation means you and the AI think through a problem together. Agency means you set AI up to handle future tasks on your behalf.",
        "Before you pick one of those, run the task through the three tests below. If it fails any of them, do the task yourself or give AI only a small side job, such as checking your spelling."
      ]
    },
    {
      "heading": "Keep private customer details out of the chat window",
      "paragraphs": [
        "The first test is about data. If the task needs a customer's name, phone number, payment card, health history or password, keep that information out of the prompt unless your business has approved the tool and its settings for that kind of data.",
        "You can still get help with most of these tasks. A dentist who wants a reminder text can describe the appointment type and leave the patient's name out. A salon owner can ask for a rebooking message and add each client's name later inside the booking software.",
        "Some things never belong in any AI chat. That list includes passwords, bank logins, gift card codes and the security answers for your accounts.",
        "Check your settings this week. In ChatGPT, open Settings, then Data controls, and read the toggle labeled Improve the model for everyone. In Claude, open Settings, then Privacy. Read what each switch does before you paste in anything about a customer."
      ]
    },
    {
      "heading": "Skip AI when you have no way to check the answer",
      "paragraphs": [
        "AI models can state wrong facts with full confidence. A model also knows only its training data up to a cutoff date, plus whatever you put in the prompt. It has no way of knowing what your city changed last month or what your supplier charges today.",
        "So the second test asks whether you can check the answer against a source you trust. A contractor asking about permit rules can compare the answer to the City of Tuscaloosa website and call the permit office if the two disagree.",
        "Some tasks have no source you can check against except the one you already hold. A restaurant owner asking AI which allergens sit in a house dish should read the recipe card and the supplier labels instead. Those already hold the real answer, and a wrong guess from a model could make a guest sick.",
        "The same rule covers names, phone numbers, prices, dates and quotes. If AI hands you one and you cannot confirm it, leave it out of anything you publish or send."
      ]
    },
    {
      "heading": "Keep decisions that carry your name",
      "paragraphs": [
        "The third test comes from Diligence, the fourth skill in AI Fluency. Diligence means you take responsibility for how you use AI and for what you do with its output. Some tasks depend so heavily on your judgment that handing them off makes no sense.",
        "Deciding whether to let an employee go belongs on that list. So does setting the price on a custom job, answering a customer who says your work caused them harm, or a pastor writing to a family after a funeral. These tasks need your knowledge of the people involved, and the people on the other end expect to hear from you.",
        "AI can still do a small part here. Write the message yourself first, then ask the tool to flag typos or confusing sentences. The decision and the words stay yours."
      ]
    },
    {
      "heading": "Run the three tests on your own task list this week",
      "paragraphs": [
        "Open the notes app on your phone and list every task you used AI for last month, along with any you planned to try.",
        "Next to each task, write three short answers. Does it need private customer details? Can I check the output against a source I trust? Would I put my own name on the decision?",
        "If a task fails the first test, remove the private details or do it yourself. If it fails the second, find your source before you ask AI anything. If it fails the third, write it yourself and let AI proofread at most.",
        "Finish by opening the settings page of the AI tool you use most and reading every option under data or privacy. When you finish, you will have a written list of which tasks AI can help with and which ones stay with you."
      ]
    }
  ],
  "faq": [
    [
      "What tasks should a small business never give to AI?",
      "Keep AI away from tasks that need private customer details, facts you cannot check against a trusted source, and decisions you have to answer for personally, such as letting an employee go or pricing a custom job."
    ],
    [
      "Can I use AI with customer information?",
      "Only if your business has approved the tool and its settings for that data. Otherwise, describe the situation without names, phone numbers, payment details or health information, and add the personal details yourself in your own software."
    ],
    [
      "Why can't I trust AI for current facts?",
      "A model knows only its training data up to a cutoff date plus what you give it, and it can state wrong facts with confidence. Check names, numbers, rules and quotes against a trusted source before you use them."
    ],
    [
      "What is Delegation in Anthropic's AI Fluency framework?",
      "Delegation is the first of the four skills in Anthropic's AI Fluency framework. It means deciding whether, when and how AI should take part in a task, and it comes before you write any prompt."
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
  alternates: { canonical: "/blog/when-not-to-use-ai-for-a-business-task" },
  title: { absolute: POST.title },
  description: POST.description,
  // Without its own openGraph a post inherits the blog index's "Blog by Elijah Purcell" as
  // og:title, which is what LinkedIn and Medium showed for every post until 9 Nov 2026.
  openGraph: {
    title: POST.title,
    description: POST.description,
    url: "/blog/when-not-to-use-ai-for-a-business-task",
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
        { name: POST.title, href: "/blog/when-not-to-use-ai-for-a-business-task" },
      ]} />}
      kicker={POST.category}
      title={POST.title}
      meta="20 December 2026, 5 minute read"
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
        slug: "when-not-to-use-ai-for-a-business-task",
        title: POST.title,
        description: POST.description,
        published: "2026-12-20",
      }} />
    </PostLayout>
  );
}
