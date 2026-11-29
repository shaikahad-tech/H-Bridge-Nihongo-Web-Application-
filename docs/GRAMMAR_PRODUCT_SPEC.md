# Grammar Learning System — Production Specification

## 1. Product outcome

Grammar must be a guided learning system, not a searchable list of patterns.
Every learner must be able to enter at the right level, understand a pattern in
context, distinguish it from similar patterns, practise it, place it into
spaced repetition, and see what to learn next.

The canonical learner loop is:

```text
Choose level / resume → learn a small concept set → practise with feedback
→ save to review → receive scheduled recall → repair weak areas → advance
```

The existing `/grammar` catalogue remains a reference mode. The structured
path is the primary mode for learners.

### Non-goals for the first release

- No ungraded free-form Japanese-answer scoring.
- No AI-generated grammar facts presented as editorial truth.
- No locked content that prevents reference lookup.
- No gamification, streak pressure, or leaderboards in the grammar flow.

## 2. Non-negotiable product requirements

### Learning requirements

1. Every grammar point has one stable slug, a JLPT level, a primary category,
   optional secondary categories, a plain-language meaning, formation,
   register, and at least two reviewed examples.
2. A learner must always see **why** an answer is correct and why each
   plausible distractor is wrong.
3. Patterns commonly confused with one another must have an explicit contrast
   card. A generic related-link list is not sufficient.
4. Practice must move from recognition to guided production before a learner
   is marked ready for long-term review.
5. A learner can browse any point at any time. Prerequisites guide the study
   path; they do not hide the reference material.
6. JLPT labels must be presented as an editorial syllabus classification, not
   an official JLPT grammar list. The source and content revision must be
   traceable internally.
7. Completion is not a page visit. It requires completing the lesson check and
   adding the taught grammar point(s) to review, or deliberately skipping them.

### Content requirements

1. Human editorial review is required for every published explanation,
   translation, distractor, contrast, and answer explanation.
2. Each point must include: Japanese pattern, English gloss, connection rule,
   meaning/use, register, affirmative/negative restrictions where relevant,
   two natural examples, translations, furigana, and a source/revision record.
3. Each point needs one of: a prerequisite, a contrast, or an explicit
   `standalone` editorial classification. Do not leave isolated content
   accidentally unconnected.
4. Examples must demonstrate the target pattern rather than merely contain it.
   They must not introduce more than two unintroduced grammar patterns for the
   intended level unless explicitly annotated.
5. Do not make literal English translations masquerade as natural English.
   Show literal nuance only when it teaches a meaningful distinction.
6. Do not use generated examples, translations, or answer keys in production
   without review and provenance.

### UX, accessibility, and reliability requirements

1. The next learner action is visible above the fold: resume, start the next
   track, or review due grammar.
2. All practice works with mouse, touch, keyboard, and screen reader. Touch
   targets are at least 44 × 44px.
3. Japanese strings use `lang="ja"`; furigana uses semantic `<ruby>` markup;
   audio never replaces readable text.
4. Correct/incorrect states use text and icons as well as color.
5. The flow works at 200% zoom, with reduced motion, high contrast, slow
   network, no audio, and no configured LLM provider.
6. Server actions verify authentication and ownership. A learner may only read
   or mutate their own review state, notes, attempts, and bookmarks.
7. A page must have an informative empty/loading/error state. Never fail into
   a blank study screen.
8. The app records only product events needed to improve learning; do not log
   typed free-form answers by default.

## 3. Information architecture

### Grammar home: `/grammar`

1. **Resume card**: the next unfinished lesson, practice set, or due grammar
   review. It includes title, estimated time, and a single CTA.
2. **Level selector**: N5 through N1, with the learner's target level and
   visible progress. Default to their current/target level, not all levels.
3. **Concept tracks**: cards for the selected level, in recommended order.
4. **Weak areas**: at most three patterns or contrast sets with a direct
   `Practise` CTA. Hide this section until enough evidence exists.
5. **Reference browser**: level, category, form, register, learning state, and
   text search. This retains the existing catalogue use case.

