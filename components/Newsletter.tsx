"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Mail, XCircle } from "lucide-react";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";

type Status = "idle" | "loading" | "success" | "error";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // Client-side validation before hitting the API
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Subscription failed.");
      setStatus("success");
      setMessage(data.message ?? "Thanks for subscribing!");
      setEmail("");
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <Section
      id="newsletter"
      eyebrow="08 · Newsletter"
      title="Get new posts by email"
      subtitle="Occasional deep dives on backend systems and performance. No spam, unsubscribe anytime."
    >
      <Reveal>
      <form
        onSubmit={handleSubmit}
        noValidate
        className="mx-auto flex max-w-xl flex-col gap-3 sm:flex-row"
      >
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <div className="relative flex-1">
          <Mail
            size={17}
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-stone-400"
          />
          <input
            id="newsletter-email"
            type="email"
            name="email"
            autoComplete="email"
            required
            placeholder="you@example.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status !== "idle") setStatus("idle");
            }}
            aria-invalid={status === "error"}
            aria-describedby="newsletter-status"
            className="w-full rounded-xl border border-stone-300 bg-surface-card-light py-3 pl-11 pr-4 text-stone-900 placeholder:text-stone-400 dark:border-stone-700 dark:bg-surface-card-dark dark:text-stone-100"
          />
        </div>
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent-600 px-6 py-3 font-medium text-white transition-colors hover:bg-accent-500 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "loading" && (
            <Loader2 size={16} aria-hidden="true" className="animate-spin" />
          )}
          {status === "loading" ? "Subscribing…" : "Subscribe"}
        </button>
      </form>
      </Reveal>

      {/* aria-live so screen readers announce the result */}
      <div
        id="newsletter-status"
        role="status"
        aria-live="polite"
        className="mx-auto mt-4 max-w-xl"
      >
        {status === "success" && (
          <p className="flex items-center gap-2 text-sm font-medium text-accent-700 dark:text-accent-400">
            <CheckCircle2 size={16} aria-hidden="true" />
            {message}
          </p>
        )}
        {status === "error" && (
          <p className="flex items-center gap-2 text-sm font-medium text-red-600 dark:text-red-400">
            <XCircle size={16} aria-hidden="true" />
            {message}
          </p>
        )}
      </div>
    </Section>
  );
}
