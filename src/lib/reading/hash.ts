import { createHash } from "node:crypto";
import type { PackPassage, ReadingLedger } from "./contract";

/** JSON with object keys sorted, so key order never changes the hash. */
function stable(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(stable).join(",")}]`;
  if (value && typeof value === "object") {
    const entries = Object.entries(value as Record<string, unknown>)
      .filter(([, v]) => v !== undefined)
      .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
    return `{${entries.map(([k, v]) => `${JSON.stringify(k)}:${stable(v)}`).join(",")}}`;
  }
  return JSON.stringify(value);
}

/**
 * Fingerprint of everything an editor approves for a passage: text,
 * translations, tables, questions, options, feedback, proofs, glossary,
 * provenance. Mock-set membership is editorial structure, not content, so
 * moving a passage between mock sections keeps its sign-off.
 */
export function passageHash(p: PackPassage): string {
  const { mock: _mock, ...content } = p;
  return createHash("sha256").update(stable(content)).digest("hex").slice(0, 16);
}

/** Signed off = a named editor approved exactly this content. */
export function isSignedOff(p: PackPassage, ledger: ReadingLedger): boolean {
  const s = ledger.passages[p.slug];
  return !!s && !!s.reviewedBy.trim() && !!s.reviewedAt && s.contentHash === passageHash(p);
}
