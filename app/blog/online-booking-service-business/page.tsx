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
  "title": "Online booking for a service business: when it fits",
  "slug": "online-booking-service-business",
  "description": "Online booking saves phone time for fixed-length services, but setup and upkeep take real work. Here is what to check, and when phone booking still fits better.",
  "category": "Guide",
  "lede": "Online booking fits a service business when most appointments have a set length and a set price. Setup means choosing your hours, buffers and cancellation rules. After launch, plan on a weekly check of the calendar. If most jobs need a conversation before you can quote them, keep phone booking.",
  "sections": [
    {
      "heading": "Which appointments work well online",
      "paragraphs": [
        "I ask owners one question before I add a booking button to a site. Can a customer pick the right service without talking to you first? If the answer is yes for most of your work, customers can book those appointments without calling you.",
        "Good fits have a fixed length and a fixed menu. A men's cut, a teeth cleaning, a lash fill, a flash tattoo from your wall, or a pastor's open office hours all work. The customer picks a service, picks a time and shows up.",
        "Poor fits change from job to job. A custom sleeve, a kitchen remodel estimate or a color correction usually needs you to see photos or ask questions before you can set a time or a price."
      ]
    },
    {
      "heading": "What the tools cost you in time",
      "paragraphs": [
        "Signing up is the easy part. Square Appointments, Calendly, Acuity Scheduling, Vagaro and the appointment schedule feature in Google Calendar all let you create an account and a first service without much effort.",
        "Pick the tool that matches what you already use. If you take payments with Square, Square Appointments keeps bookings and payments in one place. If you run your day from Google Calendar, its appointment schedule may cover a simple setup. Check which settings your plan includes, since some Google appointment schedule features require a paid Google Workspace plan. Salons and spas often look at Vagaro because it handles staff schedules and client cards.",
        "The real time goes into decisions. You have to list every service with its length, decide how much gap you need between appointments, choose how far ahead people can book, and write a cancellation policy you will actually enforce. Each of those choices needs you, because nobody else knows how long your color process or your drive between jobs takes.",
        "After launch, the ongoing cost is upkeep. Every time you take a day off, change your hours or add a service, you have to update the booking tool too. If you forget, a customer books a slot you cannot honor. I tell owners to pick one day each week to open the booking calendar and compare it to their real schedule."
      ]
    },
    {
      "heading": "Settings to check before you turn it on",
      "paragraphs": [
        "Most booking tools have these settings under slightly different names. Find each one before you put the booking link on your site.",
        "Time zone. Confirm the account uses Central Time. A wrong time zone shifts every appointment, and customers show up at the wrong hour.",
        "Buffer time. In Calendly, open an event type and look under Limits and buffers. Add enough gap to clean a chair, sterilize equipment or drive to the next job.",
        "Minimum notice. This setting stops someone from booking a slot that starts in a few minutes while you are with another customer.",
        "Calendar conflicts. Connect the tool to the calendar you already use so personal events and phone bookings block those times. In Calendly, check which calendars it checks for conflicts.",
        "Intake questions. Ask only what you need, such as the service address for a contractor or a reference photo for a tattoo. Never ask for card numbers or health details in a free text box. Dentists should keep health questions inside their patient system.",
        "Cancellation policy. Write it in one or two plain sentences and show it on the booking page. If you want to charge a no-show fee, your tool needs a card on file, which Square Appointments and Vagaro both support."
      ]
    },
    {
      "heading": "Book a test appointment yourself",
      "paragraphs": [
        "Before you share the link, open your site on your phone in a private browser window and book an appointment as a customer. Use a different email address from the one on the account.",
        "Then check four things. Did the confirmation email arrive, and did it land in spam? Does the appointment show on your calendar at the right time? Does the reminder go out when you expect? Can you cancel and reschedule from the link in the email?",
        "Fix anything that fails, then book a second test. Delete both test appointments when you finish so they do not block real customers.",
        "Put the booking button where people look for it: the top of your homepage, your services page and your Google Business Profile. Google Business Profile has a field for an appointment link under Edit profile."
      ]
    },
    {
      "heading": "When the phone still works better",
      "paragraphs": [
        "Keep the phone as your main tool if most of your work needs a quote, a consultation or photos first. Custom tattoos, remodels, roof repairs and event bookings fall here. An open online slot lets people book work you have not agreed to do yet.",
        "Also think about who calls you. Some customers, especially longtime regulars, would rather talk to a person. If your regulars call anyway, an online calendar adds a second system for you to keep in sync and saves you very few calls.",
        "Phone booking also fits when you work alone and cannot check a booking app between customers. A missed online booking causes more trouble than a missed call, because the customer believes they have a confirmed time.",
        "You can run both. Put fixed services online and add a line on the booking page that names the services that need a call, with your phone number right beside it."
      ]
    }
  ],
  "faq": [
    [
      "Which online booking tool should a small business use?",
      "Start with the tool that matches what you already use. Square Appointments keeps bookings and payments together if you take payments with Square. Google Calendar's appointment schedule or Calendly can cover a simple calendar link, and many salons and spas look at Vagaro for staff schedules."
    ],
    [
      "How much work does online booking take after setup?",
      "The main ongoing work is keeping the booking tool matched to your real schedule. Update it every time you take a day off, change hours or add a service, and set one day each week to compare the booking calendar with your actual plans."
    ],
    [
      "When should a business keep phone booking instead?",
      "Keep phone booking as the main option when most jobs need a quote, photos or a consultation before you can set a time, when your regular customers prefer to call, or when you work alone and cannot check a booking app between customers."
    ],
    [
      "How do I test my booking page before customers use it?",
      "Book an appointment on your phone in a private browser window with a different email address. Confirm the email arrives outside spam, the time shows correctly on your calendar, the reminder sends, and the cancel and reschedule links work. Then delete the test bookings."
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
  alternates: { canonical: "/blog/online-booking-service-business" },
  title: { absolute: POST.title },
  description: POST.description,
  // Without its own openGraph a post inherits the blog index's "Blog by Elijah Purcell" as
  // og:title, which is what LinkedIn and Medium showed for every post until 9 Nov 2026.
  openGraph: {
    title: POST.title,
    description: POST.description,
    url: "/blog/online-booking-service-business",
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
        { name: POST.title, href: "/blog/online-booking-service-business" },
      ]} />}
      kicker={POST.category}
      title={POST.title}
      meta="10 December 2026, 5 minute read"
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
        slug: "online-booking-service-business",
        title: POST.title,
        description: POST.description,
        published: "2026-12-10",
      }} />
    </PostLayout>
  );
}
