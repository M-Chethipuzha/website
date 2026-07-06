import type { Metadata } from "next";
import { Download } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { MWCLogo } from "@/components/brand/MWCLogo";
import { MWCLoader } from "@/components/brand/MWCLoader";
import { Reveal } from "@/components/Reveal";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Brand",
  description: "The MWC identity — logomark, color, type, and motion.",
};

const COLORS = [
  { name: "MWC Ink", hex: brand.ink, className: "bg-accent-600", light: false },
  { name: "Deep Ink", hex: brand.inkDeep, className: "bg-accent-900", light: false },
  { name: "Ink 400", hex: "#A5A196", className: "bg-accent-400", light: false },
  { name: "Paper", hex: brand.paper, className: "bg-surface-light border border-stone-200", light: true },
  { name: "Night", hex: brand.night, className: "bg-surface-dark", light: false },
];

export default function BrandPage() {
  return (
    <main id="main">
      <PageHeader
        eyebrow="Identity"
        title="The MWC mark"
        subtitle="Born as a ballpoint sketch on grid paper: chisel-cut zigzag strokes for M and W, a squared C, and a forward italic lean. This page is the working brand reference."
      />

      <div className="container-content space-y-16 py-14 sm:py-16">
        {/* Logomark on its three grounds */}
        <Reveal>
          <section aria-labelledby="brand-logo">
            <h2 id="brand-logo" className="section-title">Logomark</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <div className="flex items-center justify-center rounded-2xl border border-stone-200 bg-surface-light p-10 dark:border-stone-800">
                <MWCLogo decorative className="h-8 w-auto text-accent-600" />
              </div>
              <div className="flex items-center justify-center rounded-2xl bg-accent-600 p-10">
                <MWCLogo decorative className="h-8 w-auto text-white" />
              </div>
              <div className="flex items-center justify-center rounded-2xl bg-surface-dark p-10">
                <MWCLogo decorative className="h-8 w-auto text-accent-400" />
              </div>
            </div>
            <p className="mt-4 max-w-2xl text-sm text-stone-600 dark:text-stone-400">
              The M and W are interlocked zigzags that share a diagonal stroke;
              the C is squared and open, cut on the same forward lean. The
              master file is <span className="font-mono text-xs">/brand/LOGO.svg</span> —
              recolored variants are generated from it. Always give the mark
              clear space of at least one stroke width on all sides.
            </p>
            <ul className="mt-4 flex flex-wrap gap-3">
              {brand.assets.map((asset) => (
                <li key={asset.file}>
                  <a href={asset.file} download className="chip gap-1.5 transition-colors hover:border-accent-400 hover:text-accent-700 dark:hover:text-accent-300">
                    <Download size={13} aria-hidden="true" />
                    {asset.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        {/* Color */}
        <Reveal>
          <section aria-labelledby="brand-color">
            <h2 id="brand-color" className="section-title">Color</h2>
            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {COLORS.map((c) => (
                <div key={c.name} className={`rounded-2xl p-4 ${c.className}`}>
                  <div className="h-16" />
                  <p className={`text-sm font-medium ${c.light ? "text-stone-900" : "text-white"}`}>
                    {c.name}
                  </p>
                  <p className={`font-mono text-xs ${c.light ? "text-stone-500" : "text-white/70"}`}>
                    {c.hex}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-4 max-w-2xl text-sm text-stone-600 dark:text-stone-400">
              MWC Ink is the only accent — everything else is paper, night, and
              a neutral stone scale. One ink, used sparingly, like a pen.
            </p>
          </section>
        </Reveal>

        {/* Type */}
        <Reveal>
          <section aria-labelledby="brand-type">
            <h2 id="brand-type" className="section-title">Typography</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="card">
                <p className="font-mono text-xs text-stone-500">Inter — headings &amp; body</p>
                <p className="mt-3 text-3xl font-bold tracking-tight text-stone-900 dark:text-stone-100">
                  Fast under load,
                  <br />
                  honest under failure.
                </p>
              </div>
              <div className="card">
                <p className="font-mono text-xs text-stone-500">JetBrains Mono — labels &amp; code</p>
                <p className="mt-3 font-mono text-lg text-stone-900 dark:text-stone-100">
                  mwc :: backend · auth · observability
                </p>
              </div>
            </div>
          </section>
        </Reveal>

        {/* Motion */}
        <Reveal>
          <section aria-labelledby="brand-motion">
            <h2 id="brand-motion" className="section-title">Motion</h2>
            <div className="mt-4 flex items-center justify-center rounded-2xl border border-stone-200 bg-surface-card-light py-16 dark:border-stone-800 dark:bg-surface-card-dark">
              <MWCLoader className="h-8 w-auto text-accent-600 dark:text-accent-400" label="MWC loading animation" />
            </div>
            <p className="mt-4 max-w-2xl text-sm text-stone-600 dark:text-stone-400">
              The mark draws itself the way it was first written — one pen
              stroke per letter. Used for the site intro and loading states;
              disabled automatically for reduced-motion preferences.
            </p>
          </section>
        </Reveal>
      </div>
    </main>
  );
}
