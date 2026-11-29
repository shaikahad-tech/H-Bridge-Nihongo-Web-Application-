/**
 * Grammar content linter (docs/GRAMMAR_PRODUCT_SPEC.md §2, §4, §5, §6).
 *
 * Pure functions over an editorial pack. `validatePack` enforces the content
 * contract and must pass before anything is imported; `releaseGate` adds the
 * publication rules — every point signed off by a named human editor against
 * its current content, and every reconciliation proposal decided.
 */
import {
  decisionFor,
  levelRank,
  type GrammarPack,
  type JlptLevel,
  type PackPoint,
  type PackPractice,
  type ReviewLedger,
} from "./contract";
import { checkFurigana, toPlain } from "./furigana";
import { contentHash } from "./hash";
import { isCategoryKey, isControlledTag, isRegister } from "./taxonomy";

export type Severity = "error" | "warning";
export interface Issue {
  severity: Severity;
  code: string;
  slug?: string;
  message: string;
}

export const RULES = {
  minExamples: 2,
  minRecognition: 2,
  minGuided: 1,
  minCoreItems: 4,
  minChoiceOptions: 3,
  minMatchPairs: 3,
  minFeedbackChars: 12,
  minRelationNoteChars: 12,
} as const;

const BLANK = /＿＿|___/;
/** Feedback that tells the learner nothing is not feedback. */
const EMPTY_FEEDBACK = /^(correct|incorrect|wrong|right|no|yes|good|try again)[.!]*$/i;

const err = (code: string, message: string, slug?: string): Issue => ({
  severity: "error",
  code,
  slug,
  message,
});
const warn = (code: string, message: string, slug?: string): Issue => ({
  severity: "warning",
  code,
  slug,
  message,
});

function checkJapanese(
  out: Issue[],
  text: string,
  where: string,
  slug: string,
  requireAll: boolean,
) {
  for (const f of checkFurigana(text, requireAll)) out.push(err(`furigana.${f.code}`, `${where}: ${f.message}`, slug));
}

function checkFeedback(out: Issue[], text: string | undefined, where: string, slug: string) {
  const t = (text ?? "").trim();
  if (!t) out.push(err("feedback.missing", `${where}: feedback is required`, slug));
  else if (t.length < RULES.minFeedbackChars || EMPTY_FEEDBACK.test(t))
    out.push(err("feedback.unhelpful", `${where}: feedback "${t}" does not explain anything`, slug));
}

