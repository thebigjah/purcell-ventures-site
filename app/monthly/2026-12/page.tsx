import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import Cover from "../Cover";
import { ISSUE, COVERS, coverById } from "../covers";
import { FONT_CSS, COVER_CSS, ISSUE_CSS } from "../styles";

// PURCELL VENTURES MONTHLY, ISSUE 1 (November and December 2026).
//
// Rules for this issue, so later edits keep them:
// - Every fact has a source listed beside its piece. No invented numbers, clients or quotes.
// - IQ Installs is left out on purpose: memory says ask Elijah before writing specifics
//   about it, and /portfolio keeps family work off the site.
// - Features carry the PV Press AI desk bylines (Wren, Silas, Sable, Paige). The credits
//   say they are AI writers and that Elijah edits and approves.
// - LETTER_IS_DRAFT stays true until Elijah rewrites the founder's letter in his own words.
//   While it is true the page is noindex and the letter is labelled as a draft.
// - No service prices anywhere. Consulting is "quoted after a free call".

const LETTER_IS_DRAFT = true;

const PATH = `/monthly/${ISSUE.slug}`;
const TITLE = `Purcell Ventures Monthly, Issue ${ISSUE.number}`;
const DESCRIPTION =
  "Issue 1 of the Purcell Ventures magazine: Red Pencil, Rufus Rideshare, how Purcell Ventures Press runs fourteen papers, and what an AI agent can do for a small business.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  robots: LETTER_IS_DRAFT ? { index: false, follow: true } : undefined,
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH, type: "article", images: ["/opengraph-image"] },
};

type Piece = { id: string; kicker: string; title: string; by: string };

const PIECES: Piece[] = [
  { id: "letter", kicker: "From the founder", title: "Nineteen months of Purcell Ventures", by: "Elijah Purcell" },
  { id: "red-pencil", kicker: "Red Pencil", title: "An editor that finds the habits of AI writing", by: "Wren Waverly" },
  { id: "rufus", kicker: "Client work", title: "Rufus Rideshare, from one student’s request to the App Store", by: "Sable Sinclair" },
  { id: "press", kicker: "The Press", title: "How Purcell Ventures Press runs fourteen papers", by: "Paige Pryor" },
  { id: "agents", kicker: "AI agents", title: "What an AI agent does, and which jobs to give one first", by: "Silas Sutton" },
];

function Sources({ items }: { items: ReactNode[] }) {
  return (
    <aside className="mi-side" aria-label="Sources">
      <h3>Sources</h3>
      <ul>{items.map((s, i) => <li key={i}>{s}</li>)}</ul>
    </aside>
  );
}

function PieceHead({ p, stand }: { p: Piece; stand: string }) {
  return (
    <header className="mi-piece__head">
      <p className="mi-kicker">{p.kicker}</p>
      <h2 id={`${p.id}-title`}>{p.title}</h2>
      <p className="mi-stand">{stand}</p>
      <p className="mi-by">By {p.by}</p>
    </header>
  );
}

