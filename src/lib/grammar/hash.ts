import { createHash } from "node:crypto";
import type { PackPoint } from "./contract";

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
 * Fingerprint of everything an editor approves for a point. A sign-off in the
 * review ledger is only valid while this hash still matches: editing any
 * explanation, example, distractor, feedback line or relation note sends the
 * point back to review automatically.
 */
export function contentHash(point: PackPoint): string {
  return createHash("sha256").update(stable(point)).digest("hex").slice(0, 16);
}
