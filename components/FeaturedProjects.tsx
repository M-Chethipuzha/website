import { ExternalLink, Github } from "lucide-react";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { featuredProjects } from "@/lib/config";

export function FeaturedProjects() {
  return (
    <Section
      id="projects"
      eyebrow="03 · Featured work"
      title="Projects I'm proud of"
      subtitle="Systems built end-to-end — with the performance numbers to show for it."
    >
      <div className="grid gap-6 lg:grid-cols-3">
        {featuredProjects.map((project, i) => (
          <Reveal key={project.title} delay={i * 100}>
            <article className="card group flex h-full flex-col transition-shadow hover:shadow-md">
              <div className="text-4xl" aria-hidden="true">
                {project.emoji}
              </div>
              <h3 className="mt-4 text-lg font-bold text-stone-900 dark:text-stone-100">
                {project.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                {project.description}
              </p>
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
                {project.tech.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-md bg-accent-50 px-2 py-0.5 font-mono text-xs text-accent-800 dark:bg-accent-900/30 dark:text-accent-300"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex gap-4 border-t border-stone-100 pt-4 dark:border-stone-800">
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-600 hover:text-accent-600 dark:text-stone-400 dark:hover:text-accent-400"
                  >
                    <Github size={15} aria-hidden="true" />
                    Source
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-600 hover:text-accent-600 dark:text-stone-400 dark:hover:text-accent-400"
                  >
                    <ExternalLink size={15} aria-hidden="true" />
                    Live
                  </a>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
