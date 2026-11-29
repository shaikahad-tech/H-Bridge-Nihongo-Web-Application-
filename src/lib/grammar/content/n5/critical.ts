import type { CriticalContrast } from "../../contract";

/**
 * The N5 contrasts a learner may not leave unresolved (docs/GRAMMAR_PRODUCT_SPEC.md
 * §4 "N5 strict exit requirements"). Each needs a CONTRAST relation and a
 * contrast item on both sides, and the exit diagnostic tests every one.
 */
export const N5_CRITICAL_CONTRASTS: CriticalContrast[] = [
  { key: "wa-ga", label: "は vs が", a: "n5-wa-topic", b: "n5-ga-particle" },
  { key: "ni-de", label: "に vs で", a: "n5-ni-particle", b: "n5-de-location" },
  { key: "aru-iru", label: "ある vs いる", a: "n5-ga-arimasu", b: "n5-ga-imasu" },
  { key: "temoii-tewaikenai", label: "てもいい vs てはいけない", a: "n5-te-mo-ii", b: "n5-てはいけない" },
];
