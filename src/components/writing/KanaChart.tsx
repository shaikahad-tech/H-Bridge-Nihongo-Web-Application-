"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Volume2 } from "lucide-react";
import { cn } from "@/lib/cn";
import { useJapaneseSpeech } from "@/lib/useJapaneseSpeech";
import { KanaWriter } from "./KanaWriter";

type Cell = { k: string; r: string } | null;
type Section = { title: string; note?: string; rows: Cell[][] };
type Syllabary = "hiragana" | "katakana";

// ── Hiragana ────────────────────────────────────────────────────────────────
const HIRAGANA: Section[] = [
  {
    title: "Gojūon",
    note: "The 46 basic kana",
    rows: [
      [{ k: "あ", r: "a" }, { k: "い", r: "i" }, { k: "う", r: "u" }, { k: "え", r: "e" }, { k: "お", r: "o" }],
      [{ k: "か", r: "ka" }, { k: "き", r: "ki" }, { k: "く", r: "ku" }, { k: "け", r: "ke" }, { k: "こ", r: "ko" }],
      [{ k: "さ", r: "sa" }, { k: "し", r: "shi" }, { k: "す", r: "su" }, { k: "せ", r: "se" }, { k: "そ", r: "so" }],
      [{ k: "た", r: "ta" }, { k: "ち", r: "chi" }, { k: "つ", r: "tsu" }, { k: "て", r: "te" }, { k: "と", r: "to" }],
      [{ k: "な", r: "na" }, { k: "に", r: "ni" }, { k: "ぬ", r: "nu" }, { k: "ね", r: "ne" }, { k: "の", r: "no" }],
      [{ k: "は", r: "ha" }, { k: "ひ", r: "hi" }, { k: "ふ", r: "fu" }, { k: "へ", r: "he" }, { k: "ほ", r: "ho" }],
      [{ k: "ま", r: "ma" }, { k: "み", r: "mi" }, { k: "む", r: "mu" }, { k: "め", r: "me" }, { k: "も", r: "mo" }],
      [{ k: "や", r: "ya" }, null, { k: "ゆ", r: "yu" }, null, { k: "よ", r: "yo" }],
      [{ k: "ら", r: "ra" }, { k: "り", r: "ri" }, { k: "る", r: "ru" }, { k: "れ", r: "re" }, { k: "ろ", r: "ro" }],
      [{ k: "わ", r: "wa" }, null, null, null, { k: "を", r: "wo" }],
      [{ k: "ん", r: "n" }, null, null, null, null],
    ],
  },
  {
    title: "Dakuten & Handakuten",
    note: "Voiced sounds (゛) and the p-row (゜)",
    rows: [
      [{ k: "が", r: "ga" }, { k: "ぎ", r: "gi" }, { k: "ぐ", r: "gu" }, { k: "げ", r: "ge" }, { k: "ご", r: "go" }],
      [{ k: "ざ", r: "za" }, { k: "じ", r: "ji" }, { k: "ず", r: "zu" }, { k: "ぜ", r: "ze" }, { k: "ぞ", r: "zo" }],
      [{ k: "だ", r: "da" }, { k: "ぢ", r: "ji" }, { k: "づ", r: "zu" }, { k: "で", r: "de" }, { k: "ど", r: "do" }],
      [{ k: "ば", r: "ba" }, { k: "び", r: "bi" }, { k: "ぶ", r: "bu" }, { k: "べ", r: "be" }, { k: "ぼ", r: "bo" }],
      [{ k: "ぱ", r: "pa" }, { k: "ぴ", r: "pi" }, { k: "ぷ", r: "pu" }, { k: "ぺ", r: "pe" }, { k: "ぽ", r: "po" }],
    ],
  },
  {
    title: "Small kana",
    note: "Used in contracted sounds and the small tsu",
    rows: [
      [{ k: "ゃ", r: "ya" }, { k: "ゅ", r: "yu" }, { k: "ょ", r: "yo" }, { k: "っ", r: "tsu" }, null],
      [{ k: "ぁ", r: "a" }, { k: "ぃ", r: "i" }, { k: "ぅ", r: "u" }, { k: "ぇ", r: "e" }, { k: "ぉ", r: "o" }],
    ],
  },
];

