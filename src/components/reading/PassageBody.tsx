"use client";

import { useState } from "react";
import { BookOpen, Languages } from "lucide-react";
import { cn } from "@/lib/cn";
import type { ProofMark, ReaderPassage, ReaderSegment } from "@/lib/reading/types";
import { InfoTable } from "./InfoTable";
import { ReadingText } from "./ReadingText";

type Size = "md" | "lg";

/**
 * The passage itself: headings, paragraphs, notice items, 情報検索 tables, and
 * the two labelled texts of 統合理解. In Study mode each paragraph can reveal
 * its translation and list its words (the keyboard route to tap-a-word);
 * in Exam mode the text stands alone, with only the （注） notes the test
 * would print.
 */
export function PassageBody({
  passage,
  exam,
  furigana,
  allTranslations,
  proofs = [],
  lookup = false,
  onLookup,
  currentSegment = null,
  size = "md",
}: {
  passage: ReaderPassage;
  exam: boolean;
  furigana: boolean;
  allTranslations: boolean;
  proofs?: ProofMark[];
  lookup?: boolean;
  onLookup?: (index: number, origin: HTMLElement) => void;
  currentSegment?: number | null;
  size?: Size;
}) {
  const [open, setOpen] = useState<Record<number, "translation" | "words" | null>>({});
  const toggle = (i: number, what: "translation" | "words") => setOpen((o) => ({ ...o, [i]: o[i] === what ? null : what }));

  const onClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!lookup || !onLookup) return;
    const el = (e.target as HTMLElement).closest<HTMLElement>("[data-lookup]");
    if (!el) return;
    onLookup(Number(el.dataset.lookup), el);
  };

  const textSize = size === "lg" ? "text-[length:var(--text-xl)]" : "text-[length:var(--text-lg)]";

  const renderSegment = (s: ReaderSegment) => {
    const segProofs = proofs.filter((p) => p.segmentIndex === s.index);
    if (s.kind === "table" && s.table)
      return (
        <InfoTable
          key={s.id}
          table={s.table}
          segmentIndex={s.index}
          exam={exam}
          furigana={furigana}
          translations={!exam && (allTranslations || open[s.index] === "translation")}
          proofCells={segProofs.filter((p) => p.row !== null && p.col !== null).map((p) => `${p.row}.${p.col}`)}
          tokens={lookup ? s.tokens : []}
        />
      );
    if (!s.text) return null;
    const ranges = segProofs.filter((p) => p.start !== null && p.end !== null).map((p, i) => ({ id: `p${i}`, start: p.start!, end: p.end! }));
    const common = {
      text: s.text,
      textExam: s.textExam,
      exam,
      furigana,
      proofs: ranges,
      underlines: s.underlines,
      tokens: lookup ? s.tokens.filter((t) => t.cell === null).map((t) => ({ start: t.start, end: t.end, index: t.lookup })) : [],
    };
    const isHeading = s.kind === "heading";
    const showTranslation = !exam && !!s.translation && (allTranslations || open[s.index] === "translation");
    const words = lookup ? [...new Set(s.tokens.map((t) => t.lookup))] : [];
    return (
      <div key={s.id} data-segment={s.index} className={cn("reading-segment", currentSegment === s.index && "reading-current")}>
        {isHeading ? (
          <ReadingText {...common} as="h3" className={cn("font-semibold leading-relaxed", size === "lg" ? "text-[length:var(--text-xl)]" : "text-[length:var(--text-lg)]")} />
        ) : (
          <ReadingText {...common} as={s.kind === "item" ? "div" : "p"} className={cn("leading-loose", textSize)} />
        )}
        {showTranslation ? <p className="mt-1 text-[length:var(--text-sm)] leading-relaxed text-muted-foreground">{s.translation}</p> : null}
        {!exam && !isHeading && (s.translation || words.length) ? (
          <div className="mt-1 flex flex-wrap gap-x-1">
            {s.translation && !allTranslations ? (
              <button
                type="button"
                aria-expanded={open[s.index] === "translation"}
                onClick={() => toggle(s.index, "translation")}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-[length:var(--text-xs)] font-semibold text-muted-foreground hover:bg-surface-1 hover:text-foreground"
              >
                <Languages size={14} aria-hidden="true" /> {open[s.index] === "translation" ? "Hide translation" : "Translation"}
              </button>
            ) : null}
            {words.length ? (
              <button
                type="button"
                aria-expanded={open[s.index] === "words"}
                onClick={() => toggle(s.index, "words")}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-[length:var(--text-xs)] font-semibold text-muted-foreground hover:bg-surface-1 hover:text-foreground"
              >
                <BookOpen size={14} aria-hidden="true" /> Words ({words.length})
              </button>
            ) : null}
          </div>
        ) : null}
        {open[s.index] === "words" && words.length ? (
          <ul aria-label="Words in this paragraph" className="mb-2 mt-1 flex flex-wrap gap-1.5">
            {words.map((w) => (
              <li key={w}>
                <button
                  type="button"
                  lang="ja"
                  onClick={(e) => onLookup?.(w, e.currentTarget)}
                  className="jp inline-flex min-h-11 items-center rounded-full border border-border bg-card px-3 text-[length:var(--text-sm)] hover:bg-surface-1"
                >
                  {passage.lookups[w]?.base}
                </button>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    );
  };

  /** Consecutive notice items become one list. */
  const renderGroup = (segments: ReaderSegment[]) => {
    const out: React.ReactNode[] = [];
    for (let i = 0; i < segments.length; i++) {
      const s = segments[i]!;
      if (s.kind !== "item") {
        out.push(renderSegment(s));
        continue;
      }
      const items: ReaderSegment[] = [];
      while (i < segments.length && segments[i]!.kind === "item") items.push(segments[i++]!);
      i--;
      out.push(
        <ul key={`list-${s.id}`} className="reading-items space-y-1.5 pl-5">
          {items.map((it) => (
            <li key={it.id} className="list-disc">
              {renderSegment(it)}
            </li>
          ))}
        </ul>,
      );
    }
    return out;
  };

  const notes = exam ? passage.glossary.filter((g) => g.noteJa) : [];
  const parts = passage.parts;

  return (
    <div onClick={onClick} className={cn("reading-body space-y-4", lookup && "reading-lookup")}>
      {parts ? (
        <div className="grid gap-4 lg:grid-cols-2">
          {(["A", "B"] as const).map((part) => (
            <section key={part} aria-labelledby={`part-${part}`} className="rounded-lg border border-border bg-card p-5">
              <h3 id={`part-${part}`} className="mb-3 flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-accent text-[length:var(--text-sm)] font-semibold text-accent-foreground"
                >
                  {part === "A" ? "Ａ" : "Ｂ"}
                </span>
                <span className="sr-only">{part === "A" ? "Text A" : "Text B"}</span>
                {parts[part] ? (
                  <ReadingText
                    text={parts[part]}
                    textExam={part === "A" ? parts.AExam : parts.BExam}
                    exam={exam}
                    furigana={furigana}
                    className="text-[length:var(--text-base)] font-semibold"
                  />
                ) : null}
              </h3>
              <div className="space-y-4">{renderGroup(passage.segments.filter((s) => s.part === part))}</div>
            </section>
          ))}
        </div>
      ) : (
        renderGroup(passage.segments)
      )}
      {notes.length ? (
        <aside aria-label="Notes" className="border-t border-border pt-3">
          <ul className="space-y-1">
            {notes.map((g) => (
              <li key={g.id} lang="ja" className="jp text-[length:var(--text-sm)]">
                （注）{g.word}：<ReadingText text={g.noteJa!} textExam={g.noteJaExam} exam={exam} furigana={furigana} />
              </li>
            ))}
          </ul>
        </aside>
      ) : null}
    </div>
  );
}
