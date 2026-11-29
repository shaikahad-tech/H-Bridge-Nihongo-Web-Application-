import type { PackPassage } from "../../contract";
import { N2_INFO } from "./info";
import { N2_INTEGRATED } from "./integrated";
import { N2_MID } from "./mid";
import { N2_SHORT } from "./short";
import { N2_THEMATIC } from "./thematic";

export const N2_PASSAGES: PackPassage[] = [...N2_SHORT, ...N2_MID, ...N2_INTEGRATED, ...N2_THEMATIC, ...N2_INFO];
