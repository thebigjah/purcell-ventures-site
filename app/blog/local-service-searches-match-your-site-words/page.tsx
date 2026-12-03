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
  "title": "Local service searches: match your site to what people type",
  "slug": "local-service-searches-match-your-site-words",
  "description": "Customers search the service plus a city or \"near me.\" Use their exact words in your page titles, headings and Google Business Profile so Google can match you.",
  "category": "Guide",
  "lede": "Customers search with plain words: the service they need plus a place, like \"plumber Tuscaloosa\" or \"tattoo shop near me.\" Google compares those words with the words on your website and your Google Business Profile. If your pages use different words than your customers do, Google has a harder time connecting you to them.",
  "sections": [
    {
      "heading": "How people search for a local service",
      "paragraphs": [
        "Local searches tend to follow a simple pattern. A person types the service and then either a city or the words \"near me.\" Think \"dentist Northport,\" \"hair salon Tuscaloosa,\" \"roof repair near me\" or \"emergency plumber open now.\"",
        "People also use their own words, and those words often differ from the ones a business uses. A shop owner might write \"custom body art\" while customers type \"tattoo.\" A dental office might list \"restorative dentistry\" while patients search \"tooth filling\" or \"broken tooth.\" Google can connect related terms, but your customers' plain words give it the clearest signal.",
        "Google fills in the \"near me\" part with the searcher's location, so you can leave that phrase off your pages. Your job is to name your service in plain words and say clearly where you work."
      ]
    },
    {
      "heading": "Find the words your customers use",
      "paragraphs": [
        "Start with Google itself. Open a private browser window, type your main service and your city slowly, and write down what appears in the suggestion list under the search box. Those suggestions come from what people search.",
        "Next, run the search and scroll to the \"People also ask\" box and the \"Related searches\" list at the bottom of the results. Copy any phrasing that matches work you actually do.",
        "If you have Google Search Console set up, open it, click Performance, then Search results, and look at the Queries tab. That list shows the exact phrases people typed before your site showed up in their results.",
        "Last, pay attention to your own phone calls, texts and messages for a week. Write down the words people use when they ask for help. A customer who says \"my sink is backing up\" probably searches with similar words."
      ]
    },
    {
      "heading": "Put those words where Google reads them",
      "paragraphs": [
        "When I review a local business website, the first thing I check is whether the page title uses the words customers type. The page title is the text in the browser tab and the blue link in search results. Most website builders let you edit it in the page's SEO settings. A clear title reads like \"Tattoo shop in Tuscaloosa | Custom and walk-in tattoos.\"",
        "Then check the main heading at the top of the page. Name the service and the city in plain words there too.",
        "Read your first paragraph next. It should say what you do, who you do it for, and which towns you serve, such as Tuscaloosa, Northport and Cottondale.",
        "Finally, look at your footer. List your business name, street address and phone number as real text that Google can read. If that information only lives inside an image or a logo, type it out."
      ]
    },
    {
      "heading": "Give each main service its own page",
      "paragraphs": [
        "If you offer several services, give each one a page with its own title and heading. A salon with a separate page for color, cuts and extensions can use the exact words people type for each one. A single page that lists everything gives Google less to work with.",
        "Write each page for a person who knows nothing about you. Say what the service includes, what to expect at the first visit, and how to book. Put the customer's words in the heading, and explain your trade term below it if you want to keep it.",
        "Avoid repeating the same phrase over and over. Google treats stuffed text as a problem, and customers find it hard to read. Use the phrase in the title, the heading, and once or twice in the text where it reads naturally."
      ]
    },
    {
      "heading": "Match your Google Business Profile to your site",
      "paragraphs": [
        "Your Google Business Profile shows up in the map results, often above the regular links. Sign in to the Google account that manages it, search your business name on Google, and click Edit profile.",
        "Check your primary business category first. Pick the category closest to what customers search, such as \"Tattoo shop\" or \"Plumber.\" Then open the Services section and add your services using the same words you put on your website.",
        "Make sure your business name, address and phone number match your website exactly. Use the same street spelling and the same phone number in both places."
      ]
    },
    {
      "heading": "A check to do this week",
      "paragraphs": [
        "Pick your most important service. Search it with your city name in a private window and write down the suggestions. Then open your homepage and read the page title, the main heading and the first paragraph. If your customers' words appear in none of those three spots, rewrite them first.",
        "After that, update the Services list on your Google Business Profile with the same words. Then move to your next service and repeat the same steps."
      ]
    }
  ],
  "faq": [
    [
      "Do I need to put \"near me\" on my website?",
      "No. Google uses the searcher's location to handle \"near me\" searches. Name your service in plain words, list your city and address as text on your site, and keep your Google Business Profile accurate."
    ],
    [
      "Where can I see what people searched to find my site?",
      "Google Search Console shows this. Open Performance, then Search results, and look at the Queries tab for the exact phrases people typed before your site appeared in their results."
    ],
    [
      "Should I use my industry terms or my customers' words?",
      "Use your customers' words in page titles and headings, since those match what people type into Google. You can still explain your industry term in the body text under that heading."
    ],
    [
      "Will matching my words to customer searches guarantee a higher ranking?",
      "No one can guarantee a ranking. Using your customers' words in your titles, headings and Google Business Profile helps Google understand what you offer and where you offer it."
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
  alternates: { canonical: "/blog/local-service-searches-match-your-site-words" },
  title: { absolute: POST.title },
  description: POST.description,
  // Without its own openGraph a post inherits the blog index's "Blog by Elijah Purcell" as
  // og:title, which is what LinkedIn and Medium showed for every post until 9 Nov 2026.
  openGraph: {
    title: POST.title,
    description: POST.description,
    url: "/blog/local-service-searches-match-your-site-words",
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
        { name: POST.title, href: "/blog/local-service-searches-match-your-site-words" },
      ]} />}
      kicker={POST.category}
      title={POST.title}
      meta="3 December 2026, 5 minute read"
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
        slug: "local-service-searches-match-your-site-words",
        title: POST.title,
        description: POST.description,
        published: "2026-12-03",
      }} />
    </PostLayout>
  );
}
