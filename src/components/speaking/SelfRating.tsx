"use client";

import { RUBRIC, type RubricKey } from "@/lib/speaking/standards";

export type Rating = Record<RubricKey, boolean>;
export const EMPTY_RATING: Rating = { understood: false, natural: false, register: false, speed: false };

/**
 * The four self-checks (docs/SPEAKING_CHECKLIST.md decision 8). Nothing is
 * graded by a machine: the learner compares their answer with the model.
 * When the learner only chose an option, the two spoken checks are off.
 */
export function SelfRating({ value, onChange, spoken = true }: { value: Rating; onChange: (r: Rating) => void; spoken?: boolean }) {
  return (
    <fieldset className="rounded-lg border border-border p-4">
      <legend className="px-1 text-[length:var(--text-sm)] font-semibold">How did it go? Tick what was true.</legend>
      <div className="grid gap-2 sm:grid-cols-2">
        {RUBRIC.map((c) => {
          const off = !spoken && (c.key === "natural" || c.key === "speed");
          return (
            <label key={c.key} className="flex min-h-11 cursor-pointer items-start gap-3 rounded-md px-2 py-2 hover:bg-surface-1">
              <input
                type="checkbox"
                className="mt-1 h-5 w-5"
                checked={!off && value[c.key]}
                disabled={off}
                onChange={(e) => onChange({ ...value, [c.key]: e.target.checked })}
              />
              <span>
                <span className="block text-[length:var(--text-sm)] font-semibold">{c.label}</span>
                <span className="block text-[length:var(--text-xs)] text-muted-foreground">{off ? "Say it aloud to rate this." : c.hint}</span>
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
