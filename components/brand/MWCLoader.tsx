import { logo, type LogoLetter } from "@/lib/brand";

const LETTERS: LogoLetter[] = ["M", "W", "C"];

/**
 * Animated MWC loader — traces each letter's outline like a pen stroke,
 * then fades and loops. Set `once` for a single draw-on (used by the splash
 * intro). Falls back to a static outline for reduced motion via the
 * .mwc-draw rules in globals.css.
 */
export function MWCLoader({
  className = "h-6 w-auto",
  label = "Loading",
  once = false,
}: {
  className?: string;
  label?: string;
  once?: boolean;
}) {
  return (
    <svg
      viewBox={logo.viewBox}
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={logo.traceStroke}
      role="status"
      aria-label={label}
    >
      {LETTERS.map((letter, i) => (
        <path
          key={letter}
          d={logo.paths[letter]}
          pathLength={1}
          className={once ? "mwc-draw-once" : "mwc-draw"}
          style={{ animationDelay: `${i * 0.22}s` }}
        />
      ))}
    </svg>
  );
}
