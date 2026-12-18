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
  "title": "Using AI to turn customer reviews into a to-do list",
  "slug": "using-ai-to-turn-customer-reviews-into-a-to-do-list",
  "description": "Paste your recent reviews into an AI chat, ask it to sort complaints into themes with exact quotes, then check each quote and fix the top issue this week.",
  "category": "Guide",
  "lede": "You can paste your recent Google, Yelp and Facebook reviews into an AI chat tool and ask it to sort the complaints into themes with exact quotes. Then you check each quote against the real review and fix the top issue. You can do the whole job this week.",
  "sections": [
    {
      "heading": "Gather your reviews in one document",
      "paragraphs": [
        "Start with the places your customers already leave reviews. For Google, sign in to the account that manages your business, search your business name on Google, and click Reviews in your Business Profile. For Yelp, log in at biz.yelp.com and open Reviews from the menu. For Facebook, open your Page and click the Reviews tab.",
        "Copy the text of each review from the last six months into one Google Doc or plain text file. Keep the star rating and the date next to each review. Include every rating, from one star to five. The praise tells you what to keep doing while you fix the rest."
      ]
    },
    {
      "heading": "Remove names and check your privacy settings",
      "paragraphs": [
        "Before you paste anything into an AI tool, delete each reviewer's name. Also delete phone numbers, email addresses and any personal details a customer wrote about themselves. The AI does not need those to find patterns.",
        "Next, open the tool's settings and find the switch that lets the company train its models on your chats. In ChatGPT, go to Settings, then Data controls, and find Improve the model for everyone. In Claude, go to Settings, then Privacy, and find Help improve Claude. Turn the switch off if you want to keep your chats out of training.",
        "If you run a dental office or any business that handles health records, ask the person who handles your HIPAA compliance before you paste reviews into any AI tool. Reviews sometimes mention treatment details."
      ]
    },
    {
      "heading": "Give the AI your context and a clear request",
      "paragraphs": [
        "An AI model knows its training data and whatever you put in front of it. It knows nothing about your shop, your staff or your customers unless you tell it. I completed 12 Anthropic Academy courses, including AI Fluency: Framework & Foundations. Anthropic's AI Fluency framework teaches that you get better output when you say who the work is for, what a good result looks like, and what limits apply.",
        "Here is a prompt you can copy and change to fit your business:",
        "\"I own a hair salon in Tuscaloosa. Below are my Google, Yelp and Facebook reviews from the last six months, with the star rating and date for each. Sort the complaints and the praise into themes. For each theme, quote the exact words from every review that mentions it. Order the themes from most mentioned to least. Mark each complaint as something I can change or something outside my control. Use only what the reviews say. Leave out any theme that no review supports.\"",
        "Paste your review document right under the prompt and send it."
      ]
    },
    {
      "heading": "Check every quote before you trust the list",
      "paragraphs": [
        "AI tools can state wrong things with full confidence. A model can blend two reviews into one quote, count a theme twice, or write a quote no customer wrote. The AI Fluency course teaches you to check facts, names, numbers and quotes against the source before you act on them.",
        "Open your review document and press Command+F on a Mac or Ctrl+F on Windows. Search for a few words from each quote the AI gave you. If the words show up in a real review, put a check mark next to that line. If they do not show up, cross that line out.",
        "Then recount each theme yourself using only the checked quotes. A theme with only one review behind it goes on a watch list. A theme that shows up across several reviews goes on your fix list."
      ]
    },
    {
      "heading": "Turn the top complaint into one task this week",
      "paragraphs": [
        "Pick the highest theme on your fix list that you marked as something you can change. Write it as a task with a name and a day next to it. Here are three examples of how a review theme becomes a task.",
        "Customers say nobody answers the phone. Call your own number from another phone after hours, listen to the voicemail greeting, and check that your hours in Google Business Profile match the hours on your door.",
        "Customers say online booking confused them. Book an appointment on your own site from your phone and write down every screen where you got stuck.",
        "Customers say they could not find parking. Add parking directions to the contact page on your website and to the business description in your Google Business Profile.",
        "The AI sorted the reviews for you. Deciding which problem matters most, choosing the fix, and checking that it worked all stay your job."
      ]
    },
    {
      "heading": "Run the same prompt again next month",
      "paragraphs": [
        "Save your prompt in a note on your phone or computer. At the start of next month, copy the new reviews into a fresh document, remove the names, and run the same prompt. Compare the new list to the old one.",
        "If the theme you fixed moves down the list or disappears, keep doing what you changed. If it stays at the top, read the new quotes for details you missed the first time. You can also reply to the reviews that raised the issue and tell those customers what you changed."
      ]
    }
  ],
  "faq": [
    [
      "Which AI tool works best for sorting customer reviews?",
      "Any general AI chat tool, such as ChatGPT, Claude or Gemini, can sort pasted reviews into themes. Choose one whose training setting you can find and switch off, and reuse the same detailed prompt each month so you can compare results."
    ],
    [
      "Is it safe to paste customer reviews into an AI tool?",
      "Reviews on Google, Yelp and Facebook are public, but delete reviewer names and personal details before you paste them. Switch off the setting that lets the company train on your chats. Dental offices and other health businesses should ask their HIPAA contact first."
    ],
    [
      "What if the AI quotes a review that does not exist?",
      "Cross out that quote and recount the theme using only quotes you found in your own review document with Command+F or Ctrl+F. If a theme loses its support, drop it from your fix list."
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
  alternates: { canonical: "/blog/using-ai-to-turn-customer-reviews-into-a-to-do-list" },
  title: { absolute: POST.title },
  description: POST.description,
  // Without its own openGraph a post inherits the blog index's "Blog by Elijah Purcell" as
  // og:title, which is what LinkedIn and Medium showed for every post until 9 Nov 2026.
  openGraph: {
    title: POST.title,
    description: POST.description,
    url: "/blog/using-ai-to-turn-customer-reviews-into-a-to-do-list",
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
        { name: POST.title, href: "/blog/using-ai-to-turn-customer-reviews-into-a-to-do-list" },
      ]} />}
      kicker={POST.category}
      title={POST.title}
      meta="18 December 2026, 5 minute read"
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
        slug: "using-ai-to-turn-customer-reviews-into-a-to-do-list",
        title: POST.title,
        description: POST.description,
        published: "2026-12-18",
      }} />
    </PostLayout>
  );
}