### Grammar track page

Each track has a short outcome statement, prerequisite summary, ordered
lessons, completion state, expected duration, and a final mixed review. It
must clearly distinguish `Not started`, `Learning`, `Ready to review`, and
`Retained`.

### Grammar point page

The page must present the following in this exact instructional order:

1. Pattern and one-sentence learner-friendly meaning.
2. Formation / connection rules, with linked forms where applicable.
3. Meaning and use, including register and restrictions.
4. Two or more examples: Japanese, furigana, controlled translation, optional
   audio, and a translation reveal control.
5. Contrast/prerequisite card(s).
6. A short check-for-understanding.
7. `Add to review` / current mastery state and `Ask the tutor` actions.
8. Related next steps, notes, and source/revision information.

### Required grammar taxonomy

Use controlled tags. A point has one primary category and zero or more
secondary categories:

- Sentence structure and particles
- Nouns, copulas, and adjectives
- Verb conjugation and voice
- Tense, aspect, and state
- Requests, permission, prohibition, and obligation
- Ability, intention, attempt, change, and habit
- Comparison, degree, quantity, and limitation
- Conditions, cause, purpose, and consequence
- Quotation, thought, hearsay, and appearance
- Clause connection and discourse
- Formal, written, honorific, and advanced nuance

Additional controlled tags: `plain`, `polite`, `casual`, `formal`, `written`,
`spoken`, `positive`, `negative`, `past`, `condition`, `transitive`,
`intransitive`, `common-confusion`, and `exam-useful`.

## 4. Curriculum scope and exit standards

These are product curriculum requirements, not a claim of an official JLPT
grammar syllabus. Current imported coverage is 33 N5, 71 N4, 125 N3, 134 N2,
and 124 N1 points. Editorial review must reconcile the final published count
and record why a point is included, merged, or excluded.

### N5 — build usable sentence foundations

**Learner outcome:** understand and make short polite everyday sentences about
identity, things, routines, existence, location, basic preference, and simple
requests.

| Ordered section | Required coverage | Required contrast / assessment |
| --- | --- | --- |
| 1. Sentence frame | `は`, `が`, `です`, questions, `も`, `の` | topic vs subject; statement vs question |
| 2. Core particles | `を`, `に`, `で`, `へ`, `と`, `から`, `まで` | action location `で` vs existence/destination `に`; `に` vs `へ` |
| 3. Nouns and adjectives | noun/copula forms; い and な adjective forms; demonstratives | い vs な adjectives; polite present/past/negative |
| 4. Verbs and time | dictionary/ます forms; present/future vs past; negative; frequencies | habitual present vs future intent; ません vs ない |
| 5. Existence and movement | あります/います; location; giving simple direction | animate vs inanimate; `に`/`で` |
| 6. て-form essentials | formation, sequencing, requests, progressive state, permission/prohibition | `ている` action vs result; `てもいい` vs `てはいけない` |
| 7. Everyday comparison and preference | 好き, ほしい, たい, comparison, counts/basic quantity | desire of self vs another person; comparison forms |
| 8. N5 mixed application | travel, shopping, home, routine, introductions | 12–16 mixed questions and one guided sentence build |

**N5 strict exit requirements**

- Every point has two examples and at least one practice item; all core
  particles and て-form points have four or more items.
- Every learner completes a minimum 20-item mixed diagnostic with 80% overall
  and no unresolved critical contrast (`は/が`, `に/で`, `ある/いる`,
  `てもいい/てはいけない`).
- A learner can add all taught points to SRS and receives correct grammar cards
  in the general review queue.

### N4 — turn sentences into connected everyday speech

**Learner outcome:** describe experiences, plans, changes, ability, reasons,
conditions, and interpersonal actions in ordinary polite and plain Japanese.

