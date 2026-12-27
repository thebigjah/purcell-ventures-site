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
  "title": "How SSL certificates renew and why renewal fails",
  "slug": "how-ssl-certificates-renew",
  "description": "Your web host's software renews your SSL certificate before it expires. Learn what stops a renewal and how to check your expiration date in Chrome.",
  "category": "Guide",
  "lede": "An SSL certificate expires on a fixed date, and software at your web host has to replace it before then. If the replacement fails, visitors see a full-page browser warning. You can look up your date in Chrome today, and I would put it on your calendar.",
  "sections": [
    {
      "heading": "Find your expiration date in Chrome",
      "paragraphs": [
        "Open your site in Chrome on a computer. Click the icon just to the left of the web address, click \"Connection is secure,\" then click \"Certificate is valid.\" A window opens with a line labeled \"Expires On.\"",
        "Write that date down.",
        "Now type your address the other way. If you started with www, leave it off. If you left it off, add it. Your site may send both versions to the same page, and that is fine. You are checking that neither one shows a warning.",
        "If you use a separate address for booking or online ordering, such as a subdomain that starts with \"book\" or \"order,\" check that one too. It can have its own certificate with its own date."
      ]
    },
    {
      "heading": "What happens during a renewal",
      "paragraphs": [
        "A company called a certificate authority issues the certificate. Let's Encrypt is one that issues them for free. Before it issues a new one, it checks that whoever is asking controls the domain.",
        "One common check works like this. Your host's software puts a small file on your site, under a folder named .well-known/acme-challenge. The certificate authority requests that file over the internet. If it gets the right file back, it issues the certificate, and your host installs it.",
        "The other common check uses a DNS record. The software adds a TXT record to your domain, and the certificate authority reads it.",
        "Let's Encrypt certificates last 90 days by default as I write this in December 2026, and Let's Encrypt has announced shorter ones. The industry limit for any public certificate is 200 days right now. It drops to 100 days for certificates issued on or after March 15, 2027. If someone installs yours by hand once a year, that routine no longer works."
      ]
    },
    {
      "heading": "Settings that stop a renewal",
      "paragraphs": [
        "Start with DNS if you changed hosts recently. Your domain's A record holds the address of your web server. If the A record is right but an old AAAA record still lists the previous server, Let's Encrypt may request the file from the wrong machine. People miss this one because the site can still load on their own phone.",
        "A security plugin or firewall can block the request for the file. Look for rules that block visitors by country, because Let's Encrypt checks from servers in more than one country. A password on the whole site can block the request as well.",
        "A CAA record is a DNS entry that lists which certificate authorities may issue for your domain. If you have one and it leaves out the company your host uses, that company has to refuse.",
        "Your domain registration is a separate bill with a separate date. If the domain lapses, the certificate cannot renew either. Log in to your registrar, the company where you bought the domain, and confirm that auto-renew is on and the card on file is current.",
        "If your site runs through Cloudflare, Chrome shows you Cloudflare's certificate. Your host may have a second one behind it. Ask your host for that expiration date, because Chrome will not show it to you."
      ]
    },
    {
      "heading": "Set up a check that does not depend on your host",
      "paragraphs": [
        "Put a repeating monthly event on your calendar called \"Check SSL date.\" Paste the Chrome steps into the notes so you or an employee can follow them. Each month, compare the new date to the one you wrote down.",
        "When the date moves later, the renewal worked. If the date has not moved and it is less than two weeks away, contact your host that day.",
        "Do not wait for an email from Let's Encrypt. It stopped sending expiration notices in 2025. Your host or a monitoring service may still send them, so log in to your hosting account and confirm that the contact email is one you read."
      ]
    },
    {
      "heading": "If the warning is already showing",
      "paragraphs": [
        "In Chrome, the warning page says \"Your connection is not private.\" Look for the small code on that page. NET::ERR_CERT_DATE_INVALID points to an expired certificate or a wrong clock on the device, so try a second device first.",
        "If your host uses cPanel, log in and open \"SSL/TLS Status.\" Find your domain in the list and read the message beside it. Fix what the message names, then click \"Run AutoSSL.\" If you do not see that page or that button, your host controls it and you need their support team.",
        "Here is a message you can copy: \"The SSL certificate for my domain expired on [date]. Please tell me which validation check failed, what the error said, and whether automatic renewal is on.\" Asking for the error matters. If support only reissues the certificate, the same setting can stop the next renewal.",
        "Do not tell customers to click past the warning. Post your phone number on your Google Business Profile or Facebook page and take orders or bookings by phone until the site loads normally."
      ]
    }
  ],
  "faq": [
    [
      "Does an expired SSL certificate mean someone hacked my site?",
      "No. An expired certificate means its end date passed before a new one took its place. Check the code on the Chrome warning page. NET::ERR_CERT_DATE_INVALID points to a date problem with the certificate or the device's clock."
    ],
    [
      "Does renewing my domain also renew my SSL certificate?",
      "No. You renew the domain with your registrar, and your web host usually handles the certificate. They have different dates, so check both. A lapsed domain will also stop the certificate from renewing."
    ],
    [
      "Can I still buy a certificate that lasts a full year?",
      "You may find a one-year plan for sale, but no single public certificate can last that long now. The limit is 200 days, and it drops to 100 days for certificates issued on or after March 15, 2027. A one-year plan needs replacement certificates during the year."
    ],
    [
      "Why does Chrome show a different certificate than my host does?",
      "A service such as Cloudflare may sit between your visitors and your host. Chrome shows the certificate from Cloudflare, while your host keeps its own. Ask your host for the expiration date of the one on its server."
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
  alternates: { canonical: "/blog/how-ssl-certificates-renew" },
  title: { absolute: POST.title },
  description: POST.description,
  // Without its own openGraph a post inherits the blog index's "Blog by Elijah Purcell" as
  // og:title, which is what LinkedIn and Medium showed for every post until 9 Nov 2026.
  openGraph: {
    title: POST.title,
    description: POST.description,
    url: "/blog/how-ssl-certificates-renew",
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
        { name: POST.title, href: "/blog/how-ssl-certificates-renew" },
      ]} />}
      kicker={POST.category}
      title={POST.title}
      meta="27 December 2026, 5 minute read"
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
        slug: "how-ssl-certificates-renew",
        title: POST.title,
        description: POST.description,
        published: "2026-12-27",
      }} />
    </PostLayout>
  );
}
