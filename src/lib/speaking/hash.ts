import { createHash } from "node:crypto";
import type { SpeakingItem, SpeakingLedger } from "./contract";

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

/** Fingerprint of everything an editor approves for an item. */
export function itemHash(item: SpeakingItem): string {
  return createHash("sha256").update(stable(item)).digest("hex").slice(0, 16);
}

/** Signed off = a named editor approved exactly this content. */
export function isSignedOff(item: SpeakingItem, ledger: SpeakingLedger): boolean {
  const s = ledger.items[item.slug];
  return !!s && !!s.reviewedBy.trim() && !!s.reviewedAt && s.contentHash === itemHash(item);
}
