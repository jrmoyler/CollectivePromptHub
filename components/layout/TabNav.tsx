"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";

const NAV_ITEMS = [
  {
    href: "/prompts",
    label: "Prompts",
    icon: "⚡",
    description: "Browse all prompts",
  },
  {
    href: "/categories",
    label: "Categories",
    icon: "🗂️",
    description: "Browse by category",
  },
  {
    href: "/favorites",
    label: "Favorites",
    icon: "★",
    description: "Your saved prompts",
  },
] as const;

export function TabNav() {
  const pathname = usePathname();

  return (
    <nav
      className="flex gap-1 bg-surface-card border border-surface-border rounded-xl p-1"
      aria-label="Main navigation"
    >
      {NAV_ITEMS.map((item) => {
        const isActive =
          pathname === item.href || pathname.startsWith(item.href + "/");

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            aria-label={item.description}
            className={clsx(
              "relative flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 min-w-0 flex-1 justify-center",
              isActive
                ? "bg-brand-600 text-white shadow-sm shadow-brand-600/30"
                : "text-slate-400 hover:text-white hover:bg-surface-hover"
            )}
          >
            <span aria-hidden="true" className="text-base leading-none">
              {item.icon}
            </span>
            <span className="hidden sm:inline">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
