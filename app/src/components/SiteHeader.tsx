"use client";

import { useState } from "react";
import Link from "next/link";

const NAV_LINKS = [
  { href: "/locations", label: "Locations" },
  { href: "/journal", label: "Journal" },
  { href: "/collections", label: "Collections" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-[var(--z-sticky)] px-6 pt-6">
      <nav className="glass mx-auto flex max-w-[var(--container-content)] items-center justify-between rounded-[var(--radius-full)] px-6 py-3">
        <Link href="/" className="font-display text-[var(--text-lg)] tracking-tight" onClick={() => setOpen(false)}>
          Aotearoa
        </Link>

        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-[var(--text-sm)] text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)]"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden flex flex-col justify-center items-center gap-1.5 w-8 h-8"
        >
          <span className={`block h-[1.5px] w-5 bg-[var(--color-text-primary)] transition-transform duration-[var(--duration-base)] ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
          <span className={`block h-[1.5px] w-5 bg-[var(--color-text-primary)] transition-transform duration-[var(--duration-base)] ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
        </button>
      </nav>

      <div
        className={`md:hidden glass mx-auto mt-2 max-w-[var(--container-content)] overflow-hidden rounded-[var(--radius-lg)] transition-all duration-[var(--duration-base)] ease-[var(--ease-standard)] ${
          open ? "max-h-80 opacity-100 py-4" : "max-h-0 opacity-0 py-0"
        }`}
      >
        <ul className="flex flex-col items-center gap-4">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-[var(--text-base)] text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)]"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