// ── Katakana ────────────────────────────────────────────────────────────────
const KATAKANA: Section[] = [
  {
    title: "Gojūon",
    note: "The 46 basic kana",
    rows: [
      [{ k: "ア", r: "a" }, { k: "イ", r: "i" }, { k: "ウ", r: "u" }, { k: "エ", r: "e" }, { k: "オ", r: "o" }],
      [{ k: "カ", r: "ka" }, { k: "キ", r: "ki" }, { k: "ク", r: "ku" }, { k: "ケ", r: "ke" }, { k: "コ", r: "ko" }],
      [{ k: "サ", r: "sa" }, { k: "シ", r: "shi" }, { k: "ス", r: "su" }, { k: "セ", r: "se" }, { k: "ソ", r: "so" }],
      [{ k: "タ", r: "ta" }, { k: "チ", r: "chi" }, { k: "ツ", r: "tsu" }, { k: "テ", r: "te" }, { k: "ト", r: "to" }],
      [{ k: "ナ", r: "na" }, { k: "ニ", r: "ni" }, { k: "ヌ", r: "nu" }, { k: "ネ", r: "ne" }, { k: "ノ", r: "no" }],
      [{ k: "ハ", r: "ha" }, { k: "ヒ", r: "hi" }, { k: "フ", r: "fu" }, { k: "ヘ", r: "he" }, { k: "ホ", r: "ho" }],
      [{ k: "マ", r: "ma" }, { k: "ミ", r: "mi" }, { k: "ム", r: "mu" }, { k: "メ", r: "me" }, { k: "モ", r: "mo" }],
      [{ k: "ヤ", r: "ya" }, null, { k: "ユ", r: "yu" }, null, { k: "ヨ", r: "yo" }],
      [{ k: "ラ", r: "ra" }, { k: "リ", r: "ri" }, { k: "ル", r: "ru" }, { k: "レ", r: "re" }, { k: "ロ", r: "ro" }],
      [{ k: "ワ", r: "wa" }, null, null, null, { k: "ヲ", r: "wo" }],
      [{ k: "ン", r: "n" }, null, null, null, null],
    ],
  },
  {
    title: "Dakuten & Handakuten",
    note: "Voiced sounds (゛), the p-row (゜), and ヴ",
    rows: [
      [{ k: "ガ", r: "ga" }, { k: "ギ", r: "gi" }, { k: "グ", r: "gu" }, { k: "ゲ", r: "ge" }, { k: "ゴ", r: "go" }],
      [{ k: "ザ", r: "za" }, { k: "ジ", r: "ji" }, { k: "ズ", r: "zu" }, { k: "ゼ", r: "ze" }, { k: "ゾ", r: "zo" }],
      [{ k: "ダ", r: "da" }, { k: "ヂ", r: "ji" }, { k: "ヅ", r: "zu" }, { k: "デ", r: "de" }, { k: "ド", r: "do" }],
      [{ k: "バ", r: "ba" }, { k: "ビ", r: "bi" }, { k: "ブ", r: "bu" }, { k: "ベ", r: "be" }, { k: "ボ", r: "bo" }],
      [{ k: "パ", r: "pa" }, { k: "ピ", r: "pi" }, { k: "プ", r: "pu" }, { k: "ペ", r: "pe" }, { k: "ポ", r: "po" }],
      [{ k: "ヴ", r: "vu" }, null, null, null, null],
    ],
  },
  {
    title: "Small kana",
    note: "Used in contracted sounds and the small tsu",
    rows: [
      [{ k: "ャ", r: "ya" }, { k: "ュ", r: "yu" }, { k: "ョ", r: "yo" }, { k: "ッ", r: "tsu" }, null],
      [{ k: "ァ", r: "a" }, { k: "ィ", r: "i" }, { k: "ゥ", r: "u" }, { k: "ェ", r: "e" }, { k: "ォ", r: "o" }],
    ],
  },
];

