"use client";
import Link from "next/link";

import { NavRail } from "./NavRail";
import { TopBar } from "./TopBar";
import { BottomNav } from "./BottomNav";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useUI } from "@/lib/store/ui";

const CommandPalette = dynamic(() => import("./CommandPalette").then(m => m.CommandPalette));
const AssistantPanel = dynamic(() => import("./AssistantPanel").then(m => m.AssistantPanel));

/**
 * The "Learning Studio" frame: a persistent navigation zone, a primary content
 * zone, and an on-demand assistant zone — deliberately not a single-column or
 * card-grid dashboard.
 */
export default function StudyFrame({ children }: { children: React.ReactNode }) {
  const assistantOpen = useUI(s => s.assistantOpen);
  const paletteOpen = useUI(s => s.paletteOpen);
  const [assistantUsed, setAssistantUsed] = useState(false);
  useEffect(() => { if (assistantOpen) setAssistantUsed(true); }, [assistantOpen]);
  // Global ⌘K / Ctrl+K, and Esc to close.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        useUI.getState().togglePalette();
      } else if (e.key === "Escape") {
        useUI.getState().closePalette();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="relative min-h-dvh md:grid md:grid-cols-[var(--nav-width)_minmax(0,1fr)]">
      <NavRail />
      <div className="flex min-w-0 flex-col">
        <TopBar />
        <main className="studio-sheet relative z-[1] w-full flex-1 px-4 pb-28 pt-6 md:px-8 md:pb-12">
          {children}
          <footer className="mt-16 flex flex-wrap gap-x-5 gap-y-2 border-t border-border pt-5 text-xs text-muted-foreground" aria-label="Legal information">
            <Link href="/terms" className="hover:text-foreground hover:underline">Terms</Link>
            <Link href="/privacy" className="hover:text-foreground hover:underline">Privacy</Link>
            <Link href="/cookies" className="hover:text-foreground hover:underline">Cookies</Link>
          </footer>
        </main>
      </div>
      {(assistantOpen || assistantUsed) && <AssistantPanel />}
      <BottomNav />
      {paletteOpen && <CommandPalette />}
    </div>
  );
}
