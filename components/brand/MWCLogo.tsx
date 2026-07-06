import { logo } from "@/lib/brand";

/**
 * Inline MWC logomark. Inherits `currentColor`, so color it with text-* classes.
 * Defaults to a nav-friendly height; override via className.
 */
export function MWCLogo({
  className = "h-5 w-auto",
  title = "MWC — Mathew Thomas",
  decorative = false,
}: {
  className?: string;
  title?: string;
  /** Set true when the logo is purely visual (e.g. watermark) */
  decorative?: boolean;
}) {
  return (
    <svg
      viewBox={logo.viewBox}
      className={className}
      fill="currentColor"
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : title}
      aria-hidden={decorative || undefined}
    >
      <path d={logo.paths.M} />
      <path d={logo.paths.W} />
      <path d={logo.paths.C} />
    </svg>
  );
}
