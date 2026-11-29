"use client";

import { useState } from "react";
import { PenLine, Type } from "lucide-react";
import { KanjiWriter } from "@/components/kanji/KanjiWriter";
import { CompositionPad, type CompositionPrompt } from "./CompositionPad";
import { cn } from "@/lib/cn";

export interface PracticeChar {
  literal: string;
  strokeCount: number;
  label: string;
}

export function WritingStudio({
  kana,
  kanji,
  prompts,
  level,
}: {
  kana: PracticeChar[];
  kanji: PracticeChar[];
  prompts: CompositionPrompt[];
  level: string;
}) {
  const [tab, setTab] = useState<"strokes" | "compose">("strokes");
  const [set, setSet] = useState<"kana" | "kanji">("kana");
  const chars = set === "kana" ? kana : kanji;
  const [active, setActive] = useState<PracticeChar | undefined>(kana[0] ?? kanji[0]);

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2">
        <Tab on={tab === "strokes"} onClick={() => setTab("strokes")} icon={<PenLine size={14} />}>
          Stroke practice
        </Tab>
        <Tab on={tab === "compose"} onClick={() => setTab("compose")} icon={<Type size={14} />}>
          Guided composition
        </Tab>
      </div>

      {tab === "strokes" ? (
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-3 flex gap-2">
              <Pill
                on={set === "kana"}
                onClick={() => {
                  setSet("kana");
                  setActive(kana[0]);
                }}
              >
                Kana
              </Pill>
              <Pill
                on={set === "kanji"}
                onClick={() => {
                  setSet("kanji");
                  setActive(kanji[0]);
                }}
              >
                N5 kanji
              </Pill>
            </div>
            <div className="surface max-h-[420px] overflow-y-auto p-3">
              <div className="grid grid-cols-6 gap-1.5 sm:grid-cols-8">
                {chars.map((c) => (
                  <button
                    key={c.literal}
                    onClick={() => setActive(c)}
                    className={cn(
                      "flex flex-col items-center rounded-lg border py-2 transition-colors",
                      active?.literal === c.literal
                        ? "border-accent bg-accent-soft"
                        : "border-border hover:bg-muted",
                    )}
                  >
                    <span className="jp-serif text-[length:var(--text-xl)] leading-none">
                      {c.literal}
                    </span>
                    <span className="mt-1 truncate text-[length:var(--text-2xs)] text-muted-foreground">
                      {c.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            {active ? (
              <div className="surface p-5">
                <div className="mb-3 flex items-baseline gap-3">
                  <span className="jp-serif text-[length:var(--text-2xl)] leading-none">
                    {active.literal}
                  </span>
                  <span className="text-[length:var(--text-sm)] text-muted-foreground">
                    {active.label}
                  </span>
                </div>
                <KanjiWriter literal={active.literal} strokeCount={active.strokeCount} />
              </div>
            ) : (
              <p className="text-[length:var(--text-sm)] text-muted-foreground">
                Pick a character to practise.
              </p>
            )}
          </div>
        </div>
      ) : (
        <CompositionPad prompts={prompts} level={level} />
      )}
    </div>
  );
}

function Tab({
  on,
  onClick,
  icon,
  children,
}: {
  on: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-[length:var(--text-sm)] font-semibold transition-colors",
        on
          ? "border-transparent bg-accent text-[color:var(--color-accent-foreground)]"
          : "border-border hover:bg-muted",
      )}
    >
      {icon}
      {children}
    </button>
  );
}

function Pill({
  on,
  onClick,
  children,
}: {
  on: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "rounded-full border px-3 py-1 text-[length:var(--text-xs)] font-semibold transition-colors",
        on ? "border-transparent bg-ink text-paper" : "border-border hover:bg-muted",
      )}
    >
      {children}
    </button>
  );
}
