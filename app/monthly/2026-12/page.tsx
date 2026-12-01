import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import Cover from "../Cover";
import { ISSUE, COVERS, coverById } from "../covers";
import { FONT_CSS, COVER_CSS, ISSUE_CSS, SPREAD_CSS } from "../styles";
import { MONTHLY_LIVE } from "../release";
import { issueGraph, OG_IMAGE } from "../seo";

// PURCELL VENTURES MONTHLY, ISSUE 1 (November and December 2026).
//
// Rules for this issue, so later edits keep them:
// - Every fact has a source listed beside its piece. No invented numbers, clients or quotes.
// - IQ Installs is left out on purpose: memory says ask Elijah before writing specifics
//   about it, and /portfolio keeps family work off the site.
// - Features carry the PV Press AI desk bylines (Wren, Silas, Sable, Paige), labelled as the
//   AI writing desk at the byline and in the credits. Elijah edits and approves.
// - The founder's letter is a draft until Elijah rewrites it. MONTHLY_LIVE in ../release.ts
//   is the release switch: it removes the DRAFT label and the noindex together.
// - No service prices anywhere. Consulting is "quoted after a free call".

const PATH = `/monthly/${ISSUE.slug}`;
const TITLE = `Purcell Ventures Monthly, Issue ${ISSUE.number}: Red Pencil, Rufus and the Press`;
const DESCRIPTION =
  "Issue 1 of Purcell Ventures Monthly, edited by Elijah Purcell: Red Pencil, the Rufus Rideshare app, Purcell Ventures Press, AI agents for small business and the PV Card App Clip.";
const OG_ALT = "Purcell Ventures Monthly, Issue 1 cover";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  authors: [{ name: "Elijah Purcell", url: "https://elijahpurcell.com/" }],
  robots: MONTHLY_LIVE ? { index: true, follow: true } : { index: false, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PATH,
    type: "article",
    siteName: "Purcell Ventures",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: OG_ALT }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
};

type Piece = { id: string; kicker: string; title: string; stand: string; by: string };

const PIECES: Piece[] = [
  {
    id: "letter",
    kicker: "From the founder",
    title: "Nineteen months in",
    stand: "Elijah Purcell on why he started Purcell Ventures, what it builds, and what this magazine is for.",
    by: "Elijah Purcell",
  },
  {
    id: "red-pencil",
    kicker: "Red Pencil",
    title: "Red Pencil hunts the tells of AI writing",
    stand: "Purcell Ventures is building an editor that flags the patterns readers link to machine-written text, rewrites the flagged lines, and shows every change it made.",
    by: "Wren Waverly",
  },
  {
    id: "rufus",
    kicker: "Rufus Rideshare",
    title: "From one student’s request to the App Store",
    stand: "John White, a student at Georgia College & State University, asked Elijah Purcell in September 2026 for a way to help students get rides from other students they can see and choose. Apple approved Rufus for the App Store on 8 October 2026.",
    by: "Sable Sinclair",
  },
  {
    id: "press",
    kicker: "The Press",
    title: "Fourteen papers and the AI team that writes them",
    stand: "Purcell Ventures Press started on 24 August 2026 with three titles. It now runs fourteen, drafted by an AI writing desk and edited by Elijah Purcell.",
    by: "Paige Pryor",
  },
  {
    id: "agents",
    kicker: "AI agents",
    title: "The first job to hand an AI agent",
    stand: "An AI agent takes a goal and works through the steps itself, using accounts you connect to it. The best first jobs come up every week and end in a draft a person reads.",
    by: "Silas Sutton",
  },
  {
    id: "pv-card",
    kicker: "PV Card",
    title: "The checkmark that didn’t save",
    stand: "People tapped Elijah Purcell’s NFC business card, saw his contact on their iPhone and pressed the checkmark. Nothing saved. Purcell Ventures built an App Clip so the same button does.",
    by: "Wren Waverly",
  },
];

