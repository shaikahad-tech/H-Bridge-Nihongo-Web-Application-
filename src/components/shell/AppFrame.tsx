"use client";

import { usePathname } from "next/navigation";
import { NavRail } from "./NavRail";
import { TopBar } from "./TopBar";
import { BottomNav } from "./BottomNav";
import { CommandPalette } from "./CommandPalette";
import { AssistantPanel } from "./AssistantPanel";

/**
 * The "Learning Studio" frame: a persistent navigation zone, a primary content
 * zone, and an on-demand assistant zone — deliberately not a single-column or
 * card-grid dashboard.
 */
export function AppFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/login" || pathname === "/consent" || pathname === "/privacy" || pathname === "/terms" || pathname === "/cookies") return <>{children}</>;
  return (
    <div className="relative min-h-dvh md:grid md:grid-cols-[var(--nav-width)_minmax(0,1fr)]">
      <NavRail />
      <div className="flex min-w-0 flex-col">
        <TopBar />
        <main className="studio-sheet relative z-[1] w-full flex-1 px-4 pb-28 pt-6 md:px-8 md:pb-12">
          {children}
          <footer className="mt-16 flex flex-wrap gap-x-5 gap-y-2 border-t border-border pt-5 text-xs text-muted-foreground" aria-label="Legal information">
            <a href="/terms" className="hover:text-foreground hover:underline">Terms</a>
            <a href="/privacy" className="hover:text-foreground hover:underline">Privacy</a>
            <a href="/cookies" className="hover:text-foreground hover:underline">Cookies</a>
          </footer>
        </main>
      </div>
      <AssistantPanel />
      <BottomNav />
      <CommandPalette />
    </div>
  );
}
