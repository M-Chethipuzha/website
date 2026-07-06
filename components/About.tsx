import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { site, highlights } from "@/lib/config";

export function About() {
  return (
    <Section id="about" eyebrow="01 · About" title="The short version">
      <div className="grid gap-12 lg:grid-cols-5">
        <div className="space-y-4 text-lg leading-relaxed text-stone-600 dark:text-stone-400 lg:col-span-3">
          {site.bio.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}
        </div>

        <dl className="grid grid-cols-2 gap-4 self-start lg:col-span-2">
          {highlights.map((h, i) => (
            <Reveal key={h.label} delay={i * 80}>
              <div className="card h-full">
                <dd className="font-mono text-3xl font-bold text-accent-600 dark:text-accent-400">
                  {h.value}
                </dd>
                <dt className="mt-1 text-sm text-stone-600 dark:text-stone-400">
                  {h.label}
                </dt>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </Section>
  );
}
