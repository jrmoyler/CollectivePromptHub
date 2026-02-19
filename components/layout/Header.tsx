import Link from "next/link";
import { TabNav } from "./TabNav";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-surface-border bg-surface/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 group"
            aria-label="Prompt Vault home"
          >
            <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-brand-600/30 group-hover:shadow-brand-500/40 group-hover:bg-brand-500 transition-all duration-200">
              PV
            </div>
            <span className="font-semibold text-white hidden sm:block">
              Prompt <span className="text-gradient">Vault</span>
            </span>
          </Link>

          {/* Tab Navigation */}
          <div className="flex-1 max-w-sm">
            <TabNav />
          </div>

          {/* Stats badge */}
          <div className="hidden md:flex items-center gap-1.5 text-xs text-slate-500 shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
            5,200 prompts
          </div>
        </div>
      </div>
    </header>
  );
}
