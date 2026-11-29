/**
 * N5 reconciliation log (docs/GRAMMAR_PRODUCT_SPEC.md §4: "Editorial review
 * must reconcile the final published count and record why a point is included,
 * merged, or excluded").
 *
 *   keep               live record is the canonical point (slug unchanged)
 *   new                required by the spec's N5 table but missing from the DB
 *   merge              a true duplicate — ARCHIVED (never deleted, so review
 *                      history survives) and its URL redirects to `into`
 *   propose-reclassify the spec's own tables place it at another level. It is
 *                      excluded from the N5 tracks but NOT changed in the DB
 *                      until an editor sets `decision`.
 *
 * Product-owner decision 2026-10-06: canonical N5 records keep their live
 * `n5-*` slugs; true duplicates are archived with a recorded reason.
 */
import type { ReconciliationDecision } from "../../contract";

const keep = (slug: string, reason = "Live record is the canonical point; content rewritten to the contract."): ReconciliationDecision => ({
  slug,
  action: "keep",
  reason,
});
const add = (slug: string, reason: string): ReconciliationDecision => ({ slug, action: "new", reason });
const merge = (slug: string, into: string, reason: string): ReconciliationDecision => ({ slug, action: "merge", into, reason });
const propose = (slug: string, to: "N4" | "N3", reason: string): ReconciliationDecision => ({
  slug,
  action: "propose-reclassify",
  to,
  reason,
});