/** Contract checks for a single practice item. */
export function validatePractice(
  item: PackPractice,
  where: string,
  slug: string,
  requireAllFurigana: boolean,
): Issue[] {
  const out: Issue[] = [];
  if (!item.prompt?.trim()) out.push(err("practice.prompt", `${where}: prompt is empty`, slug));
  if (!item.explanation?.trim())
    out.push(err("practice.explanation", `${where}: answer explanation is required`, slug));
  checkJapanese(out, item.prompt ?? "", `${where} prompt`, slug, requireAllFurigana);

  if (item.stage === "contrast" && !item.contrastWith)
    out.push(err("practice.contrast", `${where}: contrast items must name contrastWith`, slug));
  if (item.contrastWith && item.stage !== "contrast")
    out.push(err("practice.contrast", `${where}: contrastWith is only for contrast-stage items`, slug));

  switch (item.kind) {
    case "mcq":
    case "cloze": {
      if (!item.question?.trim()) out.push(err("practice.question", `${where}: question is empty`, slug));
      checkJapanese(out, item.question ?? "", `${where} question`, slug, requireAllFurigana);
      if (item.kind === "cloze" && !BLANK.test(item.question ?? ""))
        out.push(err("practice.blank", `${where}: cloze question needs a ＿＿ blank`, slug));
      if (item.options.length < RULES.minChoiceOptions)
        out.push(err("practice.options", `${where}: needs ${RULES.minChoiceOptions}+ options`, slug));
      const correct = item.options.filter((o) => o.correct).length;
      if (correct !== 1) out.push(err("practice.answer", `${where}: exactly one option must be correct (found ${correct})`, slug));
      const texts = item.options.map((o) => toPlain(o.text).trim());
      if (new Set(texts).size !== texts.length) out.push(err("practice.options", `${where}: duplicate options`, slug));
      item.options.forEach((o, i) => {
        if (!o.text.trim()) out.push(err("practice.options", `${where} option ${i + 1}: empty`, slug));
        checkJapanese(out, o.text, `${where} option ${i + 1}`, slug, requireAllFurigana);
        checkFeedback(out, o.feedback, `${where} option ${i + 1}`, slug);
      });
      break;
    }
    case "match": {
      if (item.pairs.length < RULES.minMatchPairs)
        out.push(err("practice.pairs", `${where}: needs ${RULES.minMatchPairs}+ pairs`, slug));
      const lefts = item.pairs.map((p) => p.left);
      const rights = item.pairs.map((p) => p.right);
      if (new Set(lefts).size !== lefts.length || new Set(rights).size !== rights.length)
        out.push(err("practice.pairs", `${where}: pair sides must be unique`, slug));
      item.pairs.forEach((p, i) => {
        checkJapanese(out, p.left, `${where} pair ${i + 1}`, slug, requireAllFurigana);
        checkJapanese(out, p.right, `${where} pair ${i + 1}`, slug, requireAllFurigana);
        checkFeedback(out, p.feedback, `${where} pair ${i + 1}`, slug);
      });
      break;
    }
    case "order": {
      if (item.tokens.length < 2) out.push(err("practice.tokens", `${where}: needs 2+ tokens`, slug));
      if (!item.meaning?.trim()) out.push(err("practice.meaning", `${where}: target meaning is required`, slug));
      const tokenTexts = new Set(item.tokens.map((t) => toPlain(t.text)));
      item.tokens.forEach((t, i) => {
        checkJapanese(out, t.text, `${where} token ${i + 1}`, slug, requireAllFurigana);
        checkFeedback(out, t.feedback, `${where} token ${i + 1}`, slug);
      });
      (item.distractors ?? []).forEach((d, i) => {
        if (tokenTexts.has(toPlain(d.text)))
          out.push(err("practice.tokens", `${where}: distractor "${d.text}" duplicates a token`, slug));
        checkJapanese(out, d.text, `${where} distractor ${i + 1}`, slug, requireAllFurigana);
        checkFeedback(out, d.feedback, `${where} distractor ${i + 1}`, slug);
      });
      break;
    }
  }
  return out;
}

