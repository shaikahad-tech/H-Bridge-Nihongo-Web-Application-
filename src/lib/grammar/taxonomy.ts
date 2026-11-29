/**
 * Grammar taxonomy — the controlled vocabulary from docs/GRAMMAR_PRODUCT_SPEC.md §3.
 *
 * Stored in the existing Tag / GrammarTag tables (no parallel string taxonomy):
 *   categories  → Tag.kind = "grammar-category", slug "grammar-cat-<key>"
 *   tags        → Tag.kind = "grammar-tag",      slug "grammar-tag-<key>"
 * A point has exactly one primary category (GrammarTag.isPrimary) and any
 * number of secondary categories and controlled tags.
 */

export const GRAMMAR_CATEGORIES = [
  { key: "sentence-structure-particles", label: "Sentence structure and particles" },
  { key: "nouns-copulas-adjectives", label: "Nouns, copulas, and adjectives" },
  { key: "verb-conjugation-voice", label: "Verb conjugation and voice" },
  { key: "tense-aspect-state", label: "Tense, aspect, and state" },
  {
    key: "requests-permission-obligation",
    label: "Requests, permission, prohibition, and obligation",
  },
  {
    key: "ability-intention-change-habit",
    label: "Ability, intention, attempt, change, and habit",
  },
  { key: "comparison-degree-quantity", label: "Comparison, degree, quantity, and limitation" },
  { key: "conditions-cause-purpose", label: "Conditions, cause, purpose, and consequence" },
  { key: "quotation-thought-hearsay", label: "Quotation, thought, hearsay, and appearance" },
  { key: "clause-connection-discourse", label: "Clause connection and discourse" },
  { key: "formal-written-honorific", label: "Formal, written, honorific, and advanced nuance" },
] as const;

export type CategoryKey = (typeof GRAMMAR_CATEGORIES)[number]["key"];

export const CONTROLLED_TAGS = [
  "plain",
  "polite",
  "casual",
  "formal",
  "written",
  "spoken",
  "positive",
  "negative",
  "past",
  "condition",
  "transitive",
  "intransitive",
  "common-confusion",
  "exam-useful",
] as const;

export type ControlledTag = (typeof CONTROLLED_TAGS)[number];

/** Tags the reference browser offers under "Form". */
export const FORM_TAGS: readonly ControlledTag[] = [
  "plain",
  "polite",
  "positive",
  "negative",
  "past",
  "condition",
  "transitive",
  "intransitive",
];

export const REGISTERS = ["neutral", "casual", "polite", "formal", "written", "literary"] as const;
export type Register = (typeof REGISTERS)[number];

export const CATEGORY_TAG_KIND = "grammar-category";
export const CONTROLLED_TAG_KIND = "grammar-tag";

export const categoryTagSlug = (key: CategoryKey) => `grammar-cat-${key}`;
export const controlledTagSlug = (tag: ControlledTag) => `grammar-tag-${tag}`;

const CATEGORY_KEYS = new Set<string>(GRAMMAR_CATEGORIES.map((c) => c.key));
const TAG_KEYS = new Set<string>(CONTROLLED_TAGS);
const REGISTER_KEYS = new Set<string>(REGISTERS);

export const isCategoryKey = (v: string): v is CategoryKey => CATEGORY_KEYS.has(v);
export const isControlledTag = (v: string): v is ControlledTag => TAG_KEYS.has(v);
export const isRegister = (v: string): v is Register => REGISTER_KEYS.has(v);

export function categoryLabel(key: string): string {
  return GRAMMAR_CATEGORIES.find((c) => c.key === key)?.label ?? key;
}

/** Map between the pack's lowercase register and stored uppercase values. */
export const registerToDb = (r: Register) => r.toUpperCase() as Uppercase<Register>;
export const registerFromDb = (r: string | null | undefined): Register | null =>
  r && isRegister(r.toLowerCase()) ? (r.toLowerCase() as Register) : null;

export const REGISTER_LABEL: Record<Register, string> = {
  neutral: "Neutral",
  casual: "Casual",
  polite: "Polite",
  formal: "Formal",
  written: "Written",
  literary: "Literary",
};
