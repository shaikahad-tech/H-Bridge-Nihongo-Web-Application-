import type { PackPassage } from "../../contract";
import { N1_INFO } from "./info";
import { N1_INTEGRATED } from "./integrated";
import { N1_LONG } from "./long";
import { N1_MID } from "./mid";
import { N1_SHORT } from "./short";
import { N1_THEMATIC } from "./thematic";

export const N1_PASSAGES: PackPassage[] = [...N1_SHORT, ...N1_MID, ...N1_LONG, ...N1_INTEGRATED, ...N1_THEMATIC, ...N1_INFO];