/** Contract checks for one point, independent of the rest of the pack. */
export function validatePoint(p: PackPoint): Issue[] {
  const out: Issue[] = [];
  const s = p.slug;
  const strict = p.jlpt === "N5"; // every kanji needs a reading at N5
  if (!s?.trim()) return [err("point.slug", "point without a slug")];
  if (!p.title?.trim()) out.push(err("point.title", "title (Japanese pattern) is required", s));
  if (!p.structure?.trim()) out.push(err("point.structure", "structure (formation) is required", s));
  if (!p.explanation?.trim()) out.push(err("point.explanation", "explanation is required", s));

  const summary = p.summary?.trim() ?? "";
  if (!summary) out.push(err("point.summary", "summary is required", s));
  else if (/[.!?]\s+[A-Z]/.test(summary))
    out.push(err("point.summary", "summary must be one sentence", s));

  if (!isCategoryKey(p.category)) out.push(err("taxonomy.category", `unknown primary category "${p.category}"`, s));
  for (const c of p.secondary ?? []) {
    if (!isCategoryKey(c)) out.push(err("taxonomy.category", `unknown secondary category "${c}"`, s));
    if (c === p.category) out.push(err("taxonomy.category", `secondary repeats the primary category`, s));
  }
  for (const t of p.tags) if (!isControlledTag(t)) out.push(err("taxonomy.tag", `uncontrolled tag "${t}"`, s));
  if (new Set(p.tags).size !== p.tags.length) out.push(err("taxonomy.tag", "duplicate tags", s));

  if (!isRegister(p.register)) out.push(err("point.register", `invalid register "${p.register}"`, s));
  if (!p.restrictions?.length || p.restrictions.some((r) => !r.trim()))
    out.push(err("point.restrictions", "at least one non-empty restriction is required", s));
  if (!p.source?.trim()) out.push(err("provenance.source", "provenance source is required", s));

  // Examples
  if ((p.examples?.length ?? 0) < RULES.minExamples)
    out.push(err("examples.count", `needs ${RULES.minExamples}+ examples (has ${p.examples?.length ?? 0})`, s));
  const seen = new Set<string>();
  (p.examples ?? []).forEach((e, i) => {
    const where = `example ${i + 1}`;
    const plain = toPlain(e.jp).trim();
    if (!plain) out.push(err("examples.japanese", `${where}: Japanese is empty`, s));
    if (!e.en?.trim()) out.push(err("examples.translation", `${where}: translation is empty`, s));
    checkJapanese(out, e.jp, where, s, strict);
    if (!e.target?.trim()) out.push(err("examples.target", `${where}: target span is required`, s));
    else if (!plain.includes(e.target))
      out.push(err("examples.target", `${where}: target "${e.target}" does not occur in "${plain}"`, s));
    if (seen.has(plain)) out.push(err("examples.duplicate", `${where}: duplicate example`, s));
    seen.add(plain);
  });

  // Relations (shape only — resolution and direction are pack-level)
  const relKeys = new Set<string>();
  for (const r of p.relations ?? []) {
    if (r.to === s) out.push(err("relation.self", "a point cannot relate to itself", s));
    if (!["PREREQUISITE", "CONTRAST", "SIMILAR"].includes(r.kind))
      out.push(err("relation.kind", `invalid relation kind "${r.kind}"`, s));
    if ((r.note?.trim().length ?? 0) < RULES.minRelationNoteChars)
      out.push(err("relation.note", `relation to ${r.to} needs an explanatory note`, s));
    const key = `${r.kind}:${r.to}`;
    if (relKeys.has(key)) out.push(err("relation.duplicate", `duplicate ${r.kind} relation to ${r.to}`, s));
    relKeys.add(key);
  }

  // Practice
  const items = p.practice ?? [];
  const by = (stage: string) => items.filter((i) => i.stage === stage).length;
  if (by("recognition") < RULES.minRecognition)
    out.push(err("practice.recognition", `needs ${RULES.minRecognition}+ recognition items (has ${by("recognition")})`, s));
  if (by("guided-production") < RULES.minGuided)
    out.push(err("practice.guided", `needs ${RULES.minGuided}+ guided-production item (has ${by("guided-production")})`, s));
  if (p.coreFamily && items.length < RULES.minCoreItems)
    out.push(err("practice.core", `${p.coreFamily} points need ${RULES.minCoreItems}+ items (has ${items.length})`, s));
  items.forEach((it, i) => out.push(...validatePractice(it, `practice ${i + 1}`, s, strict)));
  return out;
}

/** Position of every point in the authored teaching sequence. */
export function teachingOrder(pack: GrammarPack): Map<string, number> {
  const pos = new Map<string, number>();
  let n = 0;
  for (const t of [...pack.tracks].sort((a, b) => a.order - b.order))
    for (const l of t.lessons) for (const slug of l.points) if (!pos.has(slug)) pos.set(slug, n++);
  return pos;
}

/**
 * Prerequisite direction (spec §6: source requires target).
 * A prerequisite must sit at the same or an earlier level, be taught earlier
 * in the sequence, and the prerequisite graph must be acyclic.
 */