export function KanaChart() {
  const [syllabary, setSyllabary] = useState<Syllabary>("hiragana");
  const [selected, setSelected] = useState<{ k: string; r: string }>({ k: "あ", r: "a" });
  const [sectionIndex, setSectionIndex] = useState(0);
  const padRef = useRef<HTMLDivElement>(null);
  const sections = syllabary === "hiragana" ? HIRAGANA : KATAKANA;
  const section = sections[sectionIndex]!;
  const kana = section.rows.flatMap(row => row.filter((cell): cell is NonNullable<Cell> => cell !== null));
  const position = kana.findIndex(cell => cell.k === selected.k);
  const { supported, speak } = useJapaneseSpeech();

  const switchSyllabary = (s: Syllabary) => {
    if (syllabary === s) return;
    setSyllabary(s);
    setSectionIndex(0);
    const first = (s === "hiragana" ? HIRAGANA : KATAKANA)[0]!.rows[0]![0]!;
    setSelected(first);
  };

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2">
        {(["hiragana", "katakana"] as const).map((s) => (
          <button
            key={s}
            onClick={() => switchSyllabary(s)}
            aria-pressed={syllabary === s}
            className={cn(
              "rounded-full border px-4 py-2 text-[length:var(--text-sm)] font-semibold transition-colors",
              syllabary === s
                ? "border-transparent bg-accent text-[color:var(--color-accent-foreground)]"
                : "border-border bg-card hover:bg-surface-1",
            )}
          >
            {s === "hiragana" ? "Hiragana ひらがな" : "Katakana カタカナ"}
          </button>
        ))}
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(300px,360px)] xl:gap-8">
        <div id="kana-chart" className="order-2 min-w-0 scroll-mt-20 lg:order-1">
          <div className="rounded-2xl border border-border bg-card p-3 sm:p-4">
            <div role="group" aria-label="Kana groups" className="mb-3 flex flex-wrap gap-1 rounded-xl bg-surface-1 p-1">
              {sections.map((group, index) => (
                <button key={group.title} type="button" aria-pressed={sectionIndex === index}
                  onClick={() => {
                    if (sectionIndex === index) return;
                    setSectionIndex(index);
                    setSelected(group.rows[0]![0]!);
                  }}
                  className={cn("min-h-10 rounded-lg px-3 text-xs font-medium", sectionIndex === index ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground")}
                >
                  {index === 1 ? "Voiced kana" : group.title}
                </button>
              ))}
            </div>
            <div className="mb-2 flex flex-wrap items-baseline gap-x-2">
              <h2 className="text-base font-semibold">{section.title}</h2>
              <p className="text-xs text-muted-foreground">{section.note}</p>
            </div>
            <div className="grid grid-cols-5 gap-1.5">
              {section.rows.flat().map((cell, i) =>
                cell ? (
                  <button key={cell.k} type="button" aria-pressed={selected.k === cell.k}
                    aria-label={`${cell.k}, ${cell.r}`}
                    onClick={() => {
                      setSelected(cell);
                      if (padRef.current && padRef.current.getBoundingClientRect().bottom < 120) {
                        padRef.current.scrollIntoView({ block: "start" });
                      }
                    }}
                    className={cn(
                      "flex h-12 min-w-0 items-center justify-center gap-1 rounded-lg border px-1.5 transition-colors motion-reduce:transition-none sm:h-14 sm:gap-2",
                      selected.k === cell.k ? "border-foreground bg-foreground text-background" : "border-border bg-card hover:bg-surface-1",
                    )}
                  >
                    <span lang="ja" className="jp text-lg leading-none sm:text-xl">{cell.k}</span>
                    <span className={cn("text-[11px]", selected.k !== cell.k && "text-muted-foreground")}>{cell.r}</span>
                  </button>
                ) : <span key={`gap-${i}`} aria-hidden="true" />,
              )}
            </div>
          </div>
        </div>

        <div ref={padRef} id="kana-pad" className="order-1 min-w-0 scroll-mt-20 lg:sticky lg:top-20 lg:order-2">
          <div className="rounded-2xl border border-border bg-card p-3 sm:p-4">
            <div className="mb-3 flex items-center gap-2">
              <span lang="ja" className="jp grid size-11 shrink-0 place-items-center rounded-xl bg-surface-1 text-2xl">{selected.k}</span>
              <div className="mr-auto min-w-0">
                <div className="text-base font-semibold">{selected.r}</div>
                <div className="text-xs text-muted-foreground">{syllabary === "hiragana" ? "Hiragana" : "Katakana"}</div>
              </div>
              {supported && <button type="button" onClick={() => speak(selected.k, { rate: 0.8 })}
                aria-label={`Play ${selected.r} pronunciation`} className="grid size-10 shrink-0 place-items-center rounded-full border border-border hover:bg-surface-1"><Volume2 size={16} aria-hidden="true" /></button>}
              <div className="inline-flex rounded-lg border border-border">
                <button type="button" aria-label="Previous kana" disabled={position <= 0}
                  onClick={() => setSelected(kana[position - 1]!)} className="grid size-9 place-items-center rounded-lg hover:bg-surface-1 disabled:opacity-30"><ChevronLeft size={16} aria-hidden="true" /></button>
                <button type="button" aria-label="Next kana" disabled={position >= kana.length - 1}
                  onClick={() => setSelected(kana[position + 1]!)} className="grid size-9 place-items-center rounded-lg hover:bg-surface-1 disabled:opacity-30"><ChevronRight size={16} aria-hidden="true" /></button>
              </div>
            </div>
            <KanaWriter literal={selected.k} />
            <a href="#kana-chart" className="mt-3 inline-flex min-h-10 items-center text-sm font-medium text-link lg:hidden">Choose a kana</a>
          </div>
        </div>
      </div>
    </div>
  );
}
