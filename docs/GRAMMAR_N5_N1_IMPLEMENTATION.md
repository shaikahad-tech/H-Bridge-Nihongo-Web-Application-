# Grammar implementation — N5 through N1

## Outcome

Give every level an ordered learning path, detailed grammar reference, contextual practice, explanatory feedback, checkpoints, and spaced review. Preserve existing identifiers and learner history throughout content upgrades.

## Baseline and first implementation

Implemented `npm run grammar:audit` and `npm run grammar:audit -- --json`.
The JSON report provides individual source slugs, missing explanatory fields, editorial example/practice counts, track membership, and release issues.
Inputs are the four canonical reference import files and registered editorial packs. Counts represent local source coverage, not live database publication. They exclude the separate legacy seed guide. Missing optional fields are authoring opportunities, not validation failures. Null example/practice counts mean unmeasured outside editorial packs.

| Level | Source slugs | Editorial points | Tracks |
| --- | ---: | ---: | ---: |
| N5 | 92 | 69 | 8 |
| N4 | 136 | 0 | 0 |
| N3 | 122 | 0 | 0 |
| N2 | 137 | 0 | 0 |
| N1 | 149 | 0 | 0 |

N5 includes historical aliases and proposed reclassifications. Reconciliation must resolve them before treating 92 as a curriculum target. Its release gate currently reports 90 issues. An absent pack is unfinished, regardless of its zero release-issue count.

## 1. Reconcile the inventory

- Compare the source report to live Grammar records, examples, exercises, course links, aliases, and publication status.
- Map legacy seed guide slugs to canonical imports explicitly. Flag missing targets and duplicates for review.
- Resolve the N5 merge and reclassification proposals with recorded reasons.
- Establish the canonical point list and prerequisites for each level.
- Verify all existing point URLs and learner review references survive reconciliation.

Completion requires an explicit disposition for every source and live slug, with no unexplained missing records.

## 2. Organize the learner interface

- Add Learn and Reference views within Grammar, preserving level and filter choices in URLs.
- Learn shows the next available lesson, ordered tracks, prerequisites, completion, weak areas, and level checkpoint.
- Reference supports the existing level, category, form, register, and learning-state filters.
- Show accurate availability and progress. A reference entry must not count as a completed lesson.
- Keep each point accessible from both its track and reference search.

Completion requires keyboard and mobile checks, direct-link navigation, and filter persistence across views.

## 3. Author tracks for every level

Use the existing GrammarPack, PackTrack, PackLesson, and PackPoint contracts. The following themes are proposed organizing categories; assign individual points after reconciliation.

| Level | Proposed track themes |
| --- | --- |
| N5 | Sentence frame, particles, nouns/adjectives, verbs/time, existence/movement, te-form, comparison, mixed application |
| N4 | Reasons/connections, experience/change, plans/intentions, permission/obligation, conditions, giving/receiving, voice and politeness |
| N3 | Sequence/time, conditions/concessions, inference/hearsay, degree/emphasis, intention/expectation, contextual distinctions |
| N2 | Argument and contrast, causes/results, limitations/exceptions, evaluation, formal writing, register-sensitive choices |
| N1 | Fine distinctions in meaning, emphasis and stance, formal/literary constructions, idiomatic patterns, discourse-level application |

Each lesson has a concrete objective, prerequisites, a small ordered set of points, and a checkpoint. Build complete tracks in N5-to-N1 order, reusing the same learner flow.

## 4. Apply a consistent point standard

For each canonical point, author meaning, formation, attachment restrictions, register, common errors, and contextual examples with English and furigana. Add comparison notes for confusable patterns, explaining when a superficially similar form changes meaning or becomes unnatural.

Reuse recognition, guided-production, and contrast practice. Provide answer explanations and feedback for distractors. Include mixed practice that requires interpreting context, plus a level exit check. Validate the existing contract requirements and editorial hashes for each pack.

Completion requires clean validation, resolved relations, pedagogical review, and the existing release gate. Presence of text alone does not demonstrate its accuracy.

## 5. Connect learning and retention

Verify lesson attempts update point progress, mixed checks target the intended points, review scheduling works, and retained points are distinguished from newly completed lessons. Exercise wrong answers, retries, refreshes, and saved historical progress.

Completion requires passing learner-loop integration tests against a dedicated test database and a browser journey from lesson through review.

## 6. Release incrementally

Back up the live database before imports. Import through the existing pack importer, inspect affected row counts, and verify publication and user progress. Release each reviewed track independently. Retain prior source revisions and backups for rollback.

Run contract validation, typecheck, focused grammar tests, and database integration checks. Build in an isolated output location or while the dev server is stopped to avoid replacing its assets.

## Current status — 2026-11-09

- Implemented Learn/Reference views and repeatable local source audit. Source counts above are the pre-expansion baseline, not live totals or distinct grammatical meanings.
- Imported 18 original reference entries from `data/raw/grammar-expansion.json`: N5 +3, N4 +1, N3 +3, N2 +5, N1 +6. Live total increased from 634 to 652. A second import skipped all 18 and changed nothing.
- Default reference import includes the expansion file. Expansion rows only insert when absent; existing entries and editorial pack records are preserved. New entries remain explicitly unreviewed references, not guided lessons.
- Full pre-import PostgreSQL backup: `nihongo-before-grammar-20261109.dump`.
- Comparison source: [Bunpro grammar library](https://bunpro.jp/grammar_points), consulted 2026-11-09. Explanations and examples in this expansion are original. Level assignments are study-guide classifications, not official JLPT assignments.
- [JLPT FAQ](https://www.jlpt.jp/e/faq/) explains why an exhaustive official vocabulary/kanji/grammar specification is not published. This batch does not establish exhaustive syllabus coverage.
- Remaining: full cross-source reconciliation including aliases and senses; further missing points; N4–N1 guided tracks and practice; pedagogical signoff of authored material. Existing N5 release issues remain unresolved.
- Pending: N4–N1 authored packs, editorial approval, import, and end-to-end verification.