export function validatePrerequisites(
  edges: { from: string; to: string }[],
  levelOf: (slug: string) => JlptLevel | undefined,
  orderOf: (slug: string) => number | undefined,
): Issue[] {
  const out: Issue[] = [];
  for (const { from, to } of edges) {
    const lf = levelOf(from);
    const lt = levelOf(to);
    if (lf && lt && levelRank(lt) > levelRank(lf))
      out.push(err("prereq.direction", `${from} (${lf}) requires ${to} (${lt}) — a prerequisite cannot be at a later level; the relation looks inverted`, from));
    const of = orderOf(from);
    const ot = orderOf(to);
    if (of !== undefined && ot !== undefined && ot >= of)
      out.push(err("prereq.direction", `${from} requires ${to}, but ${to} is taught later — the relation looks inverted or the track order is wrong`, from));
  }
  // Cycle detection (DFS, white/grey/black).
  const adj = new Map<string, string[]>();
  for (const { from, to } of edges) adj.set(from, [...(adj.get(from) ?? []), to]);
  const state = new Map<string, 0 | 1 | 2>();
  const visit = (n: string, path: string[]): void => {
    state.set(n, 1);
    for (const m of adj.get(n) ?? []) {
      if (state.get(m) === 1) out.push(err("prereq.cycle", `prerequisite cycle: ${[...path, n, m].join(" → ")}`, n));
      else if (!state.get(m)) visit(m, [...path, n]);
    }
    state.set(n, 2);
  };
  for (const n of adj.keys()) if (!state.get(n)) visit(n, []);
  return out;
}

