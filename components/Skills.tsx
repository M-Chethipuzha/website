import { Code2, Layers, Wrench, Database } from "lucide-react";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { skills } from "@/lib/config";

const GROUP_ICONS = [Code2, Layers, Wrench, Database];

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="02 · Skills"
      title="Tools I reach for"
      subtitle="A working toolkit shaped by internships, systems projects, and a lot of debugging."
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {skills.map((group, i) => {
          const Icon = GROUP_ICONS[i % GROUP_ICONS.length];
          return (
            <Reveal key={group.group} delay={i * 80}>
              <div className="card h-full">
                <h3 className="flex items-center gap-2.5 font-semibold text-stone-900 dark:text-stone-100">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-100 text-accent-700 dark:bg-accent-900/40 dark:text-accent-400">
                    <Icon size={16} aria-hidden="true" />
                  </span>
                  {group.group}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label={group.group}>
                  {group.items.map((item) => (
                    <li key={item} className="chip">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
