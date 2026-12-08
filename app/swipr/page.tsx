import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

// One link for the Swipr beta on both phones, shared on Instagram.
// iPhone and iPad go straight to TestFlight. TestFlight join codes are case-sensitive and the
// copy on Instagram broke, so the code lives here instead of in the post.
// Android testing is a Play closed test gated by a Google Group, so Android gets the two steps:
// join the group, then opt in on Play. Anything else (a desktop, an unknown browser) sees both.

const TESTFLIGHT = "https://testflight.apple.com/join/6gqujVSZ";
const GROUP = "https://groups.google.com/g/swipr-app-beta";
const PLAY_OPT_IN = "https://play.google.com/apps/testing/co.purcellventures.swipr";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Swipr Beta | Purcell Ventures",
  description: "Join the Swipr beta on iPhone or Android.",
  alternates: { canonical: "https://purcellventures.co/swipr" },
};

const btn =
  "mt-3 inline-block rounded-lg bg-neutral-900 px-5 py-3 font-medium text-white dark:bg-white dark:text-neutral-900";

export default async function SwiprBeta() {
  const ua = (await headers()).get("user-agent") ?? "";
  const ios = /iPhone|iPad|iPod/i.test(ua);
  const android = /Android/i.test(ua);
  if (ios) redirect(TESTFLIGHT);

  return (
    <main className="mx-auto max-w-xl px-4 py-16 text-neutral-800 dark:text-neutral-200">
      <h1 className="text-3xl font-semibold tracking-tight">Swipr beta</h1>
      <p className="mt-3 leading-relaxed">
        Swipr is a feed of short playable games. Each card is one level: play it, then swipe up for the next.
      </p>

      <section className="mt-10">
        <h2 className="text-xl font-semibold">Android</h2>
        <p className="mt-3 leading-relaxed">
          Use the Google account your phone&apos;s Play Store is signed in to for both steps.
        </p>
        <p className="mt-6 font-medium">1. Join the tester group</p>
        <a className={btn} href={GROUP}>
          Join the group
        </a>
        <p className="mt-6 font-medium">2. Become a tester, then install</p>
        <a className={btn} href={PLAY_OPT_IN}>
          Open Google Play testing
        </a>
        <p className="mt-3 text-sm text-neutral-500">
          If Play says the app is not found, wait a few minutes after joining the group and try again.
        </p>
      </section>

      {!android && (
        <section className="mt-12">
          <h2 className="text-xl font-semibold">iPhone</h2>
          <p className="mt-3 leading-relaxed">Install TestFlight from the App Store, then open this link on your iPhone.</p>
          <a className={btn} href={TESTFLIGHT}>
            Open in TestFlight
          </a>
        </section>
      )}
    </main>
  );
}