export const N5_RECONCILIATION: ReconciliationDecision[] = [
  // ── Track 1 · Sentence frame ──────────────────────────────────────────────
  add("n5-wa-topic", "Spec §4 N5 table, section 1 requires は; no live record existed (the critical は/が contrast needs it)."),
  keep("n5-da-desu"),
  keep("n5-ga-particle"),
  keep("n5-ka-question"),
  keep("n5-nani"),
  keep("n5-doushite"),
  keep("n5-どうやって"),
  keep("n5-mo-particle"),
  keep("n5-no-particle"),
  keep("n5-ne-particle"),
  keep("n5-yo-particle"),
  keep("n5-ga-but"),
  keep("n5-kedo-but"),
  keep("n5-demo-but"),
  // ── Track 2 · Core particles ──────────────────────────────────────────────
  keep("n5-wo-particle"),
  keep("n5-ni-particle"),
  keep("n5-de-location"),
  keep("n5-で手段方法"),
  keep("n5-e-particle"),
  keep("n5-to-particle"),
  keep("n5-ya-particle"),
  keep("n5-ka-ka-or"),
  keep("n5-issho-ni"),
  add("n5-kara-from", "Spec §4 N5 section 2 lists から as a core particle; the only live から record is the reason sense (n5-kara-because)."),
  keep("n5-made-until"),
  // ── Track 3 · Nouns and adjectives ────────────────────────────────────────
  keep("n5-janai-dewanai"),
  keep("n5-i-adjectives"),
  keep("n5-na-adjectives"),
  add("n5-adjective-past", "Spec §4 N5 section 3 requires polite present/past/negative adjective forms; no live record covered the past."),
  add("n5-kore-sore-are", "Spec §4 N5 section 3 requires demonstratives; none existed live."),
  add("n5-kono-sono-ano", "Spec §4 N5 section 3 demonstratives; この/その/あの are taught apart from これ/それ/あれ because learners confuse them."),
  keep("n5-どんな"),
  keep("n5-なる"),
  // ── Track 4 · Verbs and time ──────────────────────────────────────────────
  add("n5-masu-form", "Spec §4 N5 section 4 requires the ます forms (present/future, past, negative); no live record taught them."),
  add("n5-dictionary-form", "Spec §4 N5 section 4 requires the dictionary form; 前に and のが好き depend on it."),
  add("n5-nai-form", "Spec §4 N5 section 4 contrast ません vs ない; ないでください depends on it."),
  keep("n5-itsumo"),
  keep("n5-あまりない"),
  keep("n5-もうした"),
  keep("n5-mada"),
  keep("n5-前に"),
  keep("n5-あとで"),
  keep("n5-ませんか"),
  keep("n5-ましょう"),
  keep("n5-ましょうか"),
  // ── Track 5 · Existence and movement ──────────────────────────────────────
  keep("n5-ga-arimasu"),
  keep("n5-ga-imasu"),
  add("n5-position-words", "Spec §4 N5 section 5 requires location; position nouns (上・下・中…) were missing."),
  keep("n5-ni-iku-kuru"),
  keep("n5-目的に行く-来る-帰る"),
  // ── Track 6 · て-form essentials ──────────────────────────────────────────
  keep("n5-te-connector"),
  keep("n5-てから"),
  keep("n5-te-kudasai"),
  keep("n5-ないでください"),
  keep("n5-をください"),
  keep("n5-te-iru"),
  keep("n5-mada-te-imasen"),
  keep("n5-te-mo-ii"),
  keep("n5-てはいけない"),
  // ── Track 7 · Comparison and preference ───────────────────────────────────
  add("n5-ga-suki", "Spec §4 N5 section 7 requires 好き; the live set only had the のが好き (liking an activity) form."),
  keep("n5-no-ga-suki"),
  keep("n5-が欲しい"),
  keep("n5-たい"),
  keep("n5-はより"),
  keep("n5-yori-hou-ga"),
  keep("n5-がいちばん"),
  add("n5-counters", "Spec §4 N5 section 7 requires counts and basic quantity; no counter point existed."),
  keep("n5-だけ"),
  keep("n5-はどうですか"),

  // ── True duplicates (archived; URLs redirect) ─────────────────────────────
  merge("n5-cha-ikenai", "n5-てはいけない", "ちゃいけない is the casual contraction of てはいけない — the same grammar point in a different register. Taught as a register note inside n5-てはいけない."),
  merge("n5-てもいいですか", "n5-te-mo-ii", "てもいいですか is てもいい used as a question to ask permission — a use of the same point, taught inside n5-te-mo-ii."),

  // ── Proposed for another level (excluded from N5 tracks; DB unchanged) ────
  propose("n5-kara-because", "N4", "Spec §4 N4 section 7 (explanation and reason) teaches から with its ので contrast."),
  propose("n5-shi", "N4", "Listing reasons with し builds on plain-form clauses (spec §4 N4 section 1)."),
  propose("n5-sugiru", "N4", "Degree with すぎる is not in the spec's N5 table; it fits N4 alongside other ます-stem compounds."),
  propose("n5-ぜひ", "N4", "Emphatic request adverb used with てください/たい in more developed requests; not in the spec's N5 table."),
  propose("n5-sou-desu-hearsay", "N3", "Spec §4 N3 section 4 places hearsay そうだ, contrasted with appearance そう."),
  propose("n5-koto-ga-aru", "N4", "Spec §4 N4 section 4 (time and experience) covers たことがある."),
  propose("n5-たりたり", "N4", "Spec §4 N4 section 4 covers たり〜たり."),
  propose("n5-darou", "N4", "Conjecture with だろう needs plain forms (spec §4 N4 section 1)."),
  propose("n5-tsumori", "N4", "Spec §4 N4 section 2 (capability and intent) covers intention."),
  propose("n5-te-ageru-morau-kureru", "N4", "Spec §4 N4 section 6 covers giving and receiving with viewpoint cues."),
  propose("n5-でしょう確認同意", "N4", "Confirmation でしょう follows plain forms (spec §4 N4 section 1)."),
  propose("n5-とき", "N4", "Spec §4 N4 section 4 (time and experience); relative tense with plain forms."),
  propose("n5-と思う", "N4", "Spec §4 N4 section 7 covers basic quotation."),
  propose("n5-naa-particle", "N4", "Casual exclamatory なあ is outside the spec's polite N5 frame."),
  propose("n5-ないで", "N4", "'Doing B without doing A' is a clause-linking use beyond the N5 table; the N5 request ないでください stays at N5."),
  propose("n5-naito-ikenai", "N4", "Obligation is not in the spec's N5 table; it fits N4 with other conditional forms (spec §4 N4 section 3)."),
  propose("n5-ながら", "N4", "Spec §4 N4 section 4 covers ながら (simultaneous vs sequence)."),
  propose("n5-なくてもいい", "N4", "Lack of obligation builds on ない forms and obligation patterns outside the N5 table."),
  propose("n5-なければならない", "N4", "Obligation is not in the spec's N5 table."),
  propose("n5-hou-ga-ii", "N4", "Advice is not in the spec's N5 table (spec §4 N3 section 7 covers advice in social stance)."),
  propose("n5-方", "N4", "〜方 (way of doing) is not in the spec's N5 table."),
];
