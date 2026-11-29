import type { SpeakingItem } from "../../contract";
import { N2_DRILLS } from "./drills";
import { N2_EXPRESSION } from "./expression";
import { N2_QUICK_1 } from "./quick-1";
import { N2_QUICK_2 } from "./quick-2";
import { N2_QUICK_3 } from "./quick-3";
import { N2_ROLEPLAYS } from "./roleplays";
import { N2_RETELL, N2_SPEECHES } from "./talk";

export const N2_ITEMS: SpeakingItem[] = [
  ...N2_QUICK_1,
  ...N2_QUICK_2,
  ...N2_QUICK_3,
  ...N2_EXPRESSION,
  ...N2_DRILLS,
  ...N2_ROLEPLAYS,
  ...N2_RETELL,
  ...N2_SPEECHES,
];
