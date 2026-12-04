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
  "title": "Using AI to write job postings and screen applicants",
  "slug": "using-ai-to-write-job-postings-and-screen-applicants",
  "description": "Let AI draft the job posting from your real duties and pay, then have a person read every application against criteria you set before anyone applied.",
  "category": "Guide",
  "lede": "AI does a good job turning your notes about a role into a clear, readable posting when you give it the real duties, schedule and pay. Screening works differently. A person should read every application against a short list of job requirements you write before the first one arrives.",
  "sections": [
    {
      "heading": "Give the AI the facts about the job",
      "paragraphs": [
        "A chatbot such as ChatGPT or Claude knows only what it learned in training plus what you type into the chat. It has no idea what you pay, when your shifts start or what a normal week looks like at your shop. If you leave those details out, it fills the gaps with generic text that could describe any employer.",
        "Before you open the chat, write down these items in plain notes: the job title, the tasks someone does on a normal shift, the schedule, the pay range, where the work happens, the requirements a new hire truly needs on day one, and how to apply.",
        "Then paste the notes in with a request like this: \"Write a job posting for a part-time host at my restaurant in Tuscaloosa. Use only the facts below. Keep it under one page, use plain language, and list the pay and schedule near the top. Do not add benefits or requirements I did not list.\""
      ]
    },
    {
      "heading": "Read the draft against your notes",
      "paragraphs": [
        "Models can state wrong things with confidence. In a job posting, that shows up as a benefit you do not offer, a pay range you never gave, or a degree requirement the job does not need. Read the draft with your notes beside it and cross out anything you cannot point to in those notes.",
        "Watch for words that describe a kind of person. Phrases like \"young and energetic\" or \"recent graduate\" can push qualified people away and can create legal trouble. Replace each one with the task behind it, such as \"stays on your feet through a dinner shift\" or \"explains services clearly to customers.\"",
        "You can ask the AI to flag wording that might discourage qualified applicants, and that check can catch a phrase you missed. Read its list yourself, though. It can miss things, and it can flag fine wording too. The U.S. Equal Employment Opportunity Commission has a page on prohibited practices at eeoc.gov that covers job ads."
      ]
    },
    {
      "heading": "Write your screening list before anyone applies",
      "paragraphs": [
        "Fair screening starts with deciding what matters before you see a single name. Write a short list of requirements that come straight from the duties in your posting. For a salon front desk, that list might include booking software experience, weekend availability and comfort answering the phone.",
        "AI can help you turn the posting into a draft checklist. Ask it, \"Based on this posting, list the skills and availability a person would need to do this job. Mark which ones a new hire could learn in the first weeks.\" Then go through each item and ask yourself whether it connects to real work in your business. Delete any item that does not.",
        "Use the same list for every application, in the same order. Write a short note next to each one about what you saw. Those notes help you stay consistent across a stack of applications, and they give you a record of why you called some people back."
      ]
    },
    {
      "heading": "Keep the hiring decisions with a person",
      "paragraphs": [
        "Anthropic's AI Fluency framework uses the term Delegation for deciding whether, when and how AI should take part in a task. For hiring, I draw the line at the posting and the checklist. A person reads each application and decides who gets an interview.",
        "Some hiring tools and chatbots offer to rank or score resumes for you. Those scores can reflect patterns in the model's training data that have nothing to do with your job, and you cannot see how the tool reached them. Some states and cities also have rules about automated tools in hiring, so talk to an employment attorney before you use one.",
        "Applications also carry private details: names, phone numbers, addresses and work history. Keep them out of a general chatbot. If you use one for the posting, check its training setting first. In ChatGPT, open Settings, then Data controls, and look at \"Improve the model for everyone.\" In Claude, open Settings, then Privacy, and look at \"Help improve Claude.\""
      ]
    },
    {
      "heading": "What to check this week",
      "paragraphs": [
        "Open your current job listing, whether it lives on Indeed, Facebook or your own website's careers page. Read each requirement and ask whether a new hire truly needs it on day one. Delete or rewrite the ones that fail that test.",
        "Next, write your screening list for the role you hire for most often, and save it in a document you can open the next time applications come in. If you use AI to draft either one, compare its output to your notes line by line before anything goes public."
      ]
    }
  ],
  "faq": [
    [
      "Can I use ChatGPT or Claude to write a job posting?",
      "Yes. Give it the job title, daily tasks, schedule, pay range, location and real requirements, and tell it to use only those facts. Then compare the draft to your notes and remove any benefit, requirement or detail you did not provide."
    ],
    [
      "Should AI decide which applicants get an interview?",
      "A person should read every application and make that call. AI can help draft a screening checklist from your posting, but you decide which items belong on it, and you apply the same list to every applicant."
    ],
    [
      "Is it safe to paste resumes into a chatbot?",
      "Resumes contain names, phone numbers, addresses and work history, so keep them out of general chatbots. If you use a chatbot for the posting itself, check its training setting first, under Data controls in ChatGPT or Privacy in Claude."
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
  alternates: { canonical: "/blog/using-ai-to-write-job-postings-and-screen-applicants" },
  title: { absolute: POST.title },
  description: POST.description,
  // Without its own openGraph a post inherits the blog index's "Blog by Elijah Purcell" as
  // og:title, which is what LinkedIn and Medium showed for every post until 9 Nov 2026.
  openGraph: {
    title: POST.title,
    description: POST.description,
    url: "/blog/using-ai-to-write-job-postings-and-screen-applicants",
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
        { name: POST.title, href: "/blog/using-ai-to-write-job-postings-and-screen-applicants" },
      ]} />}
      kicker={POST.category}
      title={POST.title}
      meta="4 December 2026, 4 minute read"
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
        slug: "using-ai-to-write-job-postings-and-screen-applicants",
        title: POST.title,
        description: POST.description,
        published: "2026-12-04",
      }} />
    </PostLayout>
  );
}
