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
}

const POST: Data = {
  "title": "Turn a voice memo into a customer update with AI",
  "slug": "turn-voice-memo-into-customer-update-with-ai",
  "description": "Record your update out loud, transcribe it on your phone, then give an AI tool your audience, tone and facts. Check every detail before you send it.",
  "category": "Guide",
  "lede": "Record yourself talking through the update on your phone, turn the recording into text, and paste that text into an AI tool such as Claude with a short note on who the update is for and how it should sound. Then read every date, price and name before you send it.",
  "sections": [
    {
      "heading": "Record the update the way you would say it",
      "paragraphs": [
        "Start with your phone. On an iPhone, open the Notes app, tap the paperclip icon, and choose Record Audio. Notes writes out your words while you talk. On a Google Pixel, the Recorder app does the same job.",
        "Talk through the update the way you would explain it to a regular customer at the counter. Say every fact out loud: the dates, the new hours, the price change, the name of the new hire, and what customers need to do next.",
        "The AI can clean up rambling, filler words and repeats. It only knows the facts you say, so say all of them. If you drift into a second topic, stop and record a second memo."
      ]
    },
    {
      "heading": "Turn the recording into text",
      "paragraphs": [
        "When you finish, open the recording and copy the transcript. In Notes, open the recording and switch to the transcript view. On a Pixel, open the recording in Recorder and tap the Transcript tab.",
        "If your phone offers neither option, skip the recorder. Open the AI app, tap the microphone on your phone's keyboard, and talk straight into the message box. Your keyboard types the words for you.",
        "Do not fix the transcript yet. Typos and incomplete sentences are fine at this stage. The AI will handle them in the next step."
      ]
    },
    {
      "heading": "Tell the AI who the update is for",
      "paragraphs": [
        "Anthropic's AI Fluency framework calls this step Description: stating your goal clearly enough to get useful output. I completed AI Fluency: Framework & Foundations through Anthropic Academy, and this habit changed how I write every prompt.",
        "Paste a short instruction above your transcript in an AI tool such as Claude. Here is one you can copy and change: “Turn this voice memo into a short update for the regular customers of my salon. Write one version for a text message and one for a Facebook post. Keep my words where you can. Use a friendly, plain tone. Put the most important change in the first sentence. Do not add any facts, dates, prices or offers I did not say.”",
        "If customers responded well to an older update, paste it in and write, “Match the tone of this one.” One real example tells the AI more about your voice than a list of adjectives.",
        "The AI does not know your hours, your prices or today's date unless you tell it. It only knows what it learned in training up to a cutoff date, plus what you paste in. Put anything current in the memo or the prompt."
      ]
    },
    {
      "heading": "Check every fact before you send it",
      "paragraphs": [
        "AI tools can state wrong things with full confidence. The AI Fluency framework calls this step Discernment: judging how useful an output actually is.",
        "Put your memo next to the draft. Check each date, time, price, phone number, address and name. Look up the day of the week on a calendar, because a draft can pair the right date with the wrong day.",
        "Watch for anything new. A draft sometimes adds a friendly line that offers a discount or promises something you never said. Delete it.",
        "Then read the draft out loud once. If a sentence sounds like something you would never say, rewrite it in your own words."
      ]
    },
    {
      "heading": "Keep private details out of the prompt",
      "paragraphs": [
        "The fourth part of the framework is Diligence: owning how you use AI and what you do with its output. Your name goes on this update, so you answer for every word in it.",
        "Leave customer names, phone numbers, health details and anything from your booking software out of the memo unless your business has approved the tool and its settings for that kind of data. Most updates only need your own news, hours and prices.",
        "Before you start, check the tool's privacy settings. In Claude, open Settings, then Privacy, and read what each option controls."
      ]
    },
    {
      "heading": "Save your prompt for next time",
      "paragraphs": [
        "The first part of the framework, Delegation, means deciding whether and how AI takes part in a task. For a customer update, you keep the facts and the final read. The AI handles the wording.",
        "Once your prompt works, save it. In Claude, create a Project and paste the prompt into the project instructions. Every new chat inside that Project starts with your audience and tone already in place. A note on your phone works too.",
        "This week, pick one update you have been putting off, such as holiday hours or a new service. Record it, run it through these steps, check every fact, and post it."
      ]
    }
  ],
  "faq": [
    [
      "What app should I use to record a voice memo for AI?",
      "On an iPhone, the Notes app can record audio and write out a transcript while you talk. On a Google Pixel, the Recorder app does the same. On other phones, tap the microphone on your keyboard and speak straight into the AI app's message box."
    ],
    [
      "Will the AI get the facts in my update right?",
      "Not always. AI tools can state wrong dates, prices or names with confidence. Compare every fact in the draft against your memo and a calendar before you send it."
    ],
    [
      "Is it safe to put customer information into an AI tool?",
      "Leave out customer names, phone numbers, health details and booking records unless your business has approved the tool and its settings for that data. Most customer updates only need your own news, hours and prices."
    ],
    [
      "How do I make an AI-written update sound like me?",
      "Tell the AI to keep your words where it can, paste an older update as an example of your tone, and read the draft out loud. Rewrite any sentence you would never say."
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
  alternates: { canonical: "/blog/turn-voice-memo-into-customer-update-with-ai" },
  title: { absolute: POST.title },
  description: POST.description,
  // Without its own openGraph a post inherits the blog index's "Blog by Elijah Purcell" as
  // og:title, which is what LinkedIn and Medium showed for every post until 9 Nov 2026.
  openGraph: {
    title: POST.title,
    description: POST.description,
    url: "/blog/turn-voice-memo-into-customer-update-with-ai",
    type: "article",
    images: ["/opengraph-image"],
  },
};

export default function Post() {
  return (
    <PostLayout
      crumbs={<Breadcrumbs trail={[
        { name: "Home", href: "/" },
        { name: "Blog", href: "/blog" },
        { name: POST.title, href: "/blog/turn-voice-memo-into-customer-update-with-ai" },
      ]} />}
      kicker={POST.category}
      title={POST.title}
      meta="30 November 2026, 5 minute read"
    >
      <p>{POST.lede}</p>

      {POST.sections.map((s) => (
        <section key={s.heading}>
          <h2>{s.heading}</h2>
          {s.paragraphs.map((t, i) => <p key={i}>{linked(t)}</p>)}
        </section>
      ))}

      <p>
        I check small business websites around Tuscaloosa for problems like these. If you
        want me to look at yours, <Link href="/contact">send me the address</Link>.
      </p>

      <PostFaq qa={POST.faq} />

      <PostByline post={{
        slug: "turn-voice-memo-into-customer-update-with-ai",
        title: POST.title,
        description: POST.description,
        published: "2026-11-30",
      }} />
    </PostLayout>
  );
}