/** Whole-pack checks: resolution, direction, coverage, tracks, reconciliation. */
export function validatePack(pack: GrammarPack): Issue[] {
  const out: Issue[] = [];
  const bySlug = new Map(pack.points.map((p) => [p.slug, p]));
  const external = pack.externalSlugs ?? {};
  const levelOf = (s: string) => bySlug.get(s)?.jlpt ?? external[s];
  const known = (s: string) => bySlug.has(s) || s in external;

  const slugs = pack.points.map((p) => p.slug);
  for (const s of slugs.filter((s, i) => slugs.indexOf(s) !== i))
    out.push(err("point.duplicate", `slug appears twice`, s));
  for (const p of pack.points) {
    if (p.jlpt !== pack.level) out.push(err("point.level", `point is ${p.jlpt} inside the ${pack.level} pack`, p.slug));
    out.push(...validatePoint(p));
  }

  // Relation resolution + connectivity
  const contrastPairs = new Set<string>();
  const incomingPrereq = new Set<string>();
  const edges: { from: string; to: string }[] = [];
  for (const p of pack.points) {
    for (const r of p.relations) {
      if (!known(r.to)) out.push(err("relation.unresolved", `relation target ${r.to} does not exist`, p.slug));
      if (r.kind === "CONTRAST") contrastPairs.add([p.slug, r.to].sort().join("|"));
      if (r.kind === "PREREQUISITE") {
        edges.push({ from: p.slug, to: r.to });
        incomingPrereq.add(r.to);
      }
      if (r.kind !== "PREREQUISITE") {
        const back = bySlug.get(r.to)?.relations.find((x) => x.to === p.slug && x.kind === r.kind);
        if (back && p.slug < r.to)
          out.push(warn("relation.symmetric", `${r.kind} with ${r.to} is stored in both directions; store it once`, p.slug));
      }
    }
  }
  const hasContrast = (s: string) => [...contrastPairs].some((k) => k.split("|").includes(s));
  for (const p of pack.points) {
    const hasPrereq = p.relations.some((r) => r.kind === "PREREQUISITE");
    if (!hasPrereq && !hasContrast(p.slug) && !incomingPrereq.has(p.slug) && !p.standalone?.trim())
      out.push(err("relation.isolated", "needs a prerequisite, a contrast, or an explicit standalone reason", p.slug));
  }
  const order = teachingOrder(pack);
  out.push(...validatePrerequisites(edges, levelOf, (s) => order.get(s)));

  // Contrast items must point at a real contrast relation.
  const checkContrastTarget = (item: PackPractice, owner: string, where: string) => {
    if (!item.contrastWith) return;
    if (!known(item.contrastWith))
      out.push(err("practice.contrast", `${where}: contrastWith ${item.contrastWith} does not exist`, owner));
    else if (!contrastPairs.has([owner, item.contrastWith].sort().join("|")))
      out.push(err("practice.contrast", `${where}: no CONTRAST relation between ${owner} and ${item.contrastWith}`, owner));
  };
  for (const p of pack.points) p.practice.forEach((it, i) => checkContrastTarget(it, p.slug, `practice ${i + 1}`));

  // Critical contrasts: a relation plus a contrast item on each side.
  for (const c of pack.criticalContrasts) {
    for (const s of [c.a, c.b]) if (!bySlug.has(s)) out.push(err("critical.missing", `critical contrast ${c.key}: ${s} is not in the pack`));
    if (!contrastPairs.has([c.a, c.b].sort().join("|")))
      out.push(err("critical.relation", `critical contrast ${c.key} (${c.label}) has no CONTRAST relation`));
    for (const [s, other] of [[c.a, c.b], [c.b, c.a]] as const) {
      const n = bySlug.get(s)?.practice.filter((i) => i.contrastWith === other).length ?? 0;
      if (!n) out.push(err("critical.practice", `critical contrast ${c.key}: ${s} has no contrast item against ${other}`, s));
    }
  }

  // Tracks
  const trackSlugs = new Set<string>();
  const lessonSlugs = new Set<string>();
  const placed = new Map<string, string>();
  const orders = pack.tracks.map((t) => t.order);
  if (new Set(orders).size !== orders.length) out.push(err("track.order", "track order values must be unique"));
  for (const t of pack.tracks) {
    if (trackSlugs.has(t.slug)) out.push(err("track.duplicate", `track ${t.slug} defined twice`));
    trackSlugs.add(t.slug);
    if (!t.outcome?.trim()) out.push(err("track.outcome", `track ${t.slug} needs an outcome statement`));
    if (!t.lessons.length && !t.mixed && !t.diagnostic) out.push(err("track.empty", `track ${t.slug} has no lessons`));
    for (const l of t.lessons) {
      if (lessonSlugs.has(l.slug)) out.push(err("lesson.duplicate", `lesson ${l.slug} defined twice`));
      lessonSlugs.add(l.slug);
      if (!l.points.length) out.push(err("lesson.empty", `lesson ${l.slug} teaches no points`));
      for (const s of l.points) {
        if (!bySlug.has(s)) out.push(err("lesson.unresolved", `lesson ${l.slug} references unknown point ${s}`));
        if (placed.has(s)) out.push(err("lesson.placement", `${s} is placed in both ${placed.get(s)} and ${l.slug}`, s));
        placed.set(s, l.slug);
      }
    }
    if (t.mixed) {
      const [min, max] = pack.mixedRange ?? [1, Infinity];
      const n = t.mixed.items.length;
      if (n < min || n > max) out.push(err("mixed.count", `${t.slug} mixed application needs ${min}–${max} items (has ${n})`));
      if (!t.mixed.items.some((i) => i.kind === "order"))
        out.push(err("mixed.build", `${t.slug} mixed application needs a guided sentence build`));
      t.mixed.items.forEach((it, i) => {
        if (!bySlug.has(it.target)) out.push(err("mixed.target", `${t.slug} mixed item ${i + 1}: unknown target ${it.target}`));
        out.push(...validatePractice(it, `${t.slug} mixed ${i + 1}`, it.target, pack.level === "N5"));
        checkContrastTarget(it, it.target, `${t.slug} mixed ${i + 1}`);
      });
    }
    if (t.diagnostic) {
      const d = t.diagnostic;
      if (d.items.length < (pack.diagnosticMin ?? 1))
        out.push(err("diagnostic.count", `${t.slug} diagnostic needs ${pack.diagnosticMin}+ items (has ${d.items.length})`));
      for (const c of pack.criticalContrasts) {
        const covered = d.items.some(
          (i) => (i.target === c.a && i.contrastWith === c.b) || (i.target === c.b && i.contrastWith === c.a),
        );
        if (!covered) out.push(err("diagnostic.critical", `${t.slug} diagnostic does not test critical contrast ${c.key}`));
      }
      d.items.forEach((it, i) => {
        if (!bySlug.has(it.target)) out.push(err("diagnostic.target", `${t.slug} diagnostic item ${i + 1}: unknown target ${it.target}`));
        out.push(...validatePractice(it, `${t.slug} diagnostic ${i + 1}`, it.target, pack.level === "N5"));
        checkContrastTarget(it, it.target, `${t.slug} diagnostic ${i + 1}`);
      });
    }
  }
  for (const p of pack.points)
    if (!placed.has(p.slug)) out.push(err("lesson.orphan", "point is not placed in any track lesson", p.slug));

  // Reconciliation: every live record is accounted for, and decisions are coherent.
  const decided = new Map<string, number>();
  for (const d of pack.reconciliation) decided.set(d.slug, (decided.get(d.slug) ?? 0) + 1);
  for (const [s, n] of decided) if (n > 1) out.push(err("reconcile.duplicate", `${n} decisions recorded`, s));
  for (const s of pack.liveSnapshot)
    if (!decided.has(s)) out.push(err("reconcile.missing", "live record has no reconciliation decision", s));
  for (const d of pack.reconciliation) {
    if (!d.reason?.trim()) out.push(err("reconcile.reason", "decision needs a recorded reason", d.slug));
    const inPack = bySlug.has(d.slug);
    const isLive = pack.liveSnapshot.includes(d.slug);
    if (d.action === "keep" && !inPack) out.push(err("reconcile.keep", "kept record is missing from the pack", d.slug));
    if (d.action === "new" && (!inPack || isLive))
      out.push(err("reconcile.new", inPack ? "marked new but already live" : "new point missing from the pack", d.slug));
    if (d.action === "merge") {
      if (inPack) out.push(err("reconcile.merge", "merged record is still in the pack", d.slug));
      if (!bySlug.has(d.into)) out.push(err("reconcile.merge", `merge target ${d.into} is not in the pack`, d.slug));
    }
    if (d.action === "propose-reclassify" && inPack && d.decision !== "rejected")
      out.push(err("reconcile.reclassify", "proposed for another level but still taught in this pack", d.slug));
  }
  for (const p of pack.points)
    if (!decided.has(p.slug)) out.push(err("reconcile.missing", "pack point has no reconciliation decision", p.slug));
  return out;
}

