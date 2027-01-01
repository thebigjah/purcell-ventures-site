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
  "title": "What does an AI consultant do for a small business?",
  "slug": "what-does-an-ai-consultant-do-for-a-small-business",
  "description": "An AI consultant picks one or two office tasks AI can help with, sets up the tool, writes the instructions, tests the results and trains your staff to run it.",
  "category": "Guide",
  "lede": "An AI consultant finds the repetitive writing and sorting work in your business, picks a task or two that AI can handle safely, and sets that up with your staff. You should end up with saved instructions, a person who checks the output, and a tool you can run without the consultant.",
  "sections": [
    {
      "heading": "Start with your Sent folder",
      "paragraphs": [
        "When I look for a good first task, I want to see what the owner already types over and over. Open Gmail, click Sent, and scroll through the last week. Mark every message you have written before in slightly different words: parking directions, deposit rules, what to bring to a first appointment, how to reschedule.",
        "Those messages suit AI because you already know the right answer. You can spot a mistake in a few seconds.",
        "Leave the hard ones with a person. I would keep AI away from refund disputes, payroll and any reply to a customer who is angry about something specific. A consultant who wants to automate those first is taking a risk with your customers.",
        "I completed Anthropic's AI Fluency course, and its framework calls this step Delegation: deciding whether AI should take part in a task at all. Sometimes the answer is no. If customers keep emailing to ask about your hours, put the hours at the top of your homepage and skip the AI tool."
      ]
    },
    {
      "heading": "An example: review replies at a salon",
      "paragraphs": [
        "Suppose a salon owner wants help answering Google reviews. If she pastes in a review and types \"write a reply,\" the tool has no idea how she talks, what she offers or what she would never promise.",
        "Most of the setup work goes into fixing that. The consultant asks her for a few replies she wrote herself and liked, then writes instructions around them. They might read like this:",
        "\"You draft replies to Google reviews for a hair salon. Keep each reply under four sentences. Thank the person by first name and mention the service they named. Never offer a discount or a refund. If the review contains a complaint, write only: OWNER NEEDS TO ANSWER THIS. Match the tone of the three examples below.\"",
        "She can save that text in a Project in ChatGPT or Claude, so nobody has to paste it in again. Then she tests it on old reviews, including the worst one she ever received. If the draft for that one offers an apology and a free haircut, the instructions need another line."
      ]
    },
    {
      "heading": "Someone on your staff has to read every draft",
      "paragraphs": [
        "AI tools can state a wrong price or a wrong closing time in the same confident tone they use for a correct one. They also have no way to know you changed your Saturday hours last month unless you tell them.",
        "So the setup needs a named person. At the salon, that could be the front desk manager, who compares each draft with the original review and the current service menu before she clicks Reply in the Google Business Profile.",
        "Ask any consultant who will do this job after they leave. Ask what that person should check, too. For a contractor's estimate email, I would check the customer's name, the address, the scope of work and every number."
      ]
    },
    {
      "heading": "Customer details and account settings",
      "paragraphs": [
        "Before anyone pastes real messages into a tool, look at its privacy settings. In ChatGPT, open Settings, then Data controls, and find the switch labeled \"Improve the model for everyone.\" It controls whether OpenAI can use your chats for training. Menus change, so search the tool's help pages if yours looks different.",
        "Turning that switch off does not make the tool safe for everything. Keep passwords, card numbers and customer records out of it. A dental office should leave patient information out completely unless its compliance contact has approved that exact tool and plan.",
        "For drafting, you rarely need the private parts. Replace the customer's name with \"Customer\" and delete the phone number before you paste."
      ]
    },
    {
      "heading": "What to ask for in writing",
      "paragraphs": [
        "Before you agree to a project, ask for a list of what you will own when it ends. I would want these on it: the full text of the instructions, the test examples and their results, a one-page guide for staff, and an account under your business email with you as the owner.",
        "The account matters most. If the consultant builds everything under a personal login, you lose access when the work stops.",
        "Ask about monthly tool fees as well, and who updates the instructions when your prices change. If you are comparing proposals, my guide to [AI consulting for small businesses](/ai-consulting) goes further into how a project works."
      ]
    },
    {
      "heading": "Run a small test this week",
      "paragraphs": [
        "Pick one message from your Sent folder that you have typed at least twice. Remove the customer's details. Paste your best version into the AI tool you already have, along with your current hours, prices or policy, and ask for a reply to a new question on the same subject.",
        "Compare the draft with what you would have sent. Write down each thing you had to fix, add those fixes to the instructions, and try again with a different question.",
        "If the second draft needs only small edits, save the instructions and show one employee how to use them. If you are still rewriting most of it, bring your notes to the first meeting with a consultant. They show exactly where you got stuck."
      ]
    }
  ],
  "faq": [
    [
      "Can I set up AI for my business without a consultant?",
      "Yes, for a simple task such as drafting replies to common questions. Give the tool one of your best past replies and your current policy, test it on a new question, and add a line to the instructions for each mistake you find."
    ],
    [
      "Which tasks should a small business keep away from AI?",
      "Keep refund disputes, payroll and replies to angry customers with a person. Those jobs depend on judgment and details the tool does not have, and a mistake affects someone directly."
    ],
    [
      "Is it safe to paste customer emails into ChatGPT?",
      "Remove names, phone numbers, payment details and anything private first. Then review the Data controls page in Settings. Offices that handle patient information need approval for the specific tool and plan before they use it."
    ],
    [
      "Who should own the AI account, me or the consultant?",
      "You should. Create the account with your business email and give the consultant access while the project runs, so your instructions and saved work stay with you afterward."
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
  alternates: { canonical: "/blog/what-does-an-ai-consultant-do-for-a-small-business" },
  title: { absolute: POST.title },
  description: POST.description,
  // Without its own openGraph a post inherits the blog index's "Blog by Elijah Purcell" as
  // og:title, which is what LinkedIn and Medium showed for every post until 9 Nov 2026.
  openGraph: {
    title: POST.title,
    description: POST.description,
    url: "/blog/what-does-an-ai-consultant-do-for-a-small-business",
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
        { name: POST.title, href: "/blog/what-does-an-ai-consultant-do-for-a-small-business" },
      ]} />}
      kicker={POST.category}
      title={POST.title}
      meta="1 January 2027, 5 minute read"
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
        slug: "what-does-an-ai-consultant-do-for-a-small-business",
        title: POST.title,
        description: POST.description,
        published: "2027-01-01",
      }} />
    </PostLayout>
  );
}
