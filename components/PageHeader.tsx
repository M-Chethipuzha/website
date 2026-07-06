import { Reveal } from "@/components/Reveal";

/** Consistent top-of-page header for the standalone pages. */
export function PageHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="container-content pt-16 sm:pt-20">
      <Reveal>
        <p className="section-title">{eyebrow}</p>
        <h1 className="display-title mt-3 text-5xl sm:text-7xl lg:text-8xl">
          {title}
          <span className="text-accent-600 dark:text-accent-400">.</span>
        </h1>
        {subtitle && (
          <p className="mt-4 max-w-3xl text-xl text-stone-600 dark:text-stone-400">
            {subtitle}
          </p>
        )}
      </Reveal>
    </div>
  );
}