/**
 * Publication gate (Release 0/1): nothing is published without a named human
 * editor's sign-off on the exact current content, and no reconciliation
 * proposal is left undecided.
 */
export function releaseGate(pack: GrammarPack, ledger: ReviewLedger): Issue[] {
  const out: Issue[] = [];
  for (const p of pack.points) {
    const e = ledger.points[p.slug];
    if (!e || !e.reviewedBy?.trim()) out.push(err("review.pending", "awaiting human editorial review", p.slug));
    else if (e.contentHash !== contentHash(p))
      out.push(err("review.stale", `content changed since ${e.reviewedBy} signed off — review again`, p.slug));
  }
  const taught = new Set(pack.points.map((p) => p.slug));
  for (const d of pack.reconciliation) {
    if (d.action !== "propose-reclassify") continue;
    const decision = decisionFor(d, ledger);
    if (!decision) out.push(err("reconcile.pending", `proposed move to ${d.to} awaits an editorial decision`, d.slug));
    else if (decision === "rejected" && !taught.has(d.slug))
      out.push(err("reconcile.rejected", `kept at ${pack.level} by editorial decision — change its reconciliation entry to keep and author it in the pack`, d.slug));
  }
  return out;
}

/** Is this point's current content signed off? */
export function isSignedOff(point: PackPoint, ledger: ReviewLedger): boolean {
  const e = ledger.points[point.slug];
  return !!e?.reviewedBy?.trim() && e.contentHash === contentHash(point);
}

export const errorsOf = (issues: Issue[]) => issues.filter((i) => i.severity === "error");
