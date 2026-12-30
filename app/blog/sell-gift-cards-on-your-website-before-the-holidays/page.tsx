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
  "title": "Sell gift cards on your website before the holidays",
  "slug": "sell-gift-cards-on-your-website-before-the-holidays",
  "description": "Sell gift cards online through the checkout system you already use, add a clear button to your homepage, and test a real purchase before the holiday rush.",
  "category": "Guide",
  "lede": "Start with the system that already takes your payments. Square, Shopify and Toast all offer digital gift cards that customers can buy online and redeem with you. Turn that feature on, link to it from your homepage, and buy one yourself to test it before the holidays.",
  "sections": [
    {
      "heading": "Check the system you already pay for",
      "paragraphs": [
        "Log in to your point of sale or booking system and search its help center for \"gift cards.\" Starting there keeps gift card sales, balances and redemptions in the same place as your other sales.",
        "In Square, open Square Dashboard and look for Gift Cards. Square lets you set up an eGift Card order page and gives you a link to share. In Shopify, open Products, then Gift cards, and add a gift card product. If you run a restaurant on Toast, look for the eGift card option in your Toast account or ask Toast support whether your plan includes it.",
        "Menu names and plan features change, so read the current help page before you start. Write down any monthly fee, processing fee or per-card fee you find there.",
        "If your system has no gift card feature, ask its support team which gift card services connect to it. Choose one that lets your staff look up a balance at the counter."
      ]
    },
    {
      "heading": "Decide the terms before you turn it on",
      "paragraphs": [
        "Pick a few preset amounts that match what you sell. A salon can use the prices of its most popular services. A restaurant can use the usual cost of a meal for two. Add a custom amount field if your system offers one.",
        "Next, write your terms in plain sentences. Say where customers can use the card, whether it works online and in person, whether you give refunds on gift cards, and what happens if someone loses the code.",
        "Federal law limits expiration dates and inactivity fees on gift cards, and states can add their own rules. The simplest policy for a small business is a card with no expiration date and no fees. If you want either one, read the Consumer Financial Protection Bureau's gift card pages and check your state's rules first.",
        "Ask your bookkeeper how to record gift card sales. You receive the money before you provide the product or service, so your books need to show what you still owe the cardholder."
      ]
    },
    {
      "heading": "Put the gift card link where shoppers will see it",
      "paragraphs": [
        "Add a button to the top section of your homepage with the words \"Buy a gift card.\" Add a \"Gift cards\" link to your main menu too. Both should go straight to the purchase page.",
        "I also recommend a simple gift card page on your own website. Include the amounts, how delivery works, where the recipient can use the card, your terms and the purchase button. Use \"Gift cards\" plus your business name and city as the page title, so people who search for it can recognize your page.",
        "Then update your Google Business Profile. Sign in to the Google account that manages it, search for your business name, and choose the option to add an update. Write a short post about gift cards, add a button, and paste the link to your gift card page.",
        "Put the same link in your Instagram and Facebook profiles, and in the email you send to customers before the holidays."
      ]
    },
    {
      "heading": "Buy one yourself and redeem it",
      "paragraphs": [
        "Use your phone with Wi-Fi turned off. Open your homepage, tap the gift card button, and buy the smallest amount you offer. Send it to a second email address that you can check.",
        "As you go, confirm each of these points: the button opens the right page, the form fits your phone screen, the buyer gets a receipt, and the recipient gets the card. Check the spam folder if the email does not show up. Read the message as if you had never heard of your business, and make sure it includes your business name, address and website.",
        "Now redeem the card at your counter or on your booking page. Ask a staff member to do it without your help. If they get stuck, write the steps on one page and keep it next to the register.",
        "Use part of the balance and confirm that the system shows the correct amount left."
      ]
    },
    {
      "heading": "Plan for last-minute buyers and January visits",
      "paragraphs": [
        "Digital cards help people who shop late because they arrive by email. State that clearly on your gift card page with a sentence such as \"We send digital gift cards by email.\" If your system lets the buyer choose a delivery date, mention that too.",
        "If you also sell physical cards, post your last mailing date and your holiday pickup hours on the same page. Update your holiday hours in your Google Business Profile at the same time.",
        "Prepare for redemptions after the holidays. Tell your staff to expect gift cards, check your January appointment openings, and keep the gift card button on your site all year for birthdays and other occasions.",
        "This week, do one thing first: log in to your payment system and find its gift card page. Once you know what it offers, set the amounts, add the homepage button and run the test purchase."
      ]
    }
  ],
  "faq": [
    [
      "Can I sell gift cards on my website without an online store?",
      "Yes. Some point of sale systems, including Square, give you a gift card order page with its own link. You can add a button on your existing website that opens that page, so you do not need to build a full online store."
    ],
    [
      "Should small business gift cards expire?",
      "A card with no expiration date and no fees is the simplest policy. Federal law limits expiration dates and inactivity fees, and states can add their own rules, so check both before you set either one."
    ],
    [
      "Where should I put the gift card link on my website?",
      "Put a \"Buy a gift card\" button in the top section of your homepage and a \"Gift cards\" link in your main menu. Add the same link to your Google Business Profile, your social media profiles and your holiday email."
    ],
    [
      "How do I test online gift cards before the holidays?",
      "Buy the smallest card you offer on your phone and send it to a second email address. Confirm that the receipt and card arrive, then ask a staff member to redeem part of it and check the remaining balance."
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
  alternates: { canonical: "/blog/sell-gift-cards-on-your-website-before-the-holidays" },
  title: { absolute: POST.title },
  description: POST.description,
  // Without its own openGraph a post inherits the blog index's "Blog by Elijah Purcell" as
  // og:title, which is what LinkedIn and Medium showed for every post until 9 Nov 2026.
  openGraph: {
    title: POST.title,
    description: POST.description,
    url: "/blog/sell-gift-cards-on-your-website-before-the-holidays",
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
        { name: POST.title, href: "/blog/sell-gift-cards-on-your-website-before-the-holidays" },
      ]} />}
      kicker={POST.category}
      title={POST.title}
      meta="30 December 2026, 5 minute read"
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
        slug: "sell-gift-cards-on-your-website-before-the-holidays",
        title: POST.title,
        description: POST.description,
        published: "2026-12-30",
      }} />
    </PostLayout>
  );
}
