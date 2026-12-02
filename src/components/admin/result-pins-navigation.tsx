"use client";

import Link from "next/link";

const links = [
  { href: "/admin/settings/result-pins", label: "PINs home", key: "home" },
  { href: "/admin/settings/result-pins/student", label: "Student PINs", key: "student" },
  { href: "/admin/settings/result-pins/scratch-cards", label: "Scratch cards", key: "scratch" },
  { href: "/admin/settings/result-pins/all", label: "All PINs", key: "all" },
] as const;

export type ResultPinsNavigationKey = (typeof links)[number]["key"];

export function ResultPinsNavigation({ active }: { active: ResultPinsNavigationKey }) {
  return (
    <nav aria-label="Result PIN pages" className="flex flex-wrap gap-2 border-b border-border pb-4">
      {links.map((link) => {
        const isActive = link.key === active;

        return (
          <Link
            key={link.key}
            href={link.href}
            aria-current={isActive ? "page" : undefined}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
              isActive
                ? "bg-brand text-white"
                : "border border-border bg-surface text-foreground hover:bg-brand-light"
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
