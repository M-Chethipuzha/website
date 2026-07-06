/**
 * ============================================================================
 * MWC BRAND — single source of truth for the personal brand identity.
 *
 * The logomark geometry comes from the master file public/brand/LOGO.svg
 * (interlocked zigzag M and W sharing a stroke, squared open C). Components
 * render it inline in `currentColor`; recolored static variants also live
 * in /public/brand.
 * ============================================================================
 */

export const brand = {
  /** The mark. Three letters, one stroke language. */
  name: "MWC",
  monogramOf: "Mathew (Thomas) Chethipuzha",
  tagline: "Systems that stay fast under load and honest under failure.",

  /** Core palette */
  ink: "#1C1B17", // warm ink black — the primary brand color
  inkDeep: "#0B0A09",
  paper: "#ECEAE5", // warm editorial paper
  night: "#0D0C0A", // warm near-black

  /** Downloadable static assets (public/) */
  assets: [
    { label: "Master (black)", file: "/brand/LOGO.svg" },
    { label: "Mark · Ink", file: "/brand/mwc-mark.svg" },
    { label: "Mark · White", file: "/brand/mwc-mark-white.svg" },
    { label: "App icon", file: "/brand/mwc-icon.svg" },
  ],
} as const;

/**
 * Logomark geometry, lifted verbatim from public/brand/LOGO.svg.
 * One path per letter; M and W interlock and share a diagonal stroke.
 */
export const logo = {
  viewBox: "0 0 1016.47 299.29",
  width: 1016.47,
  height: 299.29,
  paths: {
    M: "M0 299.29L94.87 0L180.71 0L225.88 198.21L269.93 0L359.15 0L376.66 67.76L329.22 169.41L313.41 101.65L269.93 299.29L180.71 299.29L137.22 101.65L94.87 299.29Z",
    W: "M359.15 299.29L447.25 299.29L492.99 101.65L535.34 299.29L624.56 299.29L711.53 0L624.56 0L580.52 198.21L533.08 0L447.25 0L402.63 198.21L382.87 101.65L334.87 198.21Z",
    C: "M756.7 0L1016.47 0L997.27 77.93L822.21 77.93L778.16 223.62L953.22 223.62L932.89 299.29L667.48 299.29Z",
  },
  /** Outline-trace stroke width for the loading animation (viewBox units) */
  traceStroke: 14,
} as const;

export type LogoLetter = keyof typeof logo.paths;
