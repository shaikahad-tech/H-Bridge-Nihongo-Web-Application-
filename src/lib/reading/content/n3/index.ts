import type { PackPassage } from "../../contract";
import { N3_INFO } from "./info";
import { N3_LONG } from "./long";
import { N3_MID } from "./mid";
import { N3_SHORT } from "./short";

export const N3_PASSAGES: PackPassage[] = [...N3_SHORT, ...N3_MID, ...N3_LONG, ...N3_INFO];
