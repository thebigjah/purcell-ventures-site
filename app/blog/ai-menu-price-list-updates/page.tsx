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
  "title": "AI for menu and price list updates: draft, then proofread",
  "slug": "ai-menu-price-list-updates",
  "description": "Let AI draft your menu or price list from your own notes, then check every price, name and hour against your records before it goes on your website.",
  "category": "Guide",
  "lede": "AI can turn your notes into a formatted menu, service list or price sheet while you watch. It can also change a price, drop an item or invent an allergy note without warning. Use it for the first draft, then check every line against your own records before it goes on your website.",
  "sections": [
    {
      "heading": "Give the AI your current list and your changes",
      "paragraphs": [
        "An AI model knows what it learned during training plus whatever you type or paste into the chat. It has no access to your register, your supplier invoices or the menu on your counter. If you ask it to update your menu without giving it the menu, it will make one up.",
        "So start by gathering two things. First, copy the current list from your website, or export it from your point-of-sale system. Most point-of-sale systems have an export option in their item or menu settings that produces a spreadsheet.",
        "Second, write out every change in plain words: the new price for the brisket plate, the haircut you dropped, the new Saturday hours. Put each change on its own line so you can tick them off later."
      ]
    },
    {
      "heading": "Write a prompt with the details AI cannot guess",
      "paragraphs": [
        "I completed 12 Anthropic Academy courses, including AI Fluency: Framework & Foundations. Anthropic's AI Fluency framework teaches that a model writes better drafts when you tell it who the work is for, what a good result looks like, an example to follow, and the limits it has to respect. For a menu update, that looks like this:",
        "\"I run a barbecue restaurant in Tuscaloosa. Below is my current menu, followed by a list of changes. Apply only those changes. Keep my item names, descriptions and section order exactly as I wrote them. Match the format of the Sides section for any new item. Do not add allergy notes, ingredients or prices I did not give you. After the menu, list every line you changed.\"",
        "Paste your current list and your change list under that prompt. The Sides section gives the model a pattern to copy, so new items match the old ones. The request for a list of changed lines lets you compare the model's list with the change list you wrote."
      ]
    },
    {
      "heading": "Proofread every line against your own records",
      "paragraphs": [
        "AI models can state wrong things with full confidence. In a menu, that can mean a price with two digits swapped, a dish missing from a section, or a gluten-free label you never wrote.",
        "Print the old list and the new draft and lay them side by side. Read every price, name, time and phone number out loud, and put a check mark next to each one that matches your records. Count the items in each section of both versions.",
        "Then compare the model's change list to the change list you wrote. Every line on yours should appear on its list, and nothing extra should appear. If a description changed when you did not ask for it, put your original wording back.",
        "Ask the person who cooks or orders the food to read every allergy and ingredient note. A customer may rely on that line to decide what is safe to eat."
      ]
    },
    {
      "heading": "Keep customer and login details out of the chat",
      "paragraphs": [
        "A menu or price list rarely needs private information, so leave it out. Do not paste customer names, phone numbers, appointment notes, card details or your website password into a chat.",
        "Before you use a tool for business work, open its settings and read the privacy or data section. In ChatGPT, look under Settings, then Data controls. In Claude, look under Settings, then Privacy. Decide whether you want the company to use your chats to train future models, and set the switch to match.",
        "Only paste private data into a tool after you have read those settings and decided you are comfortable with them."
      ]
    },
    {
      "heading": "Publish the update everywhere your prices appear",
      "paragraphs": [
        "After the draft passes your check, update every place customers see your prices. That usually means your website page, any PDF menu your site links to, your Google Business Profile, and the printed copy at the counter.",
        "In Google Business Profile, open your profile and edit the Menu or Services section so it matches the new list. If you replace a PDF, delete the old file from your website so search results stop pointing to last season's prices.",
        "Then open your website on your phone and read the live page one more time. You answer for what customers see, so read the published version yourself before you tell your staff the update is done."
      ]
    }
  ],
  "faq": [
    [
      "Does AI know my current prices?",
      "No. An AI model only knows its training data plus what you paste into the chat. Give it your current list and a written list of changes before you ask for a new version."
    ],
    [
      "How do I catch mistakes AI makes in a menu?",
      "Print the old list and the new draft side by side, read every price and name out loud against your records, and ask the person who prepares the food to check the allergy notes."
    ],
    [
      "What should I keep out of an AI chat?",
      "Keep out customer names, phone numbers, appointment notes, card details and passwords. A menu update does not need them, and you should read the tool's privacy settings before you share anything private."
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
  alternates: { canonical: "/blog/ai-menu-price-list-updates" },
  title: { absolute: POST.title },
  description: POST.description,
  // Without its own openGraph a post inherits the blog index's "Blog by Elijah Purcell" as
  // og:title, which is what LinkedIn and Medium showed for every post until 9 Nov 2026.
  openGraph: {
    title: POST.title,
    description: POST.description,
    url: "/blog/ai-menu-price-list-updates",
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
        { name: POST.title, href: "/blog/ai-menu-price-list-updates" },
      ]} />}
      kicker={POST.category}
      title={POST.title}
      meta="7 December 2026, 4 minute read"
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
        slug: "ai-menu-price-list-updates",
        title: POST.title,
        description: POST.description,
        published: "2026-12-07",
      }} />
    </PostLayout>
  );
}