| Ordered section | Required coverage | Required contrast / assessment |
| --- | --- | --- |
| 1. Plain-form control | plain verb/adjective/noun forms; short forms | polite vs plain register; noun/な-adjective plain forms |
| 2. Verb capability and intent | potential, volitional, invitation, attempt, purpose | potential vs ability vocabulary; volitional vs `〜たい` |
| 3. Conditions | `たら`, `なら`, `ば`, `と` basics | four-way condition choice in contextual prompts |
| 4. Time and experience | `たことがある`, `たり`, `ながら`, `ところ`, `ている` extensions | experience vs completed event; simultaneous vs sequence |
| 5. Change and habit | `ようになる`, `ようにする`, `ていく`, `てくる` | intentional effort vs resulting change |
| 6. Giving, receiving, and requests | あげる/くれる/もらう; てあげる/くれる/もらう | viewpoint and beneficiary; polite request choices |
| 7. Explanation and reason | `から`, `ので`, `んです`, basic quotation | `から` vs `ので`; explanation vs assertion |
| 8. N4 mixed application | plans, instructions, experiences, workplace/school conversations | 20–24 mixed questions and two guided production items |

**N4 strict exit requirements**

- Each condition pattern has contextual discrimination practice, not a
  memorisation-only card.
- Giving/receiving contains named speaker/listener perspective cues in every
  exercise.
- The exit assessment requires 80% overall and 75% in each critical family:
  conditions, change/habit, and giving/receiving.

### N3 — connect ideas and communicate nuance

**Learner outcome:** follow and produce connected conversation and common media
language; express purpose, probability, hearsay, reasons, change, contrast,
and social nuance with increasing naturalness.

| Ordered section | Required coverage | Required contrast / assessment |
| --- | --- | --- |
| 1. Clause linking | contrast, addition, sequence, reason, concession | `のに`, `ても`, `ながら`, `一方で` in context |
| 2. Purpose and result | `ために`, `ように`, `ようにする`, result/change patterns | controllable action vs non-volitional result |
| 3. Modality and probability | `らしい`, `ようだ`, `みたい`, `はず`, `べき`, `かもしれない` | hearsay vs inference vs appearance vs expectation |
| 4. Quoting and reported information | `そうだ`, `という`, `とのこと`, indirect questions | hearsay `そうだ` vs appearance `そう`; quotation scope |
| 5. Limits, degree, and emphasis | `ばかり`, `しか`, `ほど`, `さえ`, `こそ`, `わけ` families | affirmative/negative restrictions; degree comparisons |
| 6. State, completion, and tendency | `てしまう`, `ておく`, `てある`, `がち`, `気味`, `ようとする` | intentional preparation vs resultant state |
| 7. Social and conversational stance | softening, obligation, advice, permission, indirectness | direct vs natural social register |
| 8. N3 mixed application | notices, conversations, short opinion texts, news-like reports | 24–30 mixed questions and a contrast-set review |

**N3 strict exit requirements**

- Every modality point has a source-of-information label: direct observation,
  inference, hearsay, expectation, or judgment.
- Every contrast pair has at least two minimal-pair examples.
- The exit assessment has a separate 80% modality/quotation section and uses
  natural contexts rather than isolated blanks only.

### N2 — operate in formal, abstract, and professional contexts

**Learner outcome:** understand and use upper-intermediate grammar in formal
writing, workplace communication, reports, explanations, and nuanced argument.

| Ordered section | Required coverage | Required contrast / assessment |
| --- | --- | --- |
| 1. Formal connection | formal cause, contrast, addition, qualification, consequence | casual-to-formal rewrite; reason/contrast precision |
| 2. Conditions and inevitability | complex condition, necessity, impossibility, inevitability | `ものなら`, `限り`, `以上`, `限りでは` families in context |
| 3. Degree, scope, and limitation | extent, bounds, exception, emphasis, approximation | `にすぎない`, `わけではない`, `どころか`, `ばかりか` |
| 4. Evaluation and stance | expectation, criticism, regret, desirability, decision | speaker judgment vs reported fact |
| 5. Change, process, and causation | ongoing change, outcome, preparation, institutional process | agentive/non-agentive and causal framing |
| 6. Formal reporting and documentation | nominalisation, written expressions, report style | spoken vs written suitability |
| 7. Honorific and professional appropriateness | standard workplace forms and register selection | respectful vs humble vs neutral choice |
| 8. N2 mixed application | emails, announcements, reports, editorial excerpts | 30–36 items plus register-rewrite tasks |

