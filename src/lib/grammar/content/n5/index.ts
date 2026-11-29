/**
 * The N5 grammar pack — Release 1 of the grammar learning system.
 *
 * Every point here is an AI draft awaiting human editorial review. The
 * importer stores new points as IN_REVIEW and records a sign-off only when
 * review-ledger.json holds a matching content hash; `npm run
 * grammar:validate -- --release` fails until every point is signed off and
 * every proposed reclassification has an editorial decision.
 */
import type { GrammarPack } from "../../contract";
import { N5_CRITICAL_CONTRASTS } from "./critical";
import { N5_LIVE_SNAPSHOT } from "./live-snapshot";
import { N5_RECONCILIATION } from "./reconciliation";
import { T1_SENTENCE_FRAME } from "./t1-sentence-frame";
import { T2_CORE_PARTICLES } from "./t2-core-particles";
import { T3_NOUNS_ADJECTIVES } from "./t3-nouns-adjectives";
import { T4_VERBS_TIME } from "./t4-verbs-time";
import { T5_EXISTENCE_MOVEMENT } from "./t5-existence-movement";
import { T6_TE_FORM } from "./t6-te-form";
import { T7_COMPARISON_PREFERENCE } from "./t7-comparison-preference";
import { N5_TRACKS } from "./tracks";

export const N5_PACK: GrammarPack = {
  level: "N5",
  points: [
    ...T1_SENTENCE_FRAME,
    ...T2_CORE_PARTICLES,
    ...T3_NOUNS_ADJECTIVES,
    ...T4_VERBS_TIME,
    ...T5_EXISTENCE_MOVEMENT,
    ...T6_TE_FORM,
    ...T7_COMPARISON_PREFERENCE,
  ],
  tracks: N5_TRACKS,
  criticalContrasts: N5_CRITICAL_CONTRASTS,
  reconciliation: N5_RECONCILIATION,
  liveSnapshot: N5_LIVE_SNAPSHOT,
  // Live records outside the pack that pack relations point at. n5-kara-because
  // stays live at N5 until the editor decides its proposed move to N4.
  externalSlugs: { "n5-kara-because": "N5" },
  mixedRange: [12, 16],
  diagnosticMin: 20,
};
