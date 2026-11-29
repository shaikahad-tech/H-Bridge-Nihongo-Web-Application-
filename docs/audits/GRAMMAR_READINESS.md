# H-Bridge grammar readiness audit

22 November 2026 · Local application and Docker database

**Release decision — hold the claim of complete N5–N1 preparation at every level.** H-Bridge has 655 published grammar records. N5 has a structured practice programme. The higher levels have substantial reference catalogues but much narrower guided practice. No level has evidence here that learners who finish it reliably meet the JLPT standard.

The JLPT organisers do not publish an exhaustive current grammar-point list. They describe the abilities and question types tested. Grammar is one part of an exam that also tests vocabulary, reading and listening. Treat coverage of an independently defined curriculum and demonstrated exam readiness as separate claims. [Official FAQ](https://www.jlpt.jp/e/faq/index.html) · [Official test composition](https://www.jlpt.jp/e/guideline/testsections.html)

## What learners have today

| Level | Published points | Points without linked sentence examples | Missing usage notes | Missing common-mistake notes | Guided practice found |
|---|---:|---:|---:|---:|---|
| N5 | 93 | 24 | 78 | 34 | 69 editorial points across 8 tracks |
| N4 | 140 | 140 | 71 | 104 | 6 units covering 20 selected patterns |
| N3 | 125 | 125 | 0 | 0 | 4 units covering 15 selected patterns |
| N2 | 142 | 142 | 0 | 0 | 4 units covering 13 selected patterns |
| N1 | 155 | 155 | 0 | 0 | 4 units covering 13 selected patterns |

All 655 records have explanations. The examples column counts records with zero linked examples in the database. Some explanations and separate study guides contain examples in prose. A filled field establishes presence only. It does not establish accuracy, appropriate difficulty or sufficient practice. The database records no named reviewer on any point.

The N5 material includes 284 point-specific exercises (117 cloze, 105 multiple choice, 60 ordering and 2 matching), 16 mixed exercises and 24 diagnostic items. The existing audit flags 69 outstanding human reviews and 21 level-classification decisions. Counts of exercises do not establish that a learner can transfer the same grammar to unfamiliar passages. The N4–N1 guides provide one unscored check per unit. Opening the N1 learning page through the browser MCP confirmed that the learner sees the unscored experience.

## Coverage comparison

The comparison used the 945 level-assigned entries in Bunpro's public library and all 655 live H-Bridge titles. It normalised Unicode with NFKC and removed spacing and wave marks. Parenthetical labels, grouped constructions and alternative spellings can still prevent a match. A same-title match also needs sense review, especially for particles. [Bunpro grammar library](https://bunpro.jp/grammar_points)

| Benchmark level | Index entries | Title matches at same level | Matches only at another level | No matching title |
|---|---:|---:|---:|---:|
| N5 | 132 | 15 | 11 | 106 |
| N4 | 185 | 32 | 13 | 140 |
| N3 | 220 | 46 | 25 | 149 |
| N2 | 221 | 53 | 19 | 149 |
| N1 | 187 | 72 | 9 | 106 |

**650 titles need reconciliation.** This figure cannot be used as a missing-lesson count. An editor needs to map each construction and meaning to an existing lesson, an embedded treatment, an alias or a new lesson. Differences in level placement also require judgement because the benchmark is an independent curriculum.

Two specific gaps survived a second search across the stored lesson text and editorial material:

- **に値する** (benchmark N2) expresses being worthy of something, as in 検討に値する提案, “a proposal worth considering.” Teach both noun and verb attachment.
- **に先駆けて** (benchmark N1) expresses doing something ahead of another event or group, as in 全国発売に先駆けて、一部の店舗で販売を始めた, “Sales began in selected stores ahead of the nationwide release.” Contrast the timing with に先立って.

Two N1 records, にあたらない and には当たらない, teach the overlapping “does not warrant” use. Review the examples and link the variants under that meaning before counting them as distinct learning outcomes. Preserve existing links and learner progress during reconciliation.

## What would justify a stronger readiness claim

1. **Reconcile grammar by meaning.** For each level, record each benchmark construction, attachment, sense, variant, corresponding lesson and placement rationale. Include official sample questions as a check on task demands. Have a Japanese-language educator resolve disputed placements and sample connections between adjacent levels. [Official sample questions](https://www.jlpt.jp/e/samples/forlearners.html)
2. **Give each assessed sense a teachable lesson.** Document formation, restrictions and register. Provide natural examples with translations and at least one contrast that changes which answer fits. Prioritise the 586 records without linked examples and the two specific gaps above. Review existing prose examples before adding new ones.
3. **Assess all three official grammar tasks at every level.** Cover form selection, sentence composition and grammar in connected text. Track which senses each item actually tests. Use plausible distractors and explain why they fail in context. Begin with N4–N1, where the guided units cover only a subset of published points. [Official test composition](https://www.jlpt.jp/e/guideline/testsections.html)
4. **Measure transfer to unseen material.** Keep practice items separate from timed assessments. Report results by task type and level, review ambiguous questions with an educator and compare performance with independent practice results before making a readiness claim. A grammar-only score cannot establish whole-exam readiness.

## Audit scope

This audit inventoried every live record, ran the project's grammar audit, inspected editorial packs and guides, compared all live titles against an independent index, and checked selected patterns in the full text. Linguistic accuracy, translation quality and distractor validity still need item-by-item review. No learner-outcome data was evaluated. The companion CSV contains one row per live record for follow-up.

## Remediation verified on 23 November 2026

The local database now contains 657 published points, distributed as N5 93, N4 140, N3 125, N2 143 and N1 156. A database query found zero published points missing linked examples, usage notes or common-mistake notes. The two confirmed gaps, に値する and に先駆けて, have reference pages with original explanations and translated examples.

The reference import now attaches examples and applies corrections from grammar-reference-details.json. Existing translated examples were extracted from reference explanations where the pair could be identified, and additional examples were authored for the remaining entries. These examples retain the reference material's editorial status. N5 notes were added in the existing pack sources and imported through the pack importer. A repeat reference-details import added zero examples.

The N4 かどうか formation and N5 なくてもいい formation were clarified. The two N1 variants にあたらない and には当たらない now link to each other with an explanation of their shared sense. Both existing addresses remain usable.

N4–N1 each have three scored practice questions covering form choice, sentence composition and passage context. Scores are local to the current attempt. These twelve questions provide an initial check and do not establish mastery of the full level.

Verification completed with TypeScript checking, the grammar contract validator, 127 passing grammar tests and a browser check of the N4 correct-answer and retry flows. Eighteen database integration tests were skipped because their dedicated test database was not configured. The new N2 reference page was also verified in the browser.

The original inventory CSV records the audit baseline. Full reconciliation of unmatched benchmark titles, named editorial review, level-placement decisions, comprehensive assessed tracks for N4–N1 and learner-outcome calibration remain outstanding. The release decision at the beginning of this report continues to apply.