**N2 strict exit requirements**

- Every formal point labels where it is appropriate: conversation, business
  email, report, announcement, academic/professional writing, or literary use.
- Exercises include incorrect-register distractors; grammatical-but-inappropriate
  wording must be explained as such.
- The exit assessment includes a minimum 30% register/context selection, not
  just grammatical form selection.

### N1 — interpret and choose precise advanced expression

**Learner outcome:** accurately interpret dense written Japanese and select
precise, appropriately formal language for argument, commentary, professional,
and literary contexts. N1 is mastery of distinctions, not a larger flashcard set.

| Ordered section | Required coverage | Required contrast / assessment |
| --- | --- | --- |
| 1. Advanced logical structure | concession, conclusion, qualification, counterexpectation | fine difference in author stance and logical force |
| 2. Limits, inevitability, and evaluation | advanced bound, impossibility, criticism, inevitability | near-synonym matrix with register and strength |
| 3. Formal and written constructions | fixed written forms, nominal constructions, formal connectors | editorial, academic, and official-document contexts |
| 4. Viewpoint, attribution, and rhetoric | attribution, framing, inference, distancing, emphasis | fact vs author stance vs rhetorical framing |
| 5. Advanced change and consequence | causation, progression, outcome, contingency | agent, time course, and inevitability distinctions |
| 6. Literary, idiomatic, and set expressions | high-frequency exam/reality-relevant expressions only | literal meaning vs pragmatic effect; label rarity |
| 7. Precision workshops | sets of 3–6 easily confused patterns | comparison table, minimal pairs, contextual selection |
| 8. N1 mixed application | editorials, contracts/notices, essays, advanced dialogue | 36–40 items and passage-based grammar interpretation |

**N1 strict exit requirements**

- Every advanced pattern declares frequency and register. Rare/literary forms
  cannot be presented as normal conversational replacements.
- Every near-synonym workshop contains a decision rule, a contrast matrix, and
  at least three context-selection questions.
- The exit assessment must include passage interpretation, author-intent, and
  register appropriateness. Isolated cloze questions may be no more than 50%.

## 5. Grammar point content contract

Do not publish a grammar record unless it satisfies this contract.

```ts
type PublishedGrammarPoint = {
  slug: string;
  title: string;                 // Japanese pattern
  jlpt: "N5" | "N4" | "N3" | "N2" | "N1";
  primaryCategory: string;
  tags: string[];
  summary: string;               // one clear English sentence
  structure: string;             // formation / connection
  explanation: string;           // meaning, nuance, use
  register: "neutral" | "casual" | "polite" | "formal" | "written" | "literary";
  restrictions: string[];        // attachment, semantic and use limits
  usageNotes?: string;
  commonMistakes?: string;
  examples: Array<{
    japanese: string;
    furigana: string;
    english: string;
    audioUrl?: string;
    targetSpan?: string;
  }>;
  relationships: Array<{
    targetSlug: string;
    kind: "PREREQUISITE" | "CONTRAST" | "SIMILAR";
    note: string;
  }>;
  practice: { recognition: number; guidedProduction: number; contrast?: number };
  provenance: { source: string; reviewedBy: string; revisedAt: string };
};
```

Minimum: two examples, two recognition items, one guided-production item, and
one answer explanation. Core particles, conditions, modality, giving/receiving,
and contrast-heavy advanced points require at least four practice items.

## 6. Data and implementation requirements

### Database changes

Retain `Grammar`, `GrammarRelation`, `GrammarTag`, `ExampleSentence`, and
`ReviewItem`. Add only what the current schema cannot represent cleanly:

1. `Grammar` metadata: `register`, `restrictions`, `editorialStatus`,
   `sourceUrl`, `reviewedAt`, and optionally `frequencyBand`.
