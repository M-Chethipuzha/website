import type { Metadata } from "next";
import { Mail, MapPin, FileText } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Newsletter } from "@/components/Newsletter";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/config";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch — backend engineering, auth hardening, or a good systems conversation.",
};

export default function ContactPage() {
  return (
    <main id="main">
      <PageHeader
        eyebrow="Get in touch"
        title="Contact"
        subtitle="Whether it's a backend that needs to scale, an auth flow that needs hardening, or just a good systems conversation — my inbox is open."
      />

      <div className="container-content py-14 sm:py-16">
        <Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <a href={`mailto:${site.email}`} className="card group">
              <Mail className="text-accent-600 dark:text-accent-400" size={22} aria-hidden="true" />
              <h2 className="mt-4 font-semibold text-stone-900 group-hover:text-accent-600 dark:text-stone-100 dark:group-hover:text-accent-400">
                Email
              </h2>
              <p className="mt-1 break-all text-sm text-stone-600 dark:text-stone-400">
                {site.email}
              </p>
            </a>

            <a href={site.resumeUrl} target="_blank" rel="noopener noreferrer" className="card group">
              <FileText className="text-accent-600 dark:text-accent-400" size={22} aria-hidden="true" />
              <h2 className="mt-4 font-semibold text-stone-900 group-hover:text-accent-600 dark:text-stone-100 dark:group-hover:text-accent-400">
                Résumé
              </h2>
              <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
                Experience, projects, and education as a PDF.
              </p>
            </a>

            <div className="card">
              <MapPin className="text-accent-600 dark:text-accent-400" size={22} aria-hidden="true" />
              <h2 className="mt-4 font-semibold text-stone-900 dark:text-stone-100">Location</h2>
              <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">{site.location}</p>
              <p className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-accent-700 dark:text-accent-300">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent-500" />
                {site.availability}
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <nav aria-label="Social links" className="mt-10 flex flex-wrap gap-3">
            {site.socials.map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="chip transition-colors hover:border-accent-400 hover:text-accent-700 dark:hover:text-accent-300"
              >
                {social.label}
              </a>
            ))}
          </nav>
        </Reveal>
      </div>

      <Newsletter />
    </main>
  );
}
