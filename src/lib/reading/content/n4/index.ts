import type { PackPassage } from "../../contract";
import { N4_INFO } from "./info";
import { N4_MID } from "./mid";
import { N4_SHORT } from "./short";

export const N4_PASSAGES: PackPassage[] = [...N4_SHORT, ...N4_MID, ...N4_INFO];
