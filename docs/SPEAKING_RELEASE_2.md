# Speaking Release 2 — production: drills, role-plays, read-aloud, retell, speeches; N2–N1

Implementation summary for `docs/SPEAKING_AUDIT_AND_SPEC.md` §4, slice S2.
See `SPEAKING_RELEASE_1.md` for the data model, player and importer, and
`docs/SPEAKING_CHECKLIST.md` for the decisions.

## Release gate

| Gate (spec §4, S2) | Status | Evidence |
| --- | --- | --- |
| Every Can-do speaking statement has ≥ 1 role-play at the levels where it applies | Met | `pack.test.ts` "Can-do n has a role-play at its level" (all 20 statements); validator `cando.coverage` |
| N2/N1 pass the validator | Met | `npm run speaking:validate` → `contract: clean` |
| Pattern drills checked by a conjugation engine | Met | every drill step with a verb carries its dictionary form; `conjugate.ts` checks the answer contains a form the engine produces (`conjugate.test.ts`, validator `steps.base` / `steps.form`) |
| Role-plays are checked graphs | Met | `rolePlayGraph` (`src/lib/speaking/roleplay.ts`): valid next keys, every turn reachable, no cycles, ≥ 2 learner turns on every path — checked by the validator and `roleplay.test.ts` |
| Volume at target | Met | table below; `pack.test.ts` release-gate tests |
| Release mode (`--release --slices 2`) | **Not met — by design** | 717 `review.pending` errors and nothing else: no sign-offs. |

## What shipped

- **Pattern drills** (口頭練習, sets of 5–8 steps): forms, politeness and
  keigo; the answer is checked against the conjugation engine (potential,
  passive, causative, volitional, honorific and humble forms, including their
  ます/て forms).
- **Role-plays**: branching dialogues with intents per learner turn, model
  lines and hints, one or more per Can-do statement per level band.
- **Read-aloud** (音読): 8 per level, reusing Reading passages (and their
  audio ids when MP3s exist).
- **Retell** (要約・説明, N3–N1): read or listen, then retell with keyword and
  key-point checklists and a model summary.
- **Speeches** (N2–N1): prompt, structure frame, connectors, keywords and a
  model speech of at least 180 characters (about one minute).
- **N2/N1 exam kinds**: quick response (120 per level) and verbal expression
  (30 per level), covering nuance, idioms, irony, keigo and formal business
  and ceremonial language.

## Content

| Level | Drill sets / steps | Role-plays | Read-aloud | Retell | Speeches | Quick response | What do you say? |
| --- | --- | --- | --- | --- | --- | --- | --- |
| N5 | 25 / 150 (150) | 12 (12) | 8 (8) | — | — | (S1) | (S1) |
| N4 | 25 / 150 (150) | 14 (14) | 8 (8) | — | — | (S1) | (S1) |
| N3 | 25 / 150 (150) | 16 (16) | 8 (8) | 12 (12) | — | (S1) | (S1) |
| N2 | 20 / 120 (120) | 16 (16) | 8 (8) | 12 (12) | 12 (12) | 120 (120) | 30 (30) |
| N1 | 20 / 120 (120) | 16 (16) | 8 (8) | 12 (12) | 12 (12) | 120 (120) | 30 (30) |

Shadowing at N2/N1 now has 64 sets each (474 and 462 unique lines, target
300), regenerated after the N2/N1 content was written.

All items are original AI drafts with provenance. N3+ text uses no spaces
between phrases; every kanji has a bracket reading; words above the level
are glossed.

## Authoring checks done on this slice

- Kanji readings: the analyzer's known slips were corrected across all packs
  (for example 一週間 → いっしゅうかん, 一冊 → いっさつ, 一本 → いっぽん,
  終わった後で → あと, 長い間 → あいだ, 夜更かし → よふかし, お手数 → てすう,
  一目置く → いちもく, 前日に行った → おこなった). The rule that turned every
  行[おこな]った into いった was narrowed so "〜を行った" keeps おこなった.
- Glossary: auto-glosses whose first dictionary sense was wrong in context
  were rewritten by hand (e.g. 人気 → popularity, not "sign of life";
  打ち合わせる → to have a meeting; 沿う → ご希望に沿いかねます) and added
  to `scripts/lib/gloss-meanings.ts` so regeneration keeps them.
- Every exam option has feedback of at least 12 characters that explains
  why it is right or wrong without naming grammar.

## Editorial gaps (honest status)

1. **No sign-offs** — 0 of 717 S2 items (and 0 of 1,516 overall).
2. **N2/N1 naturalness needs a native editor.** The quick-response and
   what-to-say items test nuance (irony, idioms, keigo); a wrong distractor
   that is actually acceptable in some contexts is the most likely defect.
   Each item should be read by a native speaker before sign-off.
3. **No model audio** (see Release 1).
4. **Not browser-tested** (see Release 1). The server-render smoke test
   (`src/app/speaking/speaking-pages.integration.test.tsx`) renders one item
   of every kind at every level with the full pack imported.
5. **Warnings** — readings to confirm and unlisted words, as in Release 1.
