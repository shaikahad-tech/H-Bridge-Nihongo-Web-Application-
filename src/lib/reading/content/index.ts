/**
 * The authored reading packs, the review ledger and the generated word
 * boundaries. Server and dev-time only (validator, importer, scripts) —
 * learner pages read the imported rows from the database.
 */
import type { JlptLevel } from "@/lib/types";
import type { PackPassage, ReadingLedger } from "../contract";
import type { TokensFile } from "../units";
import ledger from "./review-ledger.json";
import tokens from "./tokens.generated.json";
import { N5_PASSAGES } from "./n5";
import { N4_PASSAGES } from "./n4";
import { N3_PASSAGES } from "./n3";
import { N2_PASSAGES } from "./n2";
import { N1_PASSAGES } from "./n1";
import { FORMAT_PRACTICE } from "./format-practice";
import { SKILLS_PRACTICE } from "./skills-practice";

export const READING_PASSAGES: PackPassage[] = [...N5_PASSAGES, ...N4_PASSAGES, ...N3_PASSAGES, ...N2_PASSAGES, ...N1_PASSAGES, ...SKILLS_PRACTICE, ...FORMAT_PRACTICE];

export const passagesFor = (level: JlptLevel) => READING_PASSAGES.filter((p) => p.level === level);

export const READING_LEDGER = ledger as ReadingLedger;
export const READING_TOKENS = tokens as unknown as TokensFile;

export { LEGACY_READING, LEGACY_BY_SLUG, CONTEXT_PRACTICE_COURSE } from "./reconciliation";
