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
  "title": "What is AI automation vs. regular automation?",
  "slug": "what-is-ai-automation-vs-regular-automation",
  "description": "AI automation uses a model to read or write during an automatic task. Regular automation follows rules you set. See examples and a test to run this week.",
  "category": "Guide",
  "lede": "AI automation uses a model such as Claude or ChatGPT to read or write something during an automatic task. Regular automation follows rules you set, such as sending a reminder the day before an appointment. AI helps most when customers phrase the same request in different ways.",
  "sections": [
    {
      "heading": "One customer email, handled both ways",
      "paragraphs": [
        "Say a customer emails a salon: \"Can y'all fit in my daughter and me before the wedding Saturday?\" The owner has a Gmail filter that labels any email containing the word \"appointment.\" The filter skips this email because the customer never typed that word.",
        "An AI model can read the full message and label it as a booking request. It can also draft a reply that asks which services they want and what time the wedding starts.",
        "The filter gives the same result every time it sees the word \"appointment.\" The model can label two similar emails differently, so someone at the salon needs to check its labels."
      ]
    },
    {
      "heading": "Jobs you can automate without AI",
      "paragraphs": [
        "Appointment reminders, out-of-office replies, website form confirmations and monthly invoices for a fixed amount all work without AI. A date, a schedule or a form submission starts each one.",
        "Check the software you already use before you buy anything. Open the settings in your booking or invoicing program and look for \"Reminders,\" \"Notifications\" or \"Recurring invoices.\"",
        "You can also sort website form emails in Gmail. On a computer, click the gear icon, then \"See all settings,\" then \"Filters and Blocked Addresses,\" then \"Create a new filter.\" Type the address that sends your form emails in the \"From\" box and click \"Create filter.\" Check \"Apply the label,\" choose a label and click \"Create filter\" again."
      ]
    },
    {
      "heading": "Jobs where AI can help",
      "paragraphs": [
        "A contractor can use AI to turn a long estimate request into a short list: the address, the work, the deadline and any missing details. A restaurant can pull the date, headcount and food allergies from a catering email. A church office can turn a volunteer leader's notes into a first draft of a bulletin announcement.",
        "Each of those jobs starts with text that a person wrote in their own words. Pick one that you or your staff already do every week, and write down what a finished result should include. For an estimate request, that list might be name, address, type of work, deadline and photos.",
        "Read my guide to [AI automation for small businesses](/ai-automation) before you choose a tool."
      ]
    },
    {
      "heading": "Test AI on ten old emails this week",
      "paragraphs": [
        "Copy ten old customer emails into a blank document. Delete names, phone numbers, street addresses, payment details and anything about a person's health. A dental office should use made-up messages for this test and keep patient messages out of any AI tool that the practice has not approved for patient data.",
        "Open Claude or ChatGPT and paste this prompt, with your own business type: \"I run a hair salon. Label each email below as booking, price question, complaint or other. Draft a reply to each one in under 60 words. Use only the hours and prices I list here. If you need a fact I did not give you, write ASK OWNER.\"",
        "Paste your current hours and prices under the prompt, then paste the emails. The model has no reliable way to know that you changed your Friday hours last week unless you tell it.",
        "Read all ten results beside the original emails. Mark every wrong label, and check each price, date and time against your own list. If you find mistakes, add a clearer instruction or an example of a good reply, then run the same ten emails again.",
        "Anthropic's AI Fluency framework, which I studied in an Anthropic Academy course, teaches this same habit: judge what the AI gives you and take responsibility for how you use it."
      ]
    },
    {
      "heading": "Save AI replies as drafts first",
      "paragraphs": [
        "During the test, you copy and paste every email yourself. The task becomes automatic when software sends each new email to the model and saves the result for you. Zapier is one tool that can connect Gmail to an AI model this way.",
        "If you use Zapier, choose the Gmail action called \"Create Draft\" instead of \"Send Email.\" Each reply then waits in your Gmail Drafts folder until you open it, correct it and click \"Send.\"",
        "Read each draft for facts first. A model can write that you open on Sunday when you close on Sunday, and the sentence will sound just as sure as a correct one.",
        "Write complaint replies, refund decisions and custom price quotes yourself. Put that rule in writing for your staff, along with the name of the person who checks the Drafts folder each day."
      ]
    }
  ],
  "faq": [
    [
      "Is using ChatGPT by hand the same as AI automation?",
      "No. When you paste in an email and copy out the reply, you run each step yourself. It becomes automation when a tool such as Zapier passes new emails to the model and saves the drafts for you."
    ],
    [
      "Do I need AI to send appointment reminders?",
      "No. Look for a \"Reminders\" or \"Notifications\" section in your booking software's settings. The appointment date tells the software when to send the message."
    ],
    [
      "Why would AI give a customer the wrong hours?",
      "The model may have old information about your business or none at all, and it can still write an answer. Paste your current hours into the prompt and tell the model to write ASK OWNER when a fact is missing."
    ],
    [
      "Can I put customer emails into an AI tool?",
      "Delete names, phone numbers, addresses, payment details and health information first. Use private details only in a tool your business has approved for that type of data, with the right settings in place."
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
  alternates: { canonical: "/blog/what-is-ai-automation-vs-regular-automation" },
  title: { absolute: POST.title },
  description: POST.description,
  // Without its own openGraph a post inherits the blog index's "Blog by Elijah Purcell" as
  // og:title, which is what LinkedIn and Medium showed for every post until 9 Nov 2026.
  openGraph: {
    title: POST.title,
    description: POST.description,
    url: "/blog/what-is-ai-automation-vs-regular-automation",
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
        { name: POST.title, href: "/blog/what-is-ai-automation-vs-regular-automation" },
      ]} />}
      kicker={POST.category}
      title={POST.title}
      meta="2 January 2027, 4 minute read"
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
        slug: "what-is-ai-automation-vs-regular-automation",
        title: POST.title,
        description: POST.description,
        published: "2027-01-02",
      }} />
    </PostLayout>
  );
}
