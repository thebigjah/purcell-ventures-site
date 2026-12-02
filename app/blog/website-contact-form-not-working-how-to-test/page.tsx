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
  "title": "Website contact form not working? How to test it",
  "slug": "website-contact-form-not-working-how-to-test",
  "description": "Send a test message from your own contact form, then check the inbox, spam folder and form settings. Here is how to find where your messages really go.",
  "category": "Guide",
  "lede": "To test your contact form, fill it out yourself from your phone using a personal email address, then watch the inbox you expect it to reach. If nothing arrives within a few minutes, check the spam folder next, then open the form's notification settings to see where messages actually go.",
  "sections": [
    {
      "heading": "Send a test message the way a customer would",
      "paragraphs": [
        "Customers fill out your form from their phones, on their own email accounts, so your test should look the same. Turn off Wi-Fi on your phone, open your website, and use a personal Gmail or Yahoo address that differs from the one the form should send to.",
        "Fill in every required field. In the message box, type the word TEST and today's date. That gives you something exact to search for later.",
        "After you press submit, you should see a thank-you message or a new page. That screen tells you the website accepted the form. The email still has to reach your inbox after that, so the test keeps going.",
        "Wait a few minutes, then search your business inbox for the word TEST. Look in the main inbox, the Spam or Junk folder, the Promotions tab if you use Gmail, and the Other tab if Outlook has Focused Inbox turned on."
      ]
    },
    {
      "heading": "Look up where your form sends messages",
      "paragraphs": [
        "If the test never arrives, your next step is to find the address the form uses. Every form tool keeps this on a settings screen, and you can read it without changing anything.",
        "On a WordPress site with Contact Form 7, go to Contact, then Contact Forms, open your form, and click the Mail tab. The To field holds the address.",
        "With WPForms, edit the form, click Settings, then Notifications, and read the Send To Email Address field. With Gravity Forms, open the form, hover over Settings, and choose Notifications.",
        "On Squarespace, edit the page, click the form block to edit it, and open the Storage tab. The email address listed there receives your submissions.",
        "Write down whatever address you find. Then confirm that someone at your business reads that inbox every day."
      ]
    },
    {
      "heading": "Common setups that send messages to an old inbox",
      "paragraphs": [
        "Form problems usually start with a setting that someone chose years ago and nobody checked again. Here are the setups I look for first.",
        "The address belongs to a former employee, a past owner, or the person who built the site. Their inbox may still exist, or it may reject every message without telling you.",
        "The form sends to an address on an old email service you stopped using, such as a free account from before you set up email on your own domain.",
        "On WordPress, the form uses the site administrator address. Contact Form 7 can fill the To field with a tag such as [_site_admin_email], which pulls from Settings, then General, then Administration Email Address. If your developer's address sits in that field, your leads go to your developer.",
        "An address like info@ forwards to another inbox, and that forward broke when someone changed email providers or deleted a user."
      ]
    },
    {
      "heading": "Why form emails end up in spam",
      "paragraphs": [
        "Many WordPress sites send form email straight from the web hosting server. Gmail and Outlook cannot confirm that server has permission to send for your domain, so they often move those messages to spam or drop them.",
        "Some forms also put the visitor's email address in the From field. When your form claims to send as a Gmail address from a server Gmail does not run, Gmail treats the message as a forgery.",
        "Two fixes handle most of this. First, set the From address to one on your own domain, like forms@yourbusiness.com, and put the visitor's address in the Reply-To field so you can still answer with one click. In Contact Form 7, both fields live on the Mail tab. In WPForms, the From Email and Reply-To fields sit on the same Notifications screen.",
        "Second, install a plugin such as WP Mail SMTP and connect it to the service that runs your email, such as Google Workspace or Microsoft 365. Your form email then leaves through your real mail account. Ask whoever manages your domain to confirm your SPF, DKIM and DMARC records, which tell inbox providers which servers may send as you."
      ]
    },
    {
      "heading": "Make the test a regular habit",
      "paragraphs": [
        "A form can stop delivering without any warning on the site. Run the same test after any website update, plugin update, email provider change or staff change.",
        "Put a reminder on your calendar to test the form once a month. It takes a few minutes.",
        "Turn on a saved copy of every submission so you can still read a message if the email never arrives. Gravity Forms keeps one under Forms, then Entries. Contact Form 7 needs a free companion plugin called Flamingo. Squarespace can also send submissions to a Google Drive spreadsheet from the Storage tab.",
        "Last, keep your phone number on the contact page next to the form, so a customer has a second way to reach you if the form fails."
      ]
    }
  ],
  "faq": [
    [
      "How often should I test my website contact form?",
      "Test it once a month and again after any website update, plugin update, email provider change or staff change. Each test takes a few minutes."
    ],
    [
      "Why does my form show a thank-you message but I get no email?",
      "The thank-you screen means the website accepted the form. The email can still go to an old address or land in spam, or Gmail and Outlook can block it. Check the form's notification settings and your spam folder."
    ],
    [
      "How do I stop contact form emails from going to spam?",
      "Set the From address to one on your own domain, put the visitor's address in Reply-To, and send form email through your real email account with a plugin such as WP Mail SMTP. Then have whoever manages your domain confirm your SPF, DKIM and DMARC records."
    ],
    [
      "Where do I find the email address my contact form sends to?",
      "In Contact Form 7, open the form and click the Mail tab. In WPForms, go to Settings, then Notifications. In Gravity Forms, open Settings, then Notifications. On Squarespace, edit the form block and open the Storage tab."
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
  alternates: { canonical: "/blog/website-contact-form-not-working-how-to-test" },
  title: { absolute: POST.title },
  description: POST.description,
  // Without its own openGraph a post inherits the blog index's "Blog by Elijah Purcell" as
  // og:title, which is what LinkedIn and Medium showed for every post until 9 Nov 2026.
  openGraph: {
    title: POST.title,
    description: POST.description,
    url: "/blog/website-contact-form-not-working-how-to-test",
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
        { name: POST.title, href: "/blog/website-contact-form-not-working-how-to-test" },
      ]} />}
      kicker={POST.category}
      title={POST.title}
      meta="2 December 2026, 5 minute read"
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
        slug: "website-contact-form-not-working-how-to-test",
        title: POST.title,
        description: POST.description,
        published: "2026-12-02",
      }} />
    </PostLayout>
  );
}
