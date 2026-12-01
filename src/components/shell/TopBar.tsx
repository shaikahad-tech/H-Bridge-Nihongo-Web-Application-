"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Sparkles } from "lucide-react";
import { sectionTitle } from "@/lib/nav";
import { useUI } from "@/lib/store/ui";

export function TopBar() {
  const pathname = usePathname();
  const { label, labelJa } = sectionTitle(pathname);
  const openPalette = useUI((s) => s.openPalette);
  const toggleAssistant = useUI((s) => s.toggleAssistant);

  return (
    <header className="sticky top-0 z-10 flex h-[var(--header-height)] items-center gap-3 border-b border-border bg-background studio-toolbar">
      <Link
        href="/dashboard"
        className="jp-display inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface-1 text-[length:var(--text-md)] leading-none md:hidden"
      >
        日
      </Link>
      <div className="min-w-0">
        <div
          lang="ja"
          className="jp text-[length:var(--text-2xs)] font-semibold leading-none text-muted-foreground"
        >
          {labelJa}
        </div>
        <h1 className="truncate font-display text-[length:var(--text-md)] font-semibold leading-tight">
          {label}
        </h1>
      </div>

      <button
        type="button"
        onClick={openPalette}
        aria-label="Search"
        aria-haspopup="dialog"
        className="ml-auto inline-flex h-11 shrink-0 items-center gap-2 rounded-xl border border-border bg-card py-1 pl-1.5 pr-3 text-sm shadow-xs transition-colors hover:border-border-strong md:w-[min(36vw,26rem)]"
      >
        <span className="inline-grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-accent text-accent-foreground">
          <Search size={17} aria-hidden="true" />
        </span>
        <span className="md:hidden">Search</span>
        <span className="hidden truncate md:block">Search kanji, words, grammar…</span>
        <kbd aria-hidden="true" className="ml-auto hidden shrink-0 rounded-md border border-border bg-surface-1 px-1.5 py-0.5 text-xs text-muted-foreground md:block">⌘ K</kbd>
      </button>
      <button
        onClick={() => toggleAssistant()}
        aria-label="Open tutor"
        className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-surface-1 text-foreground transition-colors duration-base ease-standard hover:bg-surface-2"
      >
        <Sparkles size={18} strokeWidth={2.5} />
      </button>
    </header>
  );
}
