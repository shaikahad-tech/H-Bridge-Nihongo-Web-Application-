import type { SpeakingItem } from "../../contract";
import { N1_DRILLS } from "./drills";
import { N1_EXPRESSION } from "./expression";
import { N1_QUICK_1 } from "./quick-1";
import { N1_QUICK_2 } from "./quick-2";
import { N1_QUICK_3 } from "./quick-3";
import { N1_ROLEPLAYS } from "./roleplays";
import { N1_RETELL, N1_SPEECHES } from "./talk";

export const N1_ITEMS: SpeakingItem[] = [
  ...N1_QUICK_1,
  ...N1_QUICK_2,
  ...N1_QUICK_3,
  ...N1_EXPRESSION,
  ...N1_DRILLS,
  ...N1_ROLEPLAYS,
  ...N1_RETELL,
  ...N1_SPEECHES,
];