function Sources({ items }: { items: ReactNode[] }) {
  return (
    <p className="ms-src">
      Sources:{" "}
      {items.map((it, i) => (
        <span key={i}>{it}{i < items.length - 1 ? " " : ""}</span>
      ))}
    </p>
  );
}

function Head({ p, n }: { p: Piece; n: number }) {
  return (
    <>
      <p className="ms-k">{String(n).padStart(2, "0")} {p.kicker}</p>
      <h2 id={`${p.id}-title`} className="ms-h">{p.title}</h2>
      <p className="ms-stand">{p.stand}</p>
      <p className="ms-by">
        By {p.by}.{p.by !== "Elijah Purcell" && " AI writing desk, edited by Elijah Purcell."}
      </p>
    </>
  );
}

export default function IssuePage() {
  const cover = coverById(ISSUE.coverId) ?? COVERS[0];
  const [letter, redPencil, rufus, press, agents, pvCard] = PIECES;

  return (
    <main className="mi ms-issue">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(issueGraph(PIECES)) }} />
      <style dangerouslySetInnerHTML={{ __html: FONT_CSS + COVER_CSS + ISSUE_CSS + SPREAD_CSS }} />

      {/* COVER AND CONTENTS. Layout follows Elijah's Design canvas, 1 Dec 2026. */}
      <section className="ms ms--ink ms--cover" aria-label="Cover and contents">
        <div className="ms-cover__img"><Cover c={cover} priority /></div>
        <div className="ms-cover__text">
          <Image src="/monthly/mark-foil.png" alt="Purcell Ventures mark" width={56} height={56} className="ms-mark" />
          <h1 className="ms-nameplate">Purcell Ventures Monthly</h1>
          <p className="ms-issue-line">Issue {ISSUE.number}, {ISSUE.dateLine}. Edited by Elijah Purcell, published by Purcell Ventures LLC.</p>
          <ol className="ms-contents">
            {PIECES.map((p, i) => (
              <li key={p.id}>
                <a href={`#${p.id}`}>
                  <span className="ms-contents__n">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="ms-contents__k">{p.kicker}</span>
                    <span className="ms-contents__t">{p.title}</span>
                    <span className="ms-contents__by">By {p.by}</span>
                  </span>
                </a>
              </li>
            ))}
            <li>
              <a href="#credits">
                <span className="ms-contents__n">{String(PIECES.length + 1).padStart(2, "0")}</span>
                <span>
                  <span className="ms-contents__k">Credits</span>
                  <span className="ms-contents__t">Writers, editor and cover</span>
                </span>
              </a>
            </li>
          </ol>
        </div>
      </section>

      {/* 01 LETTER, in Elijah's own words. */}
      <article id="letter" className="ms ms--ink ms--photo" aria-labelledby="letter-title">
        <div className="ms-photo">
          <Image src="/monthly/letter-photo.jpg" alt="Elijah Purcell, black and white portrait, hand in his hair" width={765} height={1024} sizes="(max-width: 900px) 100vw, 38vw" />
        </div>
        <div className="ms-in">
          <Head p={letter} n={1} />
          <div className="ms-body ms-cols2">
            {!MONTHLY_LIVE && <p className="ms-draft">Draft. Not released yet.</p>}
            <p>
              I started Purcell Ventures because I saw a need in my community. I see people who are more affluent, or better
              equipped with technology, getting ahead of mom-and-pop business owners by brute force, shoving hard workers out of
              markets they&apos;ve had a stake in for decades. That isn&apos;t right. But the world is changing, and someone keeping
              inventory with pen and paper just can&apos;t keep up anymore. I&apos;m trying to use the skills and gifts God has
              given me to give everyone the same advantage, so no one falls behind.
            </p>
            <p>
              Purcell Ventures builds AI systems and custom software for small businesses, advises owners on where AI fits their
              work, and builds websites when a business needs one. I filed the company in Georgia in April 2025, and I run it
              from Tuscaloosa, where I study psychology and data science in the Honors College at The University of Alabama. The
              company runs on COSMIC, a team of 57 AI agents I built. Four of them write for Purcell Ventures Press, and they
              drafted the features in this issue. I edit and approve every piece before it goes out.
            </p>
            <p>
              This magazine is for our followers, partners and anyone interested in what we do. Each issue brings you up to date
              on the state of the company and our projects.
            </p>
            <p>
              This fall I&apos;m proud of Rufus and of Swipr, now in beta. I&apos;m proud of my LinkedIn, of elijahpurcell.com, of
              the updated Purcell Ventures website, and of the platform I&apos;m building with my dad.
            </p>
            <p>
              Inside: Red Pencil, the editor we are building to catch the habits of AI writing. Rufus Rideshare, our first App
              Store release. The Press itself. The first job worth handing an AI agent. And PV Card, which fixes the button
              people kept pressing on my business card.
            </p>
            <p className="ms-sign">Elijah Purcell<span>Founder/CEO, Purcell Ventures LLC</span></p>
            <Sources items={[
              "Georgia Secretary of State filing: formed 8 April 2025 as Zultar LLC, renamed 27 January 2026.",
              <>COSMIC: <Link href="/portfolio">Elijah Purcell&apos;s portfolio</Link>.</>,
              <>Education: <a href="https://elijahpurcell.com/academics/" rel="me">elijahpurcell.com</a>.</>,
              <>Services: <Link href="/what-is-purcell-ventures">What is Purcell Ventures</Link>.</>,
            ]} />
          </div>
        </div>
      </article>

      {/* 02 RED PENCIL. Facts: ~/red-pencil spec 2026-11-14 and docs/eval-findings.md. No prices. */}
      <article id="red-pencil" className="ms ms--cream ms--red" aria-labelledby="red-pencil-title">
        <div className="ms-in ms-2">
          <div className="ms-lead">
            <Head p={redPencil} n={2} />
            <figure className="ms-card ms-markup" aria-label="Example of a Red Pencil edit">
              <p>
                Our team is <del>passionate about delivering seamless</del> <ins>building</ins> software{" "}
                <del>that empowers</del> <ins>for</ins> small businesses<del>, and it&apos;s not just code, it&apos;s a promise</del>.
              </p>
              <figcaption>Stock phrasing and a slogan cut. One reason shows beside every change.</figcaption>
            </figure>
          </div>
          <div className="ms-body ms-cols2">
            <p>
              Red Pencil started on 13 November 2026 as a working page built on Elijah Purcell&apos;s own writing rules. By the
              next day it had a code repository, a design spec and a name. Purcell Ventures plans to launch it as a website first,
              with a public API to follow.
            </p>
            <h3>Two passes over every draft</h3>
            <p>
              A fast rule-based scan goes first and catches the mechanical marks: em dashes, semicolons, stock vocabulary, and
              sentences that knock down one idea to prop up another. A language model then rewrites the flagged sentences. Every
              change shows up as struck and inserted words, with a one-line reason beside it.
            </p>
            <p>
              A second mode reads a screenshot of a web page. It lists the design habits that make a page look generated, scores
              the page on a nine-part rubric, and writes a fix prompt for the designer&apos;s tool of choice, such as Claude Code,
              Cursor or v0.
            </p>
            <h3>The first test results</h3>
            <p>
              On 14 November the company ran the engine on 120 samples: 60 pieces of human writing from before 30 November 2022
              and 60 texts from current Claude models. In the best run, Red Pencil stripped close to every mechanical tell and left
              no em dash or semicolon in any output. It caught 30 percent of the judgment tells, such as punchlines, slogans and
              padded lists. On the human samples it flagged words it should have left alone at a rate of 1.3 percent with Claude
              Opus 5.5 and 2.0 percent with Claude Sonnet 5.5.
            </p>
            <p>
              On 19 November the screenshot mode read 33 examples cut from Elijah&apos;s own guide to visual defects. On Claude
              Opus 5.5 it named the right category of problem in 93.9 percent of them. Each audit returned eight to eleven
              findings per image, so the next test will also check that the finding describes the actual defect.
            </p>
            <p>
              All of these numbers come from a development run. The company plans to rerun the tests on the production setup and
              publish the scores before launch. The plan presents Red Pencil as an editor and rules out selling it as a way to slip
              past AI detectors.
            </p>
            <p>Red Pencil is not public yet.</p>
            <Sources items={[
              "Red Pencil design spec, Purcell Ventures, 14 November 2026.",
              "Red Pencil test report, Purcell Ventures, 14 and 19 November 2026. Development backend, 120 writing samples and 33 screenshot cases.",
            ]} />
          </div>
        </div>
      </article>

      {/* 03 RUFUS. Facts: /portfolio (published by Elijah) and the App Store listing. */}
      <article id="rufus" className="ms ms--green" aria-labelledby="rufus-title">
        <div className="ms-in ms-2">
          <div className="ms-lead">
            <Head p={rufus} n={3} />
            <div className="ms-body">
              <p>
                Purcell Ventures designed and built Rufus as an iPhone app, the company&apos;s first App Store release. Four
                decisions shape how it works.
              </p>
              <p>Everyone signs in with a school email address, so riders only see other students.</p>
              <p>Before a rider says yes, the app shows the driver, the car and the last four digits of its plate.</p>
              <p>One tap shares a ride with a friend or parent, who can follow it without the app or an account.</p>
              <p>Rufus takes no money. A driver suggests a gas share, and the two students settle it between themselves.</p>
              <p>
                Rufus is on the <a href="https://apps.apple.com/us/app/rufus-rideshare/id6813645816" target="_blank" rel="noopener noreferrer">App Store</a>.
              </p>
              <p className="ms-fine">Rufus is an independent app and is not affiliated with or endorsed by Georgia College &amp; State University.</p>
              <Sources items={[
                <><Link href="/portfolio">Elijah Purcell&apos;s portfolio</Link>, Rufus Rideshare section.</>,
                <><a href="https://apps.apple.com/us/app/rufus-rideshare/id6813645816" target="_blank" rel="noopener noreferrer">Rufus Rideshare on the App Store</a>.</>,
                "Screens: Purcell Ventures.",
              ]} />
            </div>
          </div>
          <div className="ms-side">
            <div className="ms-phones" aria-label="Three screens from the Rufus iPhone app">
              <Image src="/portfolio/rufus-01-home.jpg" alt="Rufus home screen showing a ride request with two offers" width={506} height={1100} sizes="(max-width: 900px) 30vw, 214px" />
              <Image src="/portfolio/rufus-02-map.jpg" alt="Rufus map screen" width={506} height={1100} sizes="(max-width: 900px) 30vw, 214px" />
              <Image src="/portfolio/rufus-03-search.jpg" alt="Rufus address search screen" width={506} height={1100} sizes="(max-width: 900px) 30vw, 214px" />
            </div>
            <blockquote className="ms-quote">
              <p>&ldquo;I built it so the people I care about get home safe.&rdquo;</p>
              <cite>Elijah Purcell, on <Link href="/portfolio">his portfolio</Link></cite>
            </blockquote>
          </div>
        </div>
      </article>

      {/* 04 THE PRESS. Facts: ~/pv-press/titles.json, desk.py, each title's how-this-is-written page,
          ~/cosmic/registry/agents (57 agent definitions, counted 20 Nov 2026). */}
      <article id="press" className="ms ms--ink" aria-labelledby="press-title">
        <div className="ms-in">
          <div className="ms-2 ms-2--end">
            <div className="ms-lead"><Head p={press} n={4} /></div>
            <ul className="ms-titles" aria-label="The fourteen Press titles">
              {["The Tuscaloosa Storefront", "Today on the Quad", "Field Notes on Intelligence", "Load Time", "Closing Date", "Certified Free", "Rounds", "Specimen", "Weights & Measures", "First Invoice", "Clock In", "Off Campus", "Open Sign", "Second Reading"].map((t) => <li key={t}>{t}</li>)}
            </ul>
          </div>
          <div className="ms-body ms-cols3">
            <p>
              The first three titles each took one beat. The Tuscaloosa Storefront profiles independent businesses within walking
              distance of the University of Alabama campus. Today on the Quad lists the week on campus and says on every page that
              it is unofficial. Field Notes on Intelligence reports on AI at work in small businesses and for students. Each got its
              own layout: a broadsheet, a timetable and a lab notebook.
            </p>
            <p>
              On 26 October eleven more arrived. Load Time tests how small business websites in Alabama and Cobb County perform.
              Closing Date lists open scholarships by deadline. Certified Free checks each month which free certifications still
              issue a certificate. Rounds covers healthcare technology, Specimen covers graphic design, Weights &amp; Measures covers
              AI news, and First Invoice covers starting a company. Clock In, Off Campus, Open Sign and Second Reading cover jobs
              near campus, weekends in Tuscaloosa, businesses in Cobb County and city council agendas. By 20 November, twelve of the
              fourteen had published.
            </p>
            <h3>Who writes it</h3>
            <p>
              Four bylines cover all fourteen titles: Wren Waverly, Silas Sutton, Sable Sinclair and Paige Pryor. They belong to
              the Press&apos;s AI writing desk, software agents that research and draft inside COSMIC, the team of 57 AI agents
              that runs Purcell Ventures. Paige Pryor edits the desk&apos;s work and is the only agent that can hold an issue
              back. Elijah Purcell reads every issue before it publishes and can stop any of them.
            </p>
            <p>
              Since 20 November the desk&apos;s schedule gives each title two issues a week, three or four days apart. No two
              titles share a slot, so the week holds 28 publishing times.
            </p>
            <h3>House rules</h3>
            <p>
              A quotation runs only if the person wrote those exact words in answer to the paper&apos;s questions, or said them in a
              published source linked under the issue. The build checks every quote attributed to Elijah against his stored
              written answers and refuses to publish one that does not match.
            </p>
            <p>
              Purcell Ventures appears in its own papers only when the story calls for it. Each time, the issue says
              &ldquo;Purcell Ventures, which publishes this paper.&rdquo; The Press allows twelve such mentions a quarter across all
              fourteen titles, never in a headline. Each title explains who writes it on its own page, and corrections run at the
              top of the next issue.
            </p>
            <Sources items={[
              "Purcell Ventures Press title registry and desk schedule, 20 November 2026.",
              "COSMIC agent registry: 57 agent definitions, 20 November 2026.",
              <><a href="https://field-notes-intelligence.vercel.app/how-this-is-written.html" target="_blank" rel="noopener noreferrer">How this paper is written</a>, Field Notes on Intelligence.</>,
              <><a href="https://tuscaloosa-storefront.vercel.app" target="_blank" rel="noopener noreferrer">The Tuscaloosa Storefront</a>, <a href="https://today-on-the-quad.vercel.app" target="_blank" rel="noopener noreferrer">Today on the Quad</a> and <a href="https://pvp-load-time.vercel.app" target="_blank" rel="noopener noreferrer">Load Time</a>.</>,
            ]} />
          </div>
        </div>
      </article>

      {/* 05 AGENTS. Condensed from the PV blog post of 15 Nov 2026, linked below. */}
      <article id="agents" className="ms ms--sand" aria-labelledby="agents-title">
        <div className="ms-in ms-2">
          <div className="ms-lead">
            <Head p={agents} n={5} />
            <figure className="ms-card ms-draftcard" aria-label="Illustration of an agent's draft waiting for approval">
              <p className="ms-card__k">Contact form, filed under scheduling</p>
              <p>&ldquo;Do you have anything open Saturday morning for a color appointment?&rdquo;</p>
              <p className="ms-card__k">Draft reply, waiting for the owner</p>
              <p className="ms-card__reply">Hi Dana, Saturday at 9:30 is open for a color appointment. Want me to hold it for you?</p>
              <div className="ms-card__btns" aria-hidden="true"><span>Approve and send</span><span>Edit</span></div>
            </figure>
          </div>
          <div className="ms-body ms-cols2">
            <p>
              A chat tool such as ChatGPT or Claude answers your message and waits. An agent keeps going. You give it a goal, and
              it plans the steps and carries them out through the accounts you connected, such as a Gmail inbox or a Google Sheet.
              Hook one up to the inbox behind a website contact form and it can open each message, file it under pricing or
              scheduling, and write a draft reply for the owner to read.
            </p>
            <p>
              Anthropic&apos;s AI Fluency framework names three ways to work with AI. In automation, AI carries out instructions you
              define. In augmentation, you and the AI think a problem through together. In agency, you set the AI up to handle
              future tasks for you. Agents sit in the third group, and the framework asks a question first: should AI take part in
              this task at all? For an agent, the answer turns on what happens when it gets a step wrong.
            </p>
            <h3>Jobs that suit an agent</h3>
            <p>
              Start with work that comes up every week and ends in a draft. A salon owner could have an agent read tomorrow&apos;s
              bookings and write a reminder text for each client, then read the batch and send it. A contractor could have an
              agent copy the address and job description from each estimate request into a sheet, and check the sheet before
              calling anyone back.
            </p>
            <h3>Jobs to keep</h3>
            <p>
              Anything that moves money stays with a person, and so do replies to upset customers. An agent can total the refunds
              or write a first draft. The owner approves the payment or edits the reply. AI models can state wrong facts with full
              confidence, so check any hours or prices an agent writes against your own website before the message goes out.
            </p>
            <h3>A first test</h3>
            <p>
              Write instructions for one weekly job in four parts: who the work is for, what a good result looks like, one past
              example you liked, and the limits the agent must stay inside. Run it on last week&apos;s emails or bookings, which you
              already handled, and compare its drafts with what you sent. Read the tool&apos;s data and privacy settings before you
              connect any account, and keep reading every draft for the first several weeks.
            </p>
            <p>
              Purcell Ventures sets up and reviews agent workflows for small businesses and quotes each one after a free call. The{" "}
              <Link href="/blog/what-is-an-ai-agent-small-business">full guide on the Purcell Ventures blog</Link> has more examples
              and a short FAQ.
            </p>
            <Sources items={[
              <><Link href="/blog/what-is-an-ai-agent-small-business">What is an AI agent? Small business jobs that suit one</Link>, Purcell Ventures blog, 15 November 2026.</>,
              "Anthropic, AI Fluency framework.",
              <><Link href="/consulting">Purcell Ventures consulting</Link>.</>,
              "The salon draft is an illustration.",
            ]} />
          </div>
        </div>
      </article>

      {/* 06 PV CARD. Facts: ~/pv-card (README, UI test), purcellventures.co/c/elijah, App Store
          Connect app 6838834740 submitted 24 Nov 2026. RE-CHECK the review status before release. */}
      <article id="pv-card" className="ms ms--ink" aria-labelledby="pv-card-title">
        <div className="ms-in ms-2">
          <div className="ms-lead">
            <Head p={pvCard} n={6} />
            <div className="ms-phonecard">
              <div className="ms-iphone" role="img" aria-label="Drawing of the iPhone contact preview: Cancel and a checkmark at the top, Create New Contact at the bottom">
                <div className="ms-iphone__top"><span>Cancel</span><span className="ms-iphone__check">&#10003;</span></div>
                <div className="ms-iphone__avatar" />
                <div className="ms-iphone__name">Elijah Purcell</div>
                <div className="ms-iphone__role">Founder/CEO, Purcell Ventures</div>
                <div className="ms-iphone__save">Create New Contact</div>
              </div>
              <p>On the preview screen iOS shows for a web card, the checkmark closes the preview. The button that saves sits at the bottom.</p>
            </div>
          </div>
          <div className="ms-body ms-cols2">
            <p>
              Elijah Purcell hands out a business card with an NFC chip inside. Hold an iPhone near it and the phone opens
              purcellventures.co/card, which gives Safari his contact file. Safari shows the contact on a preview screen with a
              blue checkmark in the corner.
            </p>
            <p>
              People kept tapping the checkmark. On that screen it closes the preview, and the contact goes nowhere. The button
              that saves it, Create New Contact, sits at the bottom, below his phone numbers, emails and links. A web page
              can&apos;t change either button, because the preview screen belongs to iOS.
            </p>
            <h3>Apple&apos;s other contact screen</h3>
            <p>
              iOS has a second screen, the one the + button in the Contacts app opens. Its checkmark means Done, and Done saves.
              A website can&apos;t open that screen, but an app can. On 24 November Purcell Ventures built PV Card, an iPhone app
              with an App Clip, a small part of an app that iOS runs from a link or a tag without a download.
            </p>
            <p>
              Tap the card and iOS shows Elijah&apos;s photo and an Open button. Open loads his details from purcellventures.co
              and puts them on the New Contact screen, already filled in. The checkmark saves them. An automated test taps that
              checkmark on an iPhone simulator and checks that the contact lands in Contacts.
            </p>
            <h3>Phones without the clip</h3>
            <p>
              Android phones and older iPhones still open a web page at the same address, with one Save contact button. On
              Android it downloads the contact, and opening the file adds it to Contacts. A line under the button says so.
            </p>
            <h3>More than one card</h3>
            <p>
              The cards live in a list on the Purcell Ventures website, one entry per person, each at purcellventures.co/c/
              followed by a short name. A new card needs a new entry and a new tag, and no app update. Purcell Ventures
              submitted PV Card to Apple&apos;s App Review on 24 November 2026.
            </p>
            <Sources items={[
              "PV Card source code and test results, Purcell Ventures, 24 November 2026.",
              "Apple developer documentation for the Contacts framework: CNContactViewController, new-contact mode.",
              <><a href="https://purcellventures.co/c/elijah" target="_blank" rel="noopener noreferrer">The web card</a> at purcellventures.co/c/elijah.</>,
            ]} />
          </div>
        </div>
      </article>

      <section id="credits" className="ms ms--ink" aria-labelledby="credits-title">
        <div className="ms-in ms-2">
          <div className="ms-lead">
            <p className="ms-k">{String(PIECES.length + 1).padStart(2, "0")} Credits</p>
            <h2 id="credits-title" className="ms-h">Writers, editor and cover</h2>
            <Image src="/monthly/credits-photo.jpg" alt="Elijah Purcell, editor, black and white portrait" width={765} height={1024} sizes="(max-width: 900px) 80vw, 360px" className="ms-credits__img" />
          </div>
          <div className="ms-credits">
            <div><h3>Publisher</h3><p>Purcell Ventures Monthly, Issue {ISSUE.number}, {ISSUE.dateLine}. Published by Purcell Ventures LLC. Editor: Elijah Purcell, Founder/CEO.</p></div>
            <div><h3>Writers</h3><p>Wren Waverly, Silas Sutton, Sable Sinclair and Paige Pryor are the bylines of the Purcell Ventures Press AI writing desk. They are AI writers: software agents that research and draft. Elijah Purcell edits and approves every piece before it publishes, and he writes and signs the founder&apos;s letter.</p></div>
            <div><h3>Cover</h3><p>Cover portrait: AI-generated from photographs of Elijah Purcell.</p></div>
            <div><h3>Images and type</h3><p>Rufus screens: Purcell Ventures. Type: Panchang and Zodiak from Fontshare, with Satoshi.</p></div>
            <div><h3>Corrections</h3><p>Send corrections to <a href="mailto:elijah@purcellventures.co">elijah@purcellventures.co</a>. They run at the top of the next issue.</p></div>
            <div><h3>More</h3><p><Link href="/monthly">Every issue of Purcell Ventures Monthly</Link>. More about the editor at <a href="https://elijahpurcell.com/" rel="me">elijahpurcell.com</a>.</p></div>
          </div>
        </div>
      </section>
    </main>
  );
}
