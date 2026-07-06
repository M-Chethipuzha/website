import Link from "next/link";
import { Mail } from "lucide-react";
import { MWCLogo } from "@/components/brand/MWCLogo";
import { site } from "@/lib/config";
import { brand } from "@/lib/brand";

const PAGE_LINKS = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
  { href: "/brand", label: "Brand" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-stone-50 dark:border-stone-800 dark:bg-stone-900/40">
      <div className="container-content py-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div>
            <Link
              href="/"
              aria-label="MWC — home"
              className="inline-block text-accent-600 transition-opacity hover:opacity-75 dark:text-accent-400"
            >
              <MWCLogo decorative className="h-5 w-auto" />
            </Link>
            <p className="mt-1.5 max-w-xs text-sm text-stone-600 dark:text-stone-400">
              {brand.tagline}
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-1.5 inline-flex items-center gap-2 text-sm font-medium text-accent-600 hover:text-accent-500 dark:text-accent-400"
            >
              <Mail size={15} aria-hidden="true" />
              {site.email}
            </a>
          </div>

          <div className="flex gap-12 sm:gap-16">
            <nav aria-label="Pages">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                Pages
              </h3>
              <ul className="mt-2 space-y-1">
                {PAGE_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-stone-600 hover:text-accent-600 dark:text-stone-400 dark:hover:text-accent-400"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Social links">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                Elsewhere
              </h3>
              <ul className="mt-2 space-y-1">
                {site.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-stone-600 hover:text-accent-600 dark:text-stone-400 dark:hover:text-accent-400"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-stone-200 pt-4 text-xs text-stone-500 dark:border-stone-800 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name} · MWC. All rights reserved.
          </p>
          <p className="font-mono text-xs">
            Designed &amp; built by {site.name} · {site.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
