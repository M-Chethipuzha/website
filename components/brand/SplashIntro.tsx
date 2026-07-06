"use client";

import { useEffect, useState } from "react";
import { MWCLoader } from "@/components/brand/MWCLoader";

const SEEN_KEY = "mwc-intro-seen";
const DRAW_MS = 1500;
const FADE_MS = 450;

/**
 * One-time brand intro: the MWC mark draws itself over the page on the first
 * visit of a session, then fades out. Skipped for returning visits within the
 * session and for reduced-motion users. Rendered on the server too, so there
 * is no flash of content before the overlay mounts.
 */
export function SplashIntro() {
  const [phase, setPhase] = useState<"pending" | "play" | "fading" | "done">("pending");

  useEffect(() => {
    if (
      sessionStorage.getItem(SEEN_KEY) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setPhase("done");
      return;
    }
    sessionStorage.setItem(SEEN_KEY, "1");
    setPhase("play");
    const fade = setTimeout(() => setPhase("fading"), DRAW_MS);
    const done = setTimeout(() => setPhase("done"), DRAW_MS + FADE_MS);
    return () => {
      clearTimeout(fade);
      clearTimeout(done);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden="true"
      data-mwc-splash
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-surface-light transition-opacity dark:bg-surface-dark ${
        phase === "fading" ? "opacity-0" : "opacity-100"
      }`}
      style={{ transitionDuration: `${FADE_MS}ms` }}
    >
      {/* No-JS visitors should never be stuck behind the overlay */}
      <noscript>
        <style>{"[data-mwc-splash]{display:none}"}</style>
      </noscript>
      {phase !== "pending" && (
        <MWCLoader
          once
          label="MWC"
          className="h-10 w-auto text-accent-600 dark:text-accent-400 sm:h-14"
        />
      )}
    </div>
  );
}
