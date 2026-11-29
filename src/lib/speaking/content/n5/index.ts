import type { SpeakingItem } from "../../contract";
import { N5_DRILLS } from "./drills";
import { N5_EXPRESSION_1 } from "./expression-1";
import { N5_EXPRESSION_2 } from "./expression-2";
import { N5_QUICK_1 } from "./quick-1";
import { N5_QUICK_2 } from "./quick-2";
import { N5_QUICK_3 } from "./quick-3";
import { N5_ROLEPLAYS } from "./roleplays";

export const N5_ITEMS: SpeakingItem[] = [...N5_QUICK_1, ...N5_QUICK_2, ...N5_QUICK_3, ...N5_EXPRESSION_1, ...N5_EXPRESSION_2, ...N5_DRILLS, ...N5_ROLEPLAYS];
