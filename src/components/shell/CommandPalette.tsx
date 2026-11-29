"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { NAV, NAV_GROUPS } from "@/lib/nav";
import { useUI } from "@/lib/store/ui";
import { cn } from "@/lib/cn";
import { springDrawer } from "@/lib/motion";
import { CornerDownLeft, Search, Languages } from "lucide-react";

interface Command {
  id: string;
  label: string;
  hint?: string;
  icon: LucideIcon;
  run: () => void;
}

interface Group {
  id: string;
  label: string;
  items: Command[];
}

function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="inline-flex h-5 min-w-5 items-center justify-center rounded border border-border bg-surface-1 px-1.5 font-sans text-[length:var(--text-2xs)] font-medium text-muted-foreground">
      {children}
    </kbd>
  );
}

export function CommandPalette() {
  const router = useRouter();
  const open = useUI((s) => s.paletteOpen);
  const closePalette = useUI((s) => s.closePalette);
  const togglePalette = useUI((s) => s.togglePalette);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  // Global ⌘K / Ctrl+K, and Esc to close.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        togglePalette();
      } else if (e.key === "Escape") {
        closePalette();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [togglePalette, closePalette]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActive(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  // Commands, grouped the same way the sidebar is — Actions first, then the
  // app's own sections, so the palette and the rail read
  // as one information architecture.
  const groups = useMemo<Group[]>(() => {
    const go = (href: string) => () => {
      closePalette();
      router.push(href);
    };
    const actions: Group = {
      id: "actions",
      label: "Actions",
      items: [
        {
          id: "act:kanji",
          label: "Browse kanji by JLPT level",
          hint: "漢字",
          icon: Languages,
          run: go("/kanji"),
        },
      ],
    };
    const navGroups: Group[] = NAV_GROUPS.map((g) => ({
      id: g.id,
      label: g.label,
      items: NAV.filter((n) => n.group === g.id).map((n) => ({
        id: `nav:${n.href}`,
        label: n.label,
        hint: n.labelJa,
        icon: n.icon,
        run: go(n.href),
      })),
    }));
    return [actions, ...navGroups];
  }, [router, closePalette]);

  const filtered = useMemo<Group[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return groups;
    return groups
      .map((g) => ({
        ...g,
        items: g.items.filter(
          (c) =>
            c.label.toLowerCase().includes(q) ||
            c.hint?.toLowerCase().includes(q) ||
            c.id.includes(q),
        ),
      }))
      .filter((g) => g.items.length > 0);
  }, [query, groups]);

  // One flat ordering so arrow keys move across group boundaries.
  const flat = useMemo(() => filtered.flatMap((g) => g.items), [filtered]);

  useEffect(() => {
    if (active > flat.length - 1) setActive(0);
  }, [flat.length, active]);

  // Keep the highlighted row in view when arrowing through a long list.
  useEffect(() => {
    listRef.current
      ?.querySelector(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active]);

  let cursor = -1;

  return (
    <AnimatePresence>
      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-[12vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="absolute inset-0 bg-[color-mix(in_srgb,var(--color-ink)_42%,transparent)]"
            onClick={closePalette}
          />
          <motion.div
            // Materialize from the top (the trigger's direction), not a blank fade.
            initial={
              reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: -12, filter: "blur(8px)" }
            }
            animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
            exit={
              reduced ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: -8, filter: "blur(6px)" }
            }
            transition={springDrawer}
            style={{ transformOrigin: "top center" }}
            className="material-raised relative flex w-full max-w-xl flex-col overflow-hidden rounded-xl border"
          >
            {/* Search field — the panel itself carries the focus affordance, so
                the input's own focus halo is suppressed. */}
            <div className="palette-search m-2 flex items-center gap-3 rounded-xl border border-border bg-surface-1 px-2 focus-within:border-border-strong">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-accent text-accent-foreground"><Search size={17} aria-hidden="true" /></span>
              <input
                ref={inputRef}
                aria-label="Search kanji, grammar and sections"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActive(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setActive((a) => (a + 1) % Math.max(flat.length, 1));
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setActive((a) => (a - 1 + flat.length) % Math.max(flat.length, 1));
                  } else if (e.key === "Enter") {
                    e.preventDefault();
                    flat[active]?.run();
                  }
                }}
                placeholder="Search kanji, grammar, sections…"
                className="h-12 min-w-0 flex-1 bg-transparent text-[length:var(--text-base)] outline-none focus-visible:shadow-none placeholder:text-muted-foreground"
              />
            </div>

            {/* Results */}
            <div ref={listRef} className="max-h-[min(58vh,380px)] overflow-y-auto overscroll-contain p-1.5">
              {flat.length === 0 ? (
                <p className="px-3 py-8 text-center text-[length:var(--text-sm)] text-muted-foreground">
                  No matches for “{query.trim()}”.
                </p>
              ) : (
                filtered.map((group) => (
                  <div key={group.id} className="mb-1 last:mb-0">
                    <div className="eyebrow px-2.5 pb-1 pt-2">{group.label}</div>
                    <ul>
                      {group.items.map((c) => {
                        cursor += 1;
                        const i = cursor;
                        const isActive = i === active;
                        const Icon = c.icon;
                        return (
                          <li key={c.id}>
                            <button
                              data-index={i}
                              onMouseMove={() => setActive(i)}
                              onClick={c.run}
                              className={cn(
                                "flex min-h-11 w-full items-center gap-2.5 rounded-lg px-2.5 text-left",
                                isActive ? "bg-accent-soft" : "hover:bg-muted",
                              )}
                            >
                              <Icon
                                size={16}
                                className={cn(
                                  "shrink-0",
                                  isActive ? "text-accent" : "text-muted-foreground",
                                )}
                              />
                              <span
                                className={cn(
                                  "truncate text-[length:var(--text-sm)]",
                                  isActive ? "font-semibold text-accent" : "text-foreground",
                                )}
                              >
                                {c.label}
                              </span>
                              {c.hint ? (
                                <span className="jp shrink-0 text-[length:var(--text-2xs)] text-muted-foreground">
                                  {c.hint}
                                </span>
                              ) : null}
                              {isActive ? (
                                <CornerDownLeft size={13} className="ml-auto shrink-0 text-accent" />
                              ) : null}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))
              )}
            </div>

            {/* Keyboard legend */}
            <div className="flex items-center gap-4 border-t border-border bg-surface-1 px-3 py-2 text-[length:var(--text-2xs)] text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Kbd>↑</Kbd>
                <Kbd>↓</Kbd>
                navigate
              </span>
              <span className="flex items-center gap-1.5">
                <Kbd>↵</Kbd>
                open
              </span>
              <span className="ml-auto flex items-center gap-1.5">
                <Kbd>esc</Kbd>
                close
              </span>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
