"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { NAV } from "@/lib/nav";
import { cn } from "@/lib/cn";
import { springDefault } from "@/lib/motion";

const items = NAV.filter((n) => n.primary);

export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-30 flex items-stretch border-t border-border bg-card md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      aria-label="Primary"
    >
      {items.map((item) => {
        const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "relative flex min-h-[56px] flex-1 flex-col items-center justify-center gap-1 py-2 text-[length:var(--text-2xs)] font-semibold",
              active ? "text-foreground" : "text-muted-foreground",
            )}
          >
            <span className="relative inline-flex h-9 w-9 items-center justify-center">
              {active ? (
                <motion.span
                  layoutId="bottomnav-active"
                  transition={springDefault}
                  className="absolute inset-0 rounded-full border border-border bg-surface-1"
                />
              ) : null}
              <Icon size={18} strokeWidth={2.5} className="relative" />
            </span>
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
