import type { SpeakingItem } from "../../contract";
import { N4_DRILLS } from "./drills";
import { N4_EXPRESSION_1 } from "./expression-1";
import { N4_EXPRESSION_2 } from "./expression-2";
import { N4_PILOT } from "./pilot";
import { N4_QUICK_1 } from "./quick-1";
import { N4_QUICK_2 } from "./quick-2";
import { N4_QUICK_3 } from "./quick-3";
import { N4_ROLEPLAYS } from "./roleplays";

export const N4_ITEMS: SpeakingItem[] = [...N4_PILOT, ...N4_QUICK_1, ...N4_QUICK_2, ...N4_QUICK_3, ...N4_EXPRESSION_1, ...N4_EXPRESSION_2, ...N4_DRILLS, ...N4_ROLEPLAYS];
