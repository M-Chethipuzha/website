import { Gauge, LayoutPanelTop, Server, ShieldCheck } from "lucide-react";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { services } from "@/lib/config";

const ICONS = {
  server: Server,
  layout: LayoutPanelTop,
  gauge: Gauge,
  shield: ShieldCheck,
} as const;

export function Services() {
  return (
    <Section
      id="services"
      eyebrow="06 · Services"
      title="What I can help with"
      subtitle="Ways I add value to a team or a project — whether that's a contract, a collaboration, or a full-time role."
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {services.map((service, i) => {
          const Icon = ICONS[service.icon as keyof typeof ICONS] ?? Server;
          return (
            <Reveal key={service.title} delay={i * 80}>
              <div className="card h-full">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-100 text-accent-700 dark:bg-accent-900/40 dark:text-accent-400">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-semibold text-stone-900 dark:text-stone-100">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                  {service.description}
                </p>
              </div>
            </Reveal>
          );
        })}
      </div>

      <Reveal delay={200}>
        <p className="mt-10 text-center text-stone-600 dark:text-stone-400">
          Currently taking on select projects and conversations —{" "}
          <a
            href="/contact"
            className="font-medium text-accent-600 underline underline-offset-2 hover:text-accent-500 dark:text-accent-400"
          >
            say hello
          </a>{" "}
          and let&apos;s see if we&apos;re a fit.
        </p>
      </Reveal>
    </Section>
  );
}
