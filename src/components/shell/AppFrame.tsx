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
  if (pathname === "/login") return <>{children}</>;
  return (
    <div className="relative min-h-dvh md:grid md:grid-cols-[var(--nav-width)_minmax(0,1fr)]">
      <NavRail />
      <div className="flex min-w-0 flex-col">
        <TopBar />
        <main className="studio-sheet relative z-[1] w-full flex-1 px-4 pb-28 pt-6 md:px-8 md:pb-12">
          {children}
        </main>
      </div>
      <AssistantPanel />
      <BottomNav />
      <CommandPalette />
    </div>
  );
}
