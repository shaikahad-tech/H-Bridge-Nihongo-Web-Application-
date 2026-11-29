import type { SpeakingItem } from "../../contract";
import { N3_DRILLS } from "./drills";
import { N3_EXPRESSION_1 } from "./expression-1";
import { N3_EXPRESSION_2 } from "./expression-2";
import { N3_QUICK_1 } from "./quick-1";
import { N3_QUICK_2 } from "./quick-2";
import { N3_QUICK_3 } from "./quick-3";
import { N3_RETELL } from "./retell";
import { N3_ROLEPLAYS } from "./roleplays";

export const N3_ITEMS: SpeakingItem[] = [...N3_QUICK_1, ...N3_QUICK_2, ...N3_QUICK_3, ...N3_EXPRESSION_1, ...N3_EXPRESSION_2, ...N3_DRILLS, ...N3_ROLEPLAYS, ...N3_RETELL];