export default function IssuePage() {
  const cover = coverById(ISSUE.coverId) ?? COVERS[0];
  const [letter, redPencil, rufus, press, agents] = PIECES;

  return (
    <main className="mi">
      <style dangerouslySetInnerHTML={{ __html: FONT_CSS + COVER_CSS + ISSUE_CSS }} />

      <section className="ui-wrap mi-open" aria-label="Cover and contents">
        <div className="mi-open__cover">
          <Cover c={cover} priority />
        </div>
        <div>
          <h1 className="mi-nameplate">Purcell Ventures Monthly</h1>
          <p className="mi-issue">Issue {ISSUE.number}, {ISSUE.dateLine}. Published by Purcell Ventures LLC.</p>
          <ol className="mi-contents">
            {PIECES.map((p, i) => (
              <li key={p.id}>
                <a href={`#${p.id}`}>
                  <span className="mi-contents__n">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="mi-contents__kicker">{p.kicker}</span>
                    <span className="mi-contents__title">{p.title}</span>
                    <span className="mi-contents__by">By {p.by}</span>
                  </span>
                </a>
              </li>
            ))}
            <li>
              <a href="#credits">
                <span className="mi-contents__n">{String(PIECES.length + 1).padStart(2, "0")}</span>
                <span>
                  <span className="mi-contents__kicker">Credits</span>
                  <span className="mi-contents__title">Who made this issue</span>
                </span>
              </a>
            </li>
          </ol>
        </div>
      </section>

      {/* 01 LETTER. Signed by Elijah, so it stays a draft until he rewrites it himself. */}
      <article id="letter" className="ui-wrap mi-piece" aria-labelledby="letter-title">
        <PieceHead p={letter} stand="Why Purcell Ventures publishes a magazine about its own work, and what is in the first issue." />
        <div className="mi-body">
          <div className="mi-text">
            {LETTER_IS_DRAFT && (
              <p className="mi-draft">Draft. Elijah Purcell rewrites this letter in his own words before the issue publishes.</p>
            )}
            <p>
              I filed Purcell Ventures in Georgia in April 2025 under the name Zultar LLC and renamed it Purcell Ventures LLC in
              January 2026. The company builds AI systems and custom software for small businesses, advises owners on where AI fits
              in their work, and builds websites when a business needs one.
            </p>
            <p>
              I study psychology and data science at The University of Alabama through New College and the Honors College, and I run
              the company from Tuscaloosa.
            </p>
            <p>
              Each issue of this magazine reports on the company&apos;s own work. Issue 1 covers Red Pencil, an editor we are building
              that marks and rewrites the habits of AI-generated writing. It covers Rufus Rideshare, our first app on the App Store,
              and Purcell Ventures Press, the fourteen small papers we publish. It ends with a plain explanation of AI agents for
              business owners.
            </p>
            <p>
              The AI writing desk of Purcell Ventures Press drafted the four features. I edit and approve every piece before it
              publishes, and the credits at the end say who wrote what.
            </p>
            <p className="mi-sign">Elijah Purcell<span>Founder/CEO, Purcell Ventures LLC</span></p>
          </div>
          <Sources items={[
            "Georgia Secretary of State filing: formed 8 April 2025 as Zultar LLC, renamed 27 January 2026.",
            <>Positioning and services: <Link href="/what-is-purcell-ventures">What is Purcell Ventures</Link>.</>,
            <>Education: <Link href="/portfolio">Elijah Purcell&apos;s portfolio</Link>.</>,
          ]} />
        </div>
      </article>

      {/* 02 RED PENCIL. Facts: ~/red-pencil spec 2026-11-14 and docs/eval-findings.md. No prices. */}
      <article id="red-pencil" className="ui-wrap mi-piece" aria-labelledby="red-pencil-title">
        <PieceHead p={redPencil} stand="Purcell Ventures is building an editor that scans a draft for the patterns readers link to AI text, then rewrites the flagged lines and keeps what the writer meant." />
        <div className="mi-body">
          <div className="mi-text">
            <p>
              Red Pencil started on 13 November 2026 as a working page built around Elijah Purcell&apos;s own list of writing rules.
              The next day it had a code repository, a design specification and a name. Purcell Ventures plans to release it as a
              website first and to add a public API after that.
            </p>
            <h3>Two passes over a draft</h3>
            <p>
              The writing mode reads a draft twice. A fast rule-based scan catches the mechanical marks first:
              em dashes, semicolons, stock vocabulary, and sentences that reject one idea in order to assert another. A language model
              then rewrites the flagged sentences. The result shows every change as struck and inserted words, with a one-line reason
              for each finding.
            </p>
            <p>
              A second mode reads a screenshot of a web page. It lists the visible design habits that make a page look generated,
              scores the page on a nine-part design rubric, and writes a fix prompt for the tool the designer uses, such as Claude
              Code, Cursor or v0.
            </p>
            <h3>What the first tests found</h3>
            <p>
              On 14 November the company ran the engine on 120 samples: 60 pieces of human writing from before 30 November 2022 and
              60 texts written by current Claude models. In the best run, Red Pencil removed close to every mechanical tell and left
              no em dashes or semicolons in any output. It removed 30 percent of the judgment tells, such as punchlines, slogans and
              padded lists. Its rate of false flags on the human samples was 1.3 percent with Claude Opus 5.5 and 2.0 percent with
              Claude Sonnet 5.5.
            </p>
            <p>
              On 19 November the screenshot mode read 33 examples cut from Elijah&apos;s own guide to visual defects. Running on Claude
              Opus 5.5, it named the right category of problem in 93.9 percent of them. Each audit reported eight to eleven findings
              per image, so some of those matches could be chance. The next version of the test will check that the finding
              describes the actual defect.
            </p>
            <p>
              These figures come from a development run. Before launch, the company plans to rerun the tests on the production setup
              and publish the scores. The plan presents Red Pencil as an editor and rules out marketing it as a way to hide AI use
              from detectors.
            </p>
            <p>Red Pencil is not public yet.</p>
          </div>
          <Sources items={[
            "Red Pencil design specification, Purcell Ventures, 14 November 2026.",
            "Red Pencil test report, Purcell Ventures, 14 and 19 November 2026. Development backend, 120 writing samples and 33 screenshot cases.",
          ]} />
        </div>
      </article>

      {/* 03 RUFUS. Facts: /portfolio (published by Elijah) and the App Store listing. */}
      <article id="rufus" className="ui-wrap mi-piece" aria-labelledby="rufus-title">
        <PieceHead p={rufus} stand="John White, a student at Georgia College & State University, asked Elijah Purcell in September 2026 for a way to help students get rides from other students they can see and choose. Apple approved Rufus for the App Store on 8 October 2026." />
        <div className="mi-body">
          <div className="mi-text">
            <p>
              Purcell Ventures designed and built Rufus as an iPhone app, and it is the company&apos;s first App Store release. Four
              decisions shape how it works.
            </p>
            <p>Everyone signs in with a school email address, so riders only see other students.</p>
            <p>Before a rider says yes, the app shows the driver, the car and the last four digits of its plate.</p>
            <p>One tap shares a ride with a friend or parent, who can follow it without the app or an account.</p>
            <p>
              Rufus takes no money. A driver suggests a gas share, and the two students settle it between themselves.
            </p>
            <div className="mi-phones" aria-label="Three screens from the Rufus iPhone app">
              <Image src="/portfolio/rufus-01-home.jpg" alt="Rufus home screen showing a ride request with two offers" width={506} height={1100} sizes="(max-width: 860px) 30vw, 200px" />
              <Image src="/portfolio/rufus-02-map.jpg" alt="Rufus map screen" width={506} height={1100} sizes="(max-width: 860px) 30vw, 200px" />
              <Image src="/portfolio/rufus-03-search.jpg" alt="Rufus address search screen" width={506} height={1100} sizes="(max-width: 860px) 30vw, 200px" />
            </div>
            <blockquote className="mi-quote">
              <p>&ldquo;I built it so the people I care about get home safe.&rdquo;</p>
              <cite>Elijah Purcell, on <Link href="/portfolio">his portfolio</Link></cite>
            </blockquote>
            <p>
              Rufus is available on the <a href="https://apps.apple.com/us/app/rufus-rideshare/id6813645816" target="_blank" rel="noopener noreferrer">App Store</a>.
            </p>
            <p className="mi-fine">Rufus is an independent app and is not affiliated with or endorsed by Georgia College &amp; State University.</p>
          </div>
          <Sources items={[
            <><Link href="/portfolio">Elijah Purcell&apos;s portfolio</Link>, Rufus Rideshare section.</>,
            <><a href="https://apps.apple.com/us/app/rufus-rideshare/id6813645816" target="_blank" rel="noopener noreferrer">Rufus Rideshare on the App Store</a>.</>,
            "Screens: Purcell Ventures.",
          ]} />
        </div>
      </article>

      {/* 04 THE PRESS. Facts: ~/pv-press/titles.json, each title's how-this-is-written page. */}
      <article id="press" className="ui-wrap mi-piece" aria-labelledby="press-title">
        <PieceHead p={press} stand="Purcell Ventures Press began on 24 August 2026 with three titles. It now has fourteen, written by an AI writing desk and edited by Elijah Purcell." />
        <div className="mi-body">
          <div className="mi-text">
            <p>
              The first three titles each covered one beat. The Tuscaloosa Storefront profiles independent businesses within walking
              distance of the University of Alabama campus. Today on the Quad lists what is happening on campus each week, and says
              on every page that it is unofficial. Field Notes on Intelligence reports on AI systems at work in small businesses and
              for students. Each one got its own layout: a broadsheet, a timetable and a lab notebook.
            </p>
            <p>
              On 26 October the Press added eleven more. Load Time tests how small business websites in Alabama and Cobb County
              perform. Closing Date lists open scholarships by deadline. Certified Free checks each month which free certifications
              still issue a certificate. Rounds covers technology in healthcare, Specimen covers graphic design, Weights &amp; Measures
              covers AI news, and First Invoice covers starting a company. Clock In, Off Campus, Open Sign and Second Reading cover
              jobs near campus, weekends in Tuscaloosa, businesses in Cobb County and city council agendas. Twelve of the fourteen had
              published at least one issue by 20 November.
            </p>
            <h3>Who writes it</h3>
            <p>
              Four bylines cover the fourteen titles: Wren Waverly, Silas Sutton, Sable Sinclair and Paige Pryor. They belong to the
              Press&apos;s AI writing desk, a set of software agents that research and draft each issue inside COSMIC, the system
              that runs Purcell Ventures. Paige Pryor edits the desk&apos;s work and is the only agent that can hold an issue back. Elijah Purcell reads every issue
              before it publishes and can stop any of them.
            </p>
            <p>
              From 20 November the desk&apos;s schedule gives each title two issues a week, three or four days apart, at its own time. No two
              titles share a slot, so the schedule holds 28 different publishing times.
            </p>
            <h3>The rules the desk works under</h3>
            <p>
              A quotation appears only if the person wrote those exact words in answer to the paper&apos;s questions, or said them in
              a published source linked under the issue. The build checks every quote attributed to Elijah against his stored written
              answers and refuses to publish one that does not match.
            </p>
            <p>
              Purcell Ventures appears in its own papers only when the story calls for it, and each time the issue says &ldquo;Purcell
              Ventures, which publishes this paper.&rdquo; The Press allows twelve such mentions a quarter across all fourteen titles,
              and never in a headline. Each title has a page that explains who writes it, and corrections run at the top of the
              next issue.
            </p>
          </div>
          <Sources items={[
            "Purcell Ventures Press title registry, 20 November 2026.",
            <><a href="https://field-notes-intelligence.vercel.app/how-this-is-written.html" target="_blank" rel="noopener noreferrer">How this paper is written</a>, Field Notes on Intelligence.</>,
            <><a href="https://tuscaloosa-storefront.vercel.app" target="_blank" rel="noopener noreferrer">The Tuscaloosa Storefront</a>, <a href="https://today-on-the-quad.vercel.app" target="_blank" rel="noopener noreferrer">Today on the Quad</a> and <a href="https://pvp-load-time.vercel.app" target="_blank" rel="noopener noreferrer">Load Time</a>.</>,
          ]} />
        </div>
      </article>

      {/* 05 AGENTS. Condensed from the PV blog post of 15 Nov 2026, linked below. */}
      <article id="agents" className="ui-wrap mi-piece" aria-labelledby="agents-title">
        <PieceHead p={agents} stand="An AI agent takes a goal and works through the steps itself, using accounts you connect to it. The jobs that suit one come up every week and end in a draft a person reads." />
        <div className="mi-body">
          <div className="mi-text">
            <p>
              A chat tool such as ChatGPT or Claude answers your message and waits for the next one. An agent keeps going. You give
              it a goal, and it plans the steps and carries them out through the accounts you have connected, such as a Gmail inbox
              or a Google Sheet. Connected to the inbox behind a website contact form, an agent can open each message, sort it into a
              folder for pricing or scheduling, and write a draft reply for the owner to read.
            </p>
            <p>
              Anthropic&apos;s AI Fluency framework describes three ways to work with AI. In automation, AI carries out instructions
              you define. In augmentation, you and the AI think through a problem together. In agency, you set the AI up to handle
              future tasks on your behalf. Agents belong to the third group, and the framework asks you to decide first whether AI
              should take part in a task at all. For an agent, the answer depends on what happens when it gets a step wrong.
            </p>
            <h3>Jobs that suit an agent</h3>
            <p>
              The best first jobs come up every week and end in a draft. A salon owner could have an agent read tomorrow&apos;s
              bookings and write a reminder text for each client, then read the batch and send it. A contractor could have an agent
              copy the address and job description from each estimate request into a sheet, and check the sheet before calling
              anyone back.
            </p>
            <h3>Jobs to keep</h3>
            <p>
              Anything that moves money stays with a person, and so do replies to upset customers. An agent can total the refunds or
              write a first draft, and the owner approves the payment or edits the reply. AI models can state wrong facts with full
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
              Purcell Ventures sets up and reviews AI workflows like these for small businesses, and quotes each one after a free
              call. The <Link href="/blog/what-is-an-ai-agent-small-business">full guide on the Purcell Ventures blog</Link> has more
              examples and a short FAQ.
            </p>
          </div>
          <Sources items={[
            <><Link href="/blog/what-is-an-ai-agent-small-business">What is an AI agent? Small business jobs that suit one</Link>, Purcell Ventures blog, 15 November 2026.</>,
            "Anthropic, AI Fluency framework.",
            <><Link href="/consulting">Purcell Ventures consulting</Link>.</>,
          ]} />
        </div>
      </article>

      <section id="credits" className="ui-wrap mi-credits" aria-labelledby="credits-title">
        <h2 id="credits-title">Credits</h2>
        <div className="mi-credits__grid">
          <div>
            <h3>Publisher</h3>
            <p>Purcell Ventures Monthly, Issue {ISSUE.number}, {ISSUE.dateLine}. Published by Purcell Ventures LLC. Editor: Elijah Purcell, Founder/CEO.</p>
          </div>
          <div>
            <h3>Writers</h3>
            <p>
              Wren Waverly, Silas Sutton, Sable Sinclair and Paige Pryor are the bylines of the Purcell Ventures Press AI writing
              desk. They are AI writers: software agents that research and draft. Elijah Purcell edits and approves every piece before
              it publishes. Elijah Purcell writes and signs the founder&apos;s letter.
            </p>
          </div>
          <div>
            <h3>Cover</h3>
            <p>Cover portrait: AI-generated from photographs of Elijah Purcell.</p>
          </div>
          <div>
            <h3>Images and type</h3>
            <p>Rufus screens: Purcell Ventures. Type: Panchang and Zodiak from Fontshare, with Satoshi.</p>
          </div>
          <div>
            <h3>Corrections</h3>
            <p>
              Send corrections to <a href="mailto:elijah@purcellventures.co">elijah@purcellventures.co</a>. They run at the top of the
              next issue.
            </p>
          </div>
          <div>
            <h3>Back to the magazine</h3>
            <p><Link href="/monthly">All issues of Purcell Ventures Monthly</Link></p>
          </div>
        </div>
      </section>
    </main>
  );
}
