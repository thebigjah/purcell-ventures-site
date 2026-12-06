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
  "title": "AI translation for customer messages: how to check it",
  "slug": "ai-translation-customer-messages",
  "description": "Use AI to draft translations, then back-translate the reply, check names, dates and prices by hand, and keep private customer details out of the prompt.",
  "category": "Guide",
  "lede": "You can use AI to translate customer messages, but treat every translation as a draft. Give the tool context about your business, translate your reply back into English in a separate tool, and check every name, date, time and price by hand before you send it.",
  "sections": [
    {
      "heading": "Where AI translation fits in your inbox",
      "paragraphs": [
        "A customer emails your salon in Spanish. A family messages your restaurant in Vietnamese about a party booking. A tool like ChatGPT, Claude, Google Translate or DeepL can turn those messages into English and help you draft a reply in their language.",
        "Anthropic's AI Fluency framework calls the first decision Delegation: deciding whether, when and how AI should take part in a task. I completed 12 Anthropic Academy courses, including AI Fluency: Framework & Foundations, and this is the habit I use most. Reading an incoming message is a low-risk job for AI. A reply that confirms a price, a time or a health instruction carries more risk, so you read and approve that part yourself.",
        "The framework also separates automation, where AI carries out set instructions, from augmentation, where you and the AI work through something together. Customer replies belong in augmentation. You decide what to say, and the AI helps you say it in another language."
      ]
    },
    {
      "heading": "Give the tool context before you paste the message",
      "paragraphs": [
        "AI Fluency calls this Description: stating your goal clearly enough to get useful output. A bare \"translate this\" leaves the model guessing about your business, your customer and the words you use for your services.",
        "Before you paste a customer message, tell the tool four things. Say who you are, such as a family restaurant in Tuscaloosa. Say who the customer is and how formal to sound. Show what a good reply looks like by pasting a past reply you liked. List your constraints, such as keeping menu item names in English.",
        "Here is a starting prompt you can copy: \"I own a hair salon. Translate this customer message into English. Then help me write a short, friendly reply in the customer's language. Keep service names like balayage and silk press as they are. Flag any word you are unsure about instead of guessing.\"",
        "That last line matters. Models can state wrong things with confidence, and the flagged words give you a list of spots to check. A model also knows only its training data and what you paste in, so it has no idea your hours changed last week. Put your current hours, prices and policies in the prompt."
      ]
    },
    {
      "heading": "Translate your reply back into English",
      "paragraphs": [
        "AI Fluency calls the next skill Discernment: judging how useful an output actually is. You probably cannot read the language you are replying in, so you need a way to judge the draft anyway.",
        "Open a different tool or a new chat, paste in only the translated reply, and ask for an English translation. If you drafted in ChatGPT, check in Google Translate or DeepL. The second tool has no memory of what you meant, so it shows you what the customer will actually read.",
        "Compare that English version against what you wanted to say, line by line. Look for a changed tone, a missing sentence, a softened refusal or a promise you never made. If anything changed, fix your English instructions and run the draft again."
      ]
    },
    {
      "heading": "Check names, dates, prices and safety details by hand",
      "paragraphs": [
        "Back-translation shows you the meaning, but it can hide small factual changes. Find these in the translated text and check each one before you send it: the customer's name, the date, the time, the price, your address and your phone number.",
        "Watch the formats. Much of the world writes the day before the month, so 4/5 can mean April 5 or May 4. Write the month as a word, such as \"December 5,\" and write times with a.m. or p.m.",
        "Some messages carry real risk: food allergies at a restaurant, aftercare instructions at a tattoo shop, medication questions at a dental office, a change to a contractor's quote. For those, ask a bilingual employee, friend or church member to read the reply before you send it. If you cannot find one, keep the reply short and plain and ask the customer to call."
      ]
    },
    {
      "heading": "Keep private details out of the prompt",
      "paragraphs": [
        "The last D in AI Fluency is Diligence: owning responsibility for how you use AI and what you do with its output. Your business name goes on the reply, and the customer will hold you to it no matter which tool drafted it.",
        "Before you paste a message, delete phone numbers, card details, home addresses and account numbers. Replace the customer's name with \"the customer.\" The translation needs none of that.",
        "Then check your settings. In ChatGPT, open Settings, then Data controls, and look at \"Improve the model for everyone.\" In Claude, open Settings, then Privacy. Decide whether you want your chats used to train future models and set the switch on purpose. If you run a dental or medical office, talk to whoever handles your HIPAA compliance before any patient message goes into an AI tool."
      ]
    },
    {
      "heading": "A routine to set up this week",
      "paragraphs": [
        "Pick the language your customers write in most. Write your context prompt once and save it in a note on your phone or computer so you can paste it in one step.",
        "Add a short list of words the tool should leave alone: your business name, service names, menu items and street name.",
        "The next time a message arrives in another language, run all three checks. Translate your reply back in a separate tool, check names, dates and prices by eye, and confirm you removed private details before you pasted anything."
      ]
    }
  ],
  "faq": [
    [
      "Is Google Translate good enough for customer messages?",
      "Google Translate can help you understand an incoming message. For your reply, translate it back into English in a different tool and check names, dates, times and prices by eye before you send it."
    ],
    [
      "How do I check a translation if I don't speak the language?",
      "Paste only the translated reply into a different tool or a new chat and ask for an English version. Compare it line by line with what you meant to say, and fix anything that changed."
    ],
    [
      "Can I paste customer messages into ChatGPT or Claude?",
      "Remove names, phone numbers, addresses and payment details first, and check the data settings in the tool. Dental and medical offices should clear any patient message with whoever handles their HIPAA compliance before using an AI tool."
    ],
    [
      "Which customer messages need a human translator?",
      "Messages about food allergies, tattoo aftercare, medication or changes to a contract or quote need a bilingual person to read the reply. If you cannot find one, keep the reply short and ask the customer to call."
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
  alternates: { canonical: "/blog/ai-translation-customer-messages" },
  title: { absolute: POST.title },
  description: POST.description,
  // Without its own openGraph a post inherits the blog index's "Blog by Elijah Purcell" as
  // og:title, which is what LinkedIn and Medium showed for every post until 9 Nov 2026.
  openGraph: {
    title: POST.title,
    description: POST.description,
    url: "/blog/ai-translation-customer-messages",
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
        { name: POST.title, href: "/blog/ai-translation-customer-messages" },
      ]} />}
      kicker={POST.category}
      title={POST.title}
      meta="6 December 2026, 5 minute read"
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
        slug: "ai-translation-customer-messages",
        title: POST.title,
        description: POST.description,
        published: "2026-12-06",
      }} />
    </PostLayout>
  );
}
