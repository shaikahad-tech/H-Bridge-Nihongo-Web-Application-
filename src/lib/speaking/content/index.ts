/**
 * The authored speaking packs, the review ledger and the generated word
 * boundaries. Server and dev-time only — learner pages read imported rows.
 */
import type { JlptLevel } from "@/lib/types";
import type { TokensFile } from "@/lib/reading/units";
import type { SpeakingItem, SpeakingLedger } from "../contract";
import ledger from "./review-ledger.json";
import tokens from "./tokens.generated.json";
import { N5_ITEMS } from "./n5";
import { N4_ITEMS } from "./n4";
import { N3_ITEMS } from "./n3";
import { N2_ITEMS } from "./n2";
import { N1_ITEMS } from "./n1";
import { SHADOWING_GENERATED } from "./shadowing.generated";
import { PRONUNCIATION } from "./shared/pronunciation";
import { READ_ALOUD } from "./shared/read-aloud";

export const SPEAKING_ITEMS: SpeakingItem[] = [...N5_ITEMS, ...N4_ITEMS, ...N3_ITEMS, ...N2_ITEMS, ...N1_ITEMS, ...READ_ALOUD, ...PRONUNCIATION, ...SHADOWING_GENERATED];

export const speakingItemsFor = (level: JlptLevel) => SPEAKING_ITEMS.filter((i) => i.level === level);

export const SPEAKING_LEDGER = ledger as SpeakingLedger;
export const SPEAKING_TOKENS = tokens as unknown as TokensFile;
