"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { NAV, NAV_GROUPS } from "@/lib/nav";
import { cn } from "@/lib/cn";
import { useUI } from "@/lib/store/ui";
import { Search, Command } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { springDefault } from "@/lib/motion";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

/** One quiet tone for every nav item — the active state carries the emphasis. */
const TONES = ["bg-surface-2", "bg-surface-2", "bg-surface-2", "bg-surface-2"] as const;

export function NavRail() {
  const pathname = usePathname();
  const openPalette = useUI((s) => s.openPalette);

  return (
    <aside className="sticky top-0 z-20 hidden h-dvh flex-col border-r border-border bg-card md:flex">
      {/* The mark alone — it already carries the wordmark. Two files because it
          is dark ink on light and white on dark; the swap is CSS on
          [data-theme] (Tailwind's `dark:` tracks the OS, not this toggle). */}
      <Link
        href="/"
        aria-label="H-Bridge — home"
        className="flex h-[var(--header-height)] items-center px-5"
      >
        <Image
          src="/brand/h-bridge-logo.png"
          alt="H-Bridge"
          width={788}
          height={174}
          sizes="110px"
          className="brand-logo-on-light h-6 w-auto"
        />
        <Image
          src="/brand/h-bridge-logo-light.png"
          alt="H-Bridge"
          width={788}
          height={174}
          sizes="110px"
          className="brand-logo-on-dark h-6 w-auto"
        />
      </Link>

      <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-4">
        {NAV_GROUPS.map((group) => (
          <div key={group.id}>
            <div className="eyebrow px-3 pb-2">{group.label}</div>
            <ul className="space-y-1">
              {NAV.filter((n) => n.group === group.id).map((item, i) => {
                const active = isActive(pathname, item.href);
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "group relative flex items-center gap-3 rounded-full px-3 py-2.5 text-[length:var(--text-sm)] font-semibold transition-transform duration-base ease-standard",
                        active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {active ? (
                        <motion.span
                          layoutId="navrail-active"
                          transition={springDefault}
                          className="absolute inset-0 -z-[1] rounded-full border border-border bg-surface-1"
                        />
                      ) : null}
                      <span
                        className={cn(
                          "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-transform duration-base ease-standard group-hover:rotate-[-8deg]",
                          active ? "bg-card" : TONES[i % TONES.length],
                        )}
                      >
                        <Icon size={14} strokeWidth={2.5} />
                      </span>
                      <span className="truncate">{item.label}</span>
                      <span
                        lang="ja"
                        className="jp ml-auto text-[length:var(--text-2xs)] text-muted-foreground"
                      >
                        {item.labelJa}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="space-y-2 border-t border-border p-3">
        <button
          onClick={openPalette}
          className="flex w-full items-center gap-2 rounded-full border border-border bg-card px-3 py-2.5 text-[length:var(--text-sm)] font-semibold text-muted-foreground shadow-sm transition-all duration-base ease-standard hover:bg-surface-1 hover:text-foreground hover:shadow-md"
        >
          <Search size={15} strokeWidth={2.5} />
          <span>Search</span>
          <kbd className="ml-auto inline-flex items-center gap-0.5 rounded-full border border-border bg-muted px-1.5 text-[length:var(--text-2xs)] font-semibold">
            <Command size={9} strokeWidth={3} /> K
          </kbd>
        </button>
        <ThemeToggle className="w-full justify-start gap-2 px-3" />
      </div>
    </aside>
  );
}
