/**
 * Turn one annotated text unit plus its highlight ranges into flat pieces the
 * reader renders (pure; shared by server and client).
 *
 * A ruby word is never split: a range boundary that falls inside one moves
 * outward to the whole word, so markup stays well formed and a highlighted
 * reading is never cut in half.
 */
import { parseAnnotated } from "./annotate";

export interface RangeIn {
  start: number;
  end: number;
}
export interface ProofRange extends RangeIn {
  id: string;
}
export interface UnderlineRange extends RangeIn {
  id: string;
  label: string;
}
export interface TokenRange extends RangeIn {
  index: number;
}

export interface Piece {
  text: string;
  /** Kana reading (Study mode shows every reading). */
  reading?: string;
  /** Exam mode shows this reading (the word has a kanji above the level). */
  examReading: boolean;
  start: number;
  end: number;
  /** Tap-a-word: index into the unit's token list. */
  token?: number;
  /** Proof ranges covering this piece. */
  proofs: string[];
  /** Underlined part of a 指示語/下線部 question; `first` marks where its label goes. */
  underline?: { id: string; label: string; first: boolean };
}

export interface PieceInput {
  /** Full annotation: every kanji run has its reading. */
  text: string;
  /** Exam annotation: only above-level runs keep their reading. Same plain text. */
  textExam?: string | null;
  proofs?: ProofRange[];
  underlines?: UnderlineRange[];
  tokens?: TokenRange[];
}

export function buildPieces(input: PieceInput): Piece[] {
  const runs = parseAnnotated(input.text);
  const examStarts = new Set(
    parseAnnotated(input.textExam ?? input.text)
      .filter((r) => r.reading !== undefined)
      .map((r) => r.start),
  );
  const rubyRuns = runs.filter((r) => r.reading !== undefined);
  const snapStart = (s: number) => rubyRuns.find((r) => r.start < s && s < r.end)?.start ?? s;
  const snapEnd = (e: number) => rubyRuns.find((r) => r.start < e && e < r.end)?.end ?? e;
  const snap = <T extends RangeIn>(x: T): T => ({ ...x, start: snapStart(x.start), end: snapEnd(x.end) });

  const proofs = (input.proofs ?? []).map(snap);
  const underlines = (input.underlines ?? []).map(snap);
  const tokens = (input.tokens ?? []).map(snap);

  const cuts = new Set<number>();
  for (const r of [...proofs, ...underlines, ...tokens]) {
    cuts.add(r.start);
    cuts.add(r.end);
  }

  const pieces: Piece[] = [];
  for (const run of runs) {
    if (run.reading !== undefined) {
      pieces.push({ text: run.text, reading: run.reading, examReading: examStarts.has(run.start), start: run.start, end: run.end, proofs: [] });
      continue;
    }
    const inner = [...cuts].filter((c) => c > run.start && c < run.end).sort((a, b) => a - b);
    let from = run.start;
    for (const c of [...inner, run.end]) {
      pieces.push({ text: run.text.slice(from - run.start, c - run.start), examReading: false, start: from, end: c, proofs: [] });
      from = c;
    }
  }

  for (const piece of pieces) {
    const within = (r: RangeIn) => r.start <= piece.start && piece.end <= r.end;
    const tok = tokens.find(within);
    if (tok) piece.token = tok.index;
    piece.proofs = proofs.filter(within).map((r) => r.id);
    const ul = underlines.find(within);
    if (ul) piece.underline = { id: ul.id, label: ul.label, first: piece.start === ul.start };
  }
  return pieces;
}

/** Group consecutive pieces that share the same highlight, so each group renders as one element. */
export function groupPieces(pieces: Piece[]): Piece[][] {
  const key = (p: Piece) => `${p.proofs.join(",")}|${p.underline?.id ?? ""}`;
  const groups: Piece[][] = [];
  for (const p of pieces) {
    const last = groups[groups.length - 1];
    if (last && key(last[0]!) === key(p) && !(p.underline?.first && p.underline.id !== last[0]!.underline?.id)) last.push(p);
    else groups.push([p]);
  }
  return groups;
}
