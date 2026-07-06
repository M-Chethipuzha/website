import { Reveal } from "@/components/Reveal";

/**
 * Shared section shell: consistent spacing, eyebrow label, heading, and an
 * aria-labelledby association for screen readers.
 */
export function Section({
  id,
  eyebrow,
  title,
  children,
  subtitle,
}: {
  id: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="py-20 sm:py-24">
      <div className="container-content">
        <Reveal>
          <p className="section-title">{eyebrow}</p>
          <h2
            id={`${id}-heading`}
            className="display-title mt-3 text-4xl sm:text-6xl"
          >
            {title}
            <span className="text-accent-600 dark:text-accent-400">.</span>
          </h2>
          {subtitle && (
            <p className="mt-4 max-w-3xl text-lg text-stone-600 dark:text-stone-400">
              {subtitle}
            </p>
          )}
        </Reveal>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
