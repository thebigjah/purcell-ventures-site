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
  "title": "Website accessibility checks you can run yourself",
  "slug": "website-accessibility-checks-you-can-run-yourself",
  "description": "You can test your site for accessibility in an afternoon: check text contrast, add image descriptions, test font sizes with zoom, and use it by keyboard.",
  "category": "Guide",
  "lede": "You can run four useful accessibility checks on your own site this week with free tools and a keyboard. Test your text contrast, give every image a short description, zoom in to check your font sizes, and try using the whole site without a mouse. Each check takes a few minutes per page.",
  "sections": [
    {
      "heading": "Why I run these checks on every site",
      "paragraphs": [
        "When I build or fix a site for a local business, I run these same checks before I hand it over. They catch problems that keep real customers from reading a menu, booking an appointment or finding a phone number.",
        "Your customers include people with low vision, people who use screen readers, people who cannot use a mouse, and people reading their phone outside in bright sun. A few small fixes help all of them.",
        "None of these checks need code. You need a browser, a free website and about an hour."
      ]
    },
    {
      "heading": "Check your text contrast",
      "paragraphs": [
        "Contrast means how much your text color stands out from the background behind it. Light gray text on a white background, or white text on a pale photo, gets hard to read fast.",
        "Open the free WebAIM Contrast Checker at webaim.org/resources/contrastchecker. Paste in your text color and your background color as hex codes. Your site builder shows these codes in its color or theme settings. The checker tells you Pass or Fail for normal text and large text under the WCAG AA standard.",
        "If you see Fail, darken the text or lighten the background and test again. Check your body text, your buttons, your menu links and any text that sits on top of a photo. Text over photos fails often, so add a solid dark overlay behind it or move the text below the image."
      ]
    },
    {
      "heading": "Give every image a description",
      "paragraphs": [
        "Screen readers read web pages aloud to blind and low vision users. When they reach an image, they read its alt text. If the image has no alt text, the listener may hear a long file name or nothing at all.",
        "In WordPress, open Media, then Library, click an image and fill in the Alternative Text field. In Squarespace, Wix and Shopify, click the image, open its settings and look for a field labeled Alt text or something close to it.",
        "Write what the image shows and why it matters on that page. 'Barber shaping a fade haircut at the front chair' tells a listener more than 'barber photo.' Leave out 'image of' because the screen reader already announces it.",
        "If an image holds words, such as a flyer or a photo of your menu, put those words in the alt text. Even better, add them as real text on the page so everyone can read and search them."
      ]
    },
    {
      "heading": "Test your font sizes with zoom",
      "paragraphs": [
        "Small text forces people to pinch and squint. Open your site on your phone and read your home page and your contact page without zooming. If you catch yourself pulling the phone closer, the text needs to get bigger.",
        "On a computer, hold Command and press the plus key on a Mac, or hold Control and press plus on Windows. Keep pressing until the text looks about twice its normal size.",
        "Watch for text that overlaps other text, gets cut off at the edge, or makes you scroll sideways to finish a line. Also watch your menu. If it disappears or stops opening, write that down.",
        "To fix small text, look for the body text or paragraph style in your theme or design settings. Raise the size there so every page changes at once, instead of editing one text box at a time."
      ]
    },
    {
      "heading": "Use your site without a mouse",
      "paragraphs": [
        "Some people move through websites with only a keyboard. Click in your browser's address bar, then press Tab over and over. Each press should move you to the next link, button or form field, and you should see a clear outline around the item you are on.",
        "On a Mac in Safari, turn this on first. Open Safari, choose Settings, click Advanced, and check Press Tab to highlight each item on a webpage. Chrome and Firefox work without that step.",
        "Try the tasks your customers care about. Open the menu, reach the phone number, fill out the contact form using Tab, and press Enter to submit. Close any pop-up with the Escape key. Press Shift and Tab together to move backward.",
        "Write down anything you cannot reach, any spot where the outline vanishes, and any pop-up you cannot close. These usually need a developer, because the fix requires changes to the theme code."
      ]
    },
    {
      "heading": "Run a free scan to catch the rest",
      "paragraphs": [
        "After your manual checks, install the free WAVE browser extension from WebAIM for Chrome, Firefox or Edge. Open a page and click the WAVE icon. It marks problems right on the page, such as missing alt text, empty links, form fields without labels and low contrast.",
        "Start with the red error icons. Fix those first, then scan again. Keep a short list of what you changed and the date, and run the same checks after any big site update.",
        "A scan tool cannot judge everything. It cannot tell whether your alt text describes the photo well, so your own read-through still matters."
      ]
    }
  ],
  "faq": [
    [
      "What is alt text?",
      "Alt text is a short written description of an image that screen readers read aloud. You add it in the image settings of your site builder, in a field usually labeled Alt text or Alternative Text."
    ],
    [
      "How do I check color contrast on my website?",
      "Copy your text and background colors as hex codes from your site builder's design settings, paste them into the free WebAIM Contrast Checker, and look for Pass under WCAG AA. If it says Fail, darken the text or lighten the background."
    ],
    [
      "How can I test my website with a keyboard?",
      "Click in the address bar and press Tab to move through links, buttons and form fields. You should see a clear outline on each item. In Safari on a Mac, first turn on Press Tab to highlight each item on a webpage under Settings, then Advanced."
    ],
    [
      "Is there a free tool that checks website accessibility?",
      "Yes. The free WAVE browser extension from WebAIM scans a page and marks problems such as missing alt text, empty links and low contrast. It cannot judge everything, so pair it with your own manual checks."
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
  alternates: { canonical: "/blog/website-accessibility-checks-you-can-run-yourself" },
  title: { absolute: POST.title },
  description: POST.description,
  // Without its own openGraph a post inherits the blog index's "Blog by Elijah Purcell" as
  // og:title, which is what LinkedIn and Medium showed for every post until 9 Nov 2026.
  openGraph: {
    title: POST.title,
    description: POST.description,
    url: "/blog/website-accessibility-checks-you-can-run-yourself",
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
        { name: POST.title, href: "/blog/website-accessibility-checks-you-can-run-yourself" },
      ]} />}
      kicker={POST.category}
      title={POST.title}
      meta="8 December 2026, 5 minute read"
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
        slug: "website-accessibility-checks-you-can-run-yourself",
        title: POST.title,
        description: POST.description,
        published: "2026-12-08",
      }} />
    </PostLayout>
  );
}