2. `GrammarRelation`: add a required `note`; enforce direction conventions in
   seed validation. A prerequisite relation means **source requires target**.
3. Link generic `Exercise` to `Grammar` with nullable `grammarId`, or create a
   first-class `GrammarPracticeItem` only if generic exercises cannot model
   answer types without opaque JSON.
4. Add `GrammarAttempt` (user, grammar point, exercise/question, correctness,
   response type, timestamp). Store aggregate evidence, not typed prose.
5. Keep `ReviewItem.grammarId`; add the missing grammar join in review queries.
6. Use the existing `Tag`/`GrammarTag` models for taxonomy; do not create a
   parallel ad-hoc string taxonomy.

### Application changes

- Create `components/grammar/` for `GrammarDashboard`, `GrammarTrack`,
  `GrammarPractice`, `GrammarComparison`, `GrammarReviewButton`, and
  `GrammarProgress`.
- Extend `listGrammar` and grammar-detail queries with tags, relationships,
  examples, learner review state, and mastery.
- Add server actions for adding/removing grammar review items and submitting
  objective practice attempts.
- Update `getDueReviewCards` to include `grammar`; grammar card front = pattern,
  back = meaning + formation + a concise example. Do not emit a fallback `—`.
- Replace dynamic grammar lessons that group points in arbitrary six-item chunks
  with editorially defined tracks and lesson ordering.
- Use the existing tutor as optional support only. The lesson must still teach
  fully if the tutor is unavailable.

### Required test coverage

- Unit: relation-direction validator, taxonomy validator, grammar review-card
  mapper, add-to-review idempotency, progress-state calculation.
- Integration: authenticated learner can learn, practise, save, review, and see
  updated mastery; unauthenticated mutation fails safely.
- Content lint: no published point missing required fields; no empty translated
  example; all relationship targets resolve; all exercise answers have feedback.
- UI: keyboard-only practice, reduced-motion mode, empty/error states, 200%
  zoom, mobile width, and screen-reader semantics.
- Regression: existing vocabulary/kanji review cards retain their correct front
  and back after grammar support is introduced.

## 7. Delivery plan and release gates

### Release 0 — Editorial foundation

Deliver taxonomy, relationship direction rules, data validation, content audit,
and an editorially sequenced N5 track. Do not build advanced UI over incomplete
content.

**Gate:** 100% of N5 meets the content contract; all published points validate.

### Release 1 — Complete N5 learner loop

Deliver the grammar dashboard, N5 track page, improved point page, objective
practice, grammar SRS add/review, and N5 progress.

**Gate:** a new learner can complete one N5 track end-to-end without an LLM;
all critical N5 contrasts work; no grammar review card renders incorrectly.

### Release 2 — N4 and N3

Deliver sequenced tracks, contrast practice, mixed assessments, weak-area
recommendations, and N4/N3 content completion.

**Gate:** all N4/N3 points meet the contract; failed contrasts produce a
specific recommended repair activity.

### Release 3 — N2 and N1

Deliver register-aware content, formal/written context practice, passage-based
assessment, advanced comparison workshops, and final content QA.

**Gate:** all advanced points identify register and frequency; at least half of
N1 assessment items require contextual interpretation rather than a blank.

### Release 4 — Measurement and iteration

Instrument the non-sensitive learning funnel: track started, lesson completed,
practice attempted, contrast missed, added to review, due review completed,
and retained after 7/30 days. Use feature flags for major practice changes.

**Gate:** dashboards report completion and retention by level/track without
capturing personal free text.

## 8. Definition of done

The grammar product is production-ready only when:

- Every published N5–N1 point passes the content contract and content linter.
- Every learner can resume, browse, learn, practise, review, and recover from
  mistakes without depending on the tutor.
- Grammar reviews are fully functional in the shared review queue.
- Progress represents evidence of learning, not merely page views.
- Critical contrast sets are measurable and generate targeted repair work.
- All supported accessibility requirements are manually verified.
- Database migrations, seed/import, validation, tests, analytics, and rollback
  notes are reviewed before production deployment.

## 9. Master implementation prompt

