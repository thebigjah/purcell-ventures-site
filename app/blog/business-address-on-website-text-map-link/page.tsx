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
  "title": "Business address on your website: text plus a map link",
  "slug": "business-address-on-website-text-map-link",
  "description": "Put your full address on your site as plain text with a tap-to-open map link, then check the pin, suite number and entrance so customers find the right door.",
  "category": "Guide",
  "lede": "Show your address on your website as plain text that people can copy, and wrap it in a link that opens Google Maps or Apple Maps. Then check that the map pin, suite number and entrance notes all point to the door customers actually use. Text works for phones, search engines and screen readers.",
  "sections": [
    {
      "heading": "Why the address belongs in text",
      "paragraphs": [
        "I often find a business address sitting inside a picture. It might be a banner graphic, a flyer image or a logo with the street printed under it. It looks fine on a laptop. On a phone, nobody can press and hold to copy it, and the map app cannot read it.",
        "Search engines read text. Screen readers used by blind and low-vision customers read text. Phone browsers can turn text into a tappable address. A picture of your address does none of that for you.",
        "Type the full address on your site the way you would write it on an envelope: street number, street name, suite or unit, city, state and ZIP code. Put it in your footer so it shows on every page, and again on your contact page."
      ]
    },
    {
      "heading": "How to build the map link",
      "paragraphs": [
        "Make the address itself a link. When a customer taps it, their map app should open with your business already in the search box.",
        "For Google Maps, use this format: https://www.google.com/maps/search/?api=1&query= followed by your business name and address, with plus signs in place of spaces. Google documents this format under Maps URLs, and on most phones it opens the Google Maps app.",
        "A second option is the Share button on your listing in Google Maps. Search for your business, tap Share, and copy the link it gives you. That link points to your exact listing, with your reviews and hours attached.",
        "If you want an embedded map too, put it below the text address. An embedded map on its own makes the address hard to copy, and it can slow the page down on a weak cell signal."
      ]
    },
    {
      "heading": "Mistakes that send people to the wrong door",
      "paragraphs": [
        "The pin sits in the wrong spot. Google and Apple sometimes drop the pin in the middle of a building or a shopping center lot. Open your Google Business Profile, choose Edit profile, then Location, and move the pin onto your entrance. In Apple Business Connect, open your location and check the pin there as well.",
        "The suite number is missing. In a strip center or office building, a street address alone leaves customers walking from door to door. Put the suite, unit or floor on the same line as the street on every listing.",
        "The entrance is around back. If customers come in from a side street, a rear lot or a shared hallway, say so in one plain sentence under the address. For example: Park behind the building and use the door with our sign on it.",
        "The old address still shows up. After a move, the old street can linger in your footer, your contact page, a PDF menu, your Facebook page and your Yelp listing. Each one can send a customer to an empty storefront."
      ]
    },
    {
      "heading": "Make every listing match",
      "paragraphs": [
        "Your website, Google Business Profile, Apple Business Connect, Facebook page, Yelp listing and Bing Places should all show the same address with the same spelling. Pick one version and use it everywhere. If your site says Suite 4 and Google says Ste. 4B, find out which one is right and fix the other.",
        "Whoever manages your site can also add your address to the page code using the LocalBusiness and PostalAddress types from schema.org. Search engines read that code directly. The visible address and the code version should match word for word."
      ]
    },
    {
      "heading": "A phone check you can do this week",
      "paragraphs": [
        "Pick up your phone and run this check yourself, or ask a friend who has never visited your business to run it from home.",
        "Open your website and find your address. Press and hold on it. If you cannot select the text, it lives inside an image, and you should replace it with typed text.",
        "Tap the address or the map link. Watch where the map app takes you. Zoom all the way in and look at where the pin lands. It should sit on the door customers use.",
        "Then search your business name in Google Maps and Apple Maps. Compare the address, suite number and pin with what your site shows. Write down every place that disagrees and fix them one at a time, starting with your Google Business Profile."
      ]
    }
  ],
  "faq": [
    [
      "Should I put my address in text or an image on my website?",
      "Put it in text. Text lets customers copy and tap the address, lets search engines read it, and lets screen readers say it out loud. An image of your address does none of those things."
    ],
    [
      "How do I make my address open in Google Maps?",
      "Link the address to https://www.google.com/maps/search/?api=1&query= followed by your business name and address, with plus signs for spaces. You can also copy a link from the Share button on your Google Maps listing."
    ],
    [
      "How do I fix a Google Maps pin in the wrong place?",
      "Open your Google Business Profile, choose Edit profile, then Location, and move the pin onto the entrance customers use. Then check that your website shows the same address and suite number."
    ],
    [
      "Does my address need to match on every site?",
      "Yes. Your website, Google Business Profile, Apple Business Connect, Facebook, Yelp and Bing Places should show the same address with the same spelling, so customers and map apps all land at the same door."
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
  alternates: { canonical: "/blog/business-address-on-website-text-map-link" },
  title: { absolute: POST.title },
  description: POST.description,
  // Without its own openGraph a post inherits the blog index's "Blog by Elijah Purcell" as
  // og:title, which is what LinkedIn and Medium showed for every post until 9 Nov 2026.
  openGraph: {
    title: POST.title,
    description: POST.description,
    url: "/blog/business-address-on-website-text-map-link",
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
        { name: POST.title, href: "/blog/business-address-on-website-text-map-link" },
      ]} />}
      kicker={POST.category}
      title={POST.title}
      meta="12 December 2026, 4 minute read"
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
        slug: "business-address-on-website-text-map-link",
        title: POST.title,
        description: POST.description,
        published: "2026-12-12",
      }} />
    </PostLayout>
  );
}
