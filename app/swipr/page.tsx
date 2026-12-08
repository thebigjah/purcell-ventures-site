import type { Metadata } from "next";
import { headers } from "next/headers";
import SignupForm from "./SignupForm";

// One link for the Swipr beta on both phones, shared on Instagram. Testers leave an email and
// pick their phone; the signup lands in the Swipr stats Worker (D1 table beta_signups) and pings
// Elijah on Telegram. They are added to TestFlight or the Play closed test and emailed install
// steps from there. iPhone users also get the TestFlight link to join right away.

const TESTFLIGHT = "https://testflight.apple.com/join/6gqujVSZ";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Swipr Beta | Purcell Ventures",
  description: "Sign up for the Swipr beta on iPhone or Android.",
  alternates: { canonical: "https://purcellventures.co/swipr" },
};

export default async function SwiprBeta() {
  const ua = (await headers()).get("user-agent") ?? "";
  const initial = /iPhone|iPad|iPod/i.test(ua) ? "ios" : /Android/i.test(ua) ? "android" : null;

  return (
    <main className="mx-auto max-w-xl px-4 py-16 text-neutral-800 dark:text-neutral-200">
      <h1 className="text-3xl font-semibold tracking-tight">Swipr beta</h1>
      <p className="mt-3 leading-relaxed">
        Swipr is a feed of short playable games. Each card is one level: play it, then swipe up for the next. Leave your
        email and we&apos;ll send you install steps for your phone.
      </p>

      <SignupForm initial={initial} />

      {initial !== "android" && (
        <p className="mt-12 text-sm leading-relaxed text-neutral-500">
          On iPhone with TestFlight installed, you can also{" "}
          <a
            href={TESTFLIGHT}
            className="underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-neutral-500"
          >
            join right now
          </a>
          .
        </p>
      )}
    </main>
  );
}
