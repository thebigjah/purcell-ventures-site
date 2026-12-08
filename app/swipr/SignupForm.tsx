"use client";

import { useState } from "react";

const ENDPOINT = "https://swipr-stats.potluck-design-lab.workers.dev/beta";

const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-500";

export default function SignupForm({ initial }: { initial: "ios" | "android" | null }) {
  const [platform, setPlatform] = useState<"ios" | "android" | null>(initial);
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!platform) return;
    setState("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, platform }),
      });
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <p className="mt-8 text-lg leading-relaxed">
        You&apos;re on the list. We&apos;ll email <strong>{email}</strong> with install steps as soon as your spot is ready.
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="mt-8">
      <fieldset>
        <legend className="font-medium">Your phone</legend>
        <div className="mt-3 flex gap-3">
          {(["ios", "android"] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPlatform(p)}
              aria-pressed={platform === p}
              className={`rounded-lg border px-5 py-3 font-medium ${focus} ${
                platform === p
                  ? "border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-neutral-900"
                  : "border-neutral-300 dark:border-neutral-700"
              }`}
            >
              {p === "ios" ? "iPhone" : "Android"}
            </button>
          ))}
        </div>
      </fieldset>

      <label htmlFor="email" className="mt-8 block font-medium">
        {platform === "android" ? "The Gmail your Play Store uses" : "Your email"}
      </label>
      <input
        id="email"
        type="email"
        required
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className={`mt-3 w-full rounded-lg border border-neutral-300 bg-transparent px-4 py-3 text-base dark:border-neutral-700 ${focus}`}
      />
      {platform === "ios" && (
        <p className="mt-2 text-sm text-neutral-500">Use the email of your Apple Account so the TestFlight invite reaches the right phone.</p>
      )}

      <button
        type="submit"
        disabled={!platform || state === "sending"}
        className={`mt-6 rounded-lg bg-neutral-900 px-6 py-3 font-medium text-white disabled:opacity-40 dark:bg-white dark:text-neutral-900 ${focus}`}
      >
        {state === "sending" ? "Sending" : "Get the beta"}
      </button>
      {state === "error" && <p className="mt-3 text-sm text-red-600">That didn&apos;t go through. Check the email and try again.</p>}
    </form>
  );
}