Copy the following prompt into an implementation task. Replace bracketed values
only when deliberately changing scope.

```text
You are implementing the production Grammar Learning System for the Nihongo
Next.js + Prisma application. Treat docs/GRAMMAR_PRODUCT_SPEC.md as the source
of truth. Read it fully before editing. Also inspect the current schema,
grammar pages, content queries, seed/import paths, review actions, review
session, curriculum code, design-system accessibility guidance, and existing
tests before proposing or making changes.

Objective
Build [RELEASE NAME: default Release 1 — Complete N5 learner loop] without
breaking vocabulary, kanji, reading, listening, tutor, or shared review flows.
The grammar experience must support the learner journey: resume → learn a
sequenced concept track → understand formation and contrasts → complete
objective practice with explanations → add grammar to spaced repetition → see
correct grammar review cards and progress.

Hard requirements
1. Do not treat grammar as a flat list. Preserve `/grammar` search/reference
   mode, but add a guided dashboard/track path.
2. Use the existing content graph. Reuse Grammar, GrammarRelation, Tag,
   GrammarTag, ExampleSentence, ReviewItem, Course/Unit/Lesson/Exercise where
   appropriate. Do not duplicate taxonomy or create opaque JSON when relational
   data is more appropriate.
3. A prerequisite relation means the source grammar point requires the target
   first. Validate this convention and correct any inverted editorial data.
4. Add grammar to SRS idempotently, with authentication and ownership checks.
   Extend due-review queries so grammar cards never display a placeholder.
5. Teach without an LLM. Tutor actions are optional help, never required
   content or grading infrastructure.
6. Use only objective, explainable exercise types in this release: multiple
   choice, cloze with controlled choices, matching, and guided sentence order.
   Do not pretend free-form Japanese evaluation is reliable.
7. Every answer, including wrong distractors, must receive useful feedback.
8. Meet the repository accessibility requirements: semantic Japanese markup,
   keyboard operation, visible focus, 44px touch targets, color-independent
   status, reduced motion, high contrast, 200% zoom, and usable no-audio mode.
9. Preserve existing design tokens and server-component/client-component
   boundaries. Do not introduce a client-side data-fetching layer unless there
   is a demonstrated need.
10. Do not fabricate editorial facts. If a required point lacks reviewed
    English explanation, translation, contrast, or practice data, surface it
    through content validation rather than inventing production content.

Required deliverables
- Prisma migration(s), if needed, with indexes and rollback notes.
- Seed/import changes that build the N5 taxonomy, ordered tracks, relationships,
  examples, and practice content from reviewed data.
- A content-validation command/test that fails for missing required grammar
  fields, unresolved relations, empty translations, or answer feedback gaps.
- Grammar dashboard, track, point-page practice, comparison, progress, and
  add-to-review UI for the scoped release.
- Server actions and queries for learner-specific grammar status, practice
  attempts, and SRS support.
- Review-session support that correctly presents grammar pattern, answer,
  formation, and concise example without regressing other item types.
- Unit, integration, and UI/accessibility tests described by the specification.
- A concise implementation summary listing migrations, changed files, tests
  run, known editorial gaps, and deployment/seed steps.

Implementation process
1. Inspect current code and write a short implementation checklist mapped to
   existing files. Identify schema/content ambiguity before editing.
2. Make the smallest coherent schema and query changes. Use `apply_patch` for
   edits; do not overwrite unrelated user work.
3. Implement the vertical slice completely for N5 before generalising to N4–N1.
4. Write or update tests alongside each behavior. Run typecheck and the relevant
   test suite; fix failures caused by your changes.
5. Check empty, loading, error, unauthenticated, keyboard, and reduced-motion
   states manually or with existing test tooling.
6. Do not claim completion until the N5 learner loop works end-to-end and every
   required verification command has passed.

Release-specific scope
[PASTE EXACT RELEASE SCOPE HERE. Default: Release 1 from the specification.]

Acceptance criteria
[PASTE THE APPLICABLE RELEASE GATE HERE. Default: Release 1 gate.]
```
