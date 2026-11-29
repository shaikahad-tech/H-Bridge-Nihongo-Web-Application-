import type { PackPassage } from "../../contract";
import { N5_INFO } from "./info";
import { N5_MID } from "./mid";
import { N5_SHORT } from "./short";

export const N5_PASSAGES: PackPassage[] = [...N5_SHORT, ...N5_MID, ...N5_INFO];
