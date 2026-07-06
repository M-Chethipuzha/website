"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { MWCLogo } from "@/components/brand/MWCLogo";
import { ThemeToggle } from "@/components/ThemeToggle";

/** Page links split around the centered MWC mark. */
const LEFT_LINKS = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
] as const;

const RIGHT_LINKS = [
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
] as const;

const ALL_LINKS = [...LEFT_LINKS, ...RIGHT_LINKS];

function NavLink({
  href,
  label,
  active,
  onClick,
  className = "",
}: {
  href: string;
  label: string;
  active: boolean;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={`rounded-lg px-3 py-2 font-mono text-xs uppercase tracking-[0.2em] transition-colors ${
        active
          ? "text-accent-600 dark:text-accent-400"
          : "text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100"
      } ${className}`}
    >
      {label}
    </Link>
  );
}

export function Nav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  // Close the mobile menu on navigation.
  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    // Same surface + grid as the page body — nav sits on the same plane, no divider.
    <header className="sticky top-0 z-50 bg-surface-light bg-grid dark:bg-surface-dark">
      {/* Link groups hug the dead-centered mark, evenly spaced on both sides */}
      <nav
        aria-label="Main"
        className="relative flex h-16 w-full items-center px-4 sm:px-8 lg:px-12"
      >
        {/* Left links (desktop) — right-aligned toward the centered logo */}
        <div className="hidden flex-1 items-center justify-end gap-1 pr-14 md:flex lg:gap-2 lg:pr-20">
          {LEFT_LINKS.map((link) => (
            <NavLink key={link.href} {...link} active={isActive(link.href)} />
          ))}
        </div>

        {/* Mobile: menu button on the left */}
        <div className="flex flex-1 items-center md:hidden">
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-stone-600 hover:bg-stone-100 dark:text-stone-400 dark:hover:bg-stone-800"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Centered logomark → home */}
        <Link
          href="/"
          aria-label="MWC — home"
          className="absolute left-1/2 -translate-x-1/2 text-accent-600 transition-opacity hover:opacity-75 dark:text-accent-400"
        >
          <MWCLogo decorative className="h-5 w-auto" />
        </Link>

        {/* Right links (desktop) — left-aligned toward the centered logo */}
        <div className="hidden flex-1 items-center justify-start gap-1 pl-14 md:flex lg:gap-2 lg:pl-20">
          {RIGHT_LINKS.map((link) => (
            <NavLink key={link.href} {...link} active={isActive(link.href)} />
          ))}
        </div>

        {/* Theme toggle stays at the screen edge */}
        <div className="flex flex-1 items-center justify-end md:absolute md:right-8 md:flex-none lg:right-12">
          <ThemeToggle />
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-stone-200 px-4 dark:border-stone-800 md:hidden"
        >
          <div className="flex flex-col py-3">
            {ALL_LINKS.map((link) => (
              <NavLink
                key={link.href}
                {...link}
                active={isActive(link.href)}
                onClick={() => setMenuOpen(false)}
                className="py-2.5"
              />
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
