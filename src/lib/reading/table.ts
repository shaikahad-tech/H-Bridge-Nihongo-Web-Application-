/**
 * The stored shape of a 情報検索 table (ReadingSegment.table, JSON) and its
 * schema. Validated when imported and again when read, so a hand-edited row
 * can never reach the reader as broken markup.
 */
import { z } from "zod";

export const StoredCell = z.object({
  /** Every reading (Study). */
  text: z.string().min(1),
  /** Above-level readings only (Exam). */
  textExam: z.string().min(1),
  plain: z.string().min(1),
  translation: z.string().nullable(),
});
export type StoredCell = z.infer<typeof StoredCell>;

export const StoredTable = z
  .object({
    caption: StoredCell.nullable(),
    columns: z.array(StoredCell).min(2),
    rows: z.array(z.array(StoredCell)).min(1),
    rowHeaders: z.boolean(),
  })
  .refine((t) => t.rows.every((r) => r.length === t.columns.length), { message: "every row needs one cell per column" });
export type StoredTable = z.infer<typeof StoredTable>;

export function parseStoredTable(json: unknown): StoredTable | null {
  const r = StoredTable.safeParse(json);
  return r.success ? r.data : null;
}

/** Unit key of a table cell, matching src/lib/reading/units.ts. */
export const cellKey = (seg: number, where: "c" | { header: number } | { row: number; col: number }) =>
  where === "c" ? `${seg}.c` : "header" in where ? `${seg}.h.${where.header}` : `${seg}.${where.row}.${where.col}`;
