import { cn } from "@/lib/cn";
import type { StoredCell, StoredTable } from "@/lib/reading/table";
import type { TokenMark } from "@/lib/reading/types";
import { ReadingText } from "./ReadingText";

/**
 * 情報検索 material as a real table: <caption>, column headers with
 * scope="col", row headers with scope="row" — so a screen reader announces
 * "土曜日 10:00〜12:00, 曜日・時間, はじめての料理教室" while moving through
 * cells. Proof cells are marked after checking (tint + outline + text).
 */
export function InfoTable({
  table,
  segmentIndex,
  exam,
  furigana,
  translations,
  proofCells = [],
  tokens = [],
}: {
  table: StoredTable;
  segmentIndex: number;
  exam: boolean;
  furigana: boolean;
  translations: boolean;
  /** "row.col" keys to highlight. */
  proofCells?: string[];
  tokens?: TokenMark[];
}) {
  const cellTokens = (cell: string) =>
    tokens.filter((t) => t.cell === cell).map((t) => ({ start: t.start, end: t.end, index: t.lookup }));
  const content = (c: StoredCell, cell: string, proof = false) => (
    <>
      {proof ? <span className="sr-only">Evidence: </span> : null}
      <ReadingText text={c.text} textExam={c.textExam} exam={exam} furigana={furigana} tokens={cellTokens(cell)} />
      {translations && c.translation ? (
        <span className="mt-0.5 block text-[length:var(--text-2xs)] leading-snug text-muted-foreground">{c.translation}</span>
      ) : null}
    </>
  );
  return (
    // Focusable so a keyboard can scroll a wide table on a narrow screen.
    <div className="-mx-1 overflow-x-auto px-1" role="region" aria-label={table.caption?.plain ?? "Information table"} tabIndex={0}>
      <table className="reading-table w-full min-w-[32rem] border-collapse text-left" data-segment={segmentIndex}>
        {table.caption ? (
          <caption className="mb-2 text-left text-[length:var(--text-base)] font-semibold">{content(table.caption, "c")}</caption>
        ) : null}
        <thead>
          <tr>
            {table.columns.map((c, col) => (
              <th key={col} scope="col" className="border border-border bg-surface-1 px-3 py-2 align-bottom text-[length:var(--text-sm)] font-semibold">
                {content(c, `h.${col}`)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, r) => (
            <tr key={r}>
              {row.map((c, col) => {
                const proof = proofCells.includes(`${r}.${col}`);
                const cls = cn("border border-border px-3 py-2 align-top text-[length:var(--text-sm)]", proof && "reading-proof-cell");
                return table.rowHeaders && col === 0 ? (
                  <th key={col} scope="row" className={cn(cls, "font-semibold")}>
                    {content(c, `${r}.${col}`, proof)}
                  </th>
                ) : (
                  <td key={col} className={cls}>
                    {content(c, `${r}.${col}`, proof)}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
