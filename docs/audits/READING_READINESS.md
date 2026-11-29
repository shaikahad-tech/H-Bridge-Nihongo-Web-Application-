# Reading readiness audit

23 November 2026

The application has 144 authored passages and 267 questions. All are available locally as drafts. The current material does not establish complete exam preparation. Reading alone cannot establish a whole-JLPT pass, which also depends on language knowledge and listening.

| Level | Passages | Questions | Structurally complete mock sets |
|---|---:|---:|---:|
| N5 | 18 | 22 | 4 |
| N4 | 22 | 34 | 4 |
| N3 | 34 | 66 | 4 |
| N2 | 35 | 65 | 3 |
| N1 | 35 | 80 | 3 |

The official format matrix is covered. N5 and N4 include short, mid-length and information retrieval. N3 adds long passages. N2 includes integrated and thematic comprehension. N1 includes all six formats. Question counts and timing vary by level. The application's reading timer is a practice allocation within the shared language-knowledge section. [Official test composition](https://www.jlpt.jp/e/guideline/testsections.html)

## Corrections applied

- Imported ten previously unimported independent practice passages, two per level, with ten questions and their explanations.
- Reserved available, untaken mock texts from the dashboard's suggested study sequence.
- Kept next/previous navigation within the current practice collection or mock set, avoiding an automatic transition from independent practice into a held-out mock.
- Updated the provenance test to recognise the existing explicit original-practice attribution.
- Added a release check requiring independent practice in every required reading format.
- Added JSON output to the validator and saved the complete release findings in reading-readiness.json.

## Strict acceptance criteria

The structural validator must report zero errors for text lengths, supported formats, question counts, four distinct options, one correct answer, option feedback, evidence anchors, annotations, tables, duplicate text and mock composition.

Every format must have independent practice outside the mock sets. Currently only short passages meet that criterion. Sixteen level/format combinations lack independent practice. At least one passage per format is a minimum structural gate, and cannot establish adequate breadth by itself.

A Japanese-language editor must review every passage and question for natural wording, level suitability, a uniquely defensible answer, accurate translation, valid evidence and plausible distractors. Every current passage is unsigned. Automated contract checks cannot certify these linguistic judgements.

The 159 original warnings comprise 107 vocabulary-list mismatches, 37 pronunciation checks, 14 unresolved tokenisation warnings and one kanji-density warning. These counts are findings, not counts of proven linguistic errors. For example, tokenisation can mistake a name for an unknown word, and a morphological analyser can choose a different legitimate reading. Each warning needs a recorded decision against its passage.

Assessment must use unseen texts and report whether a learner has previously studied them. Repeated attempts must remain distinguishable from first attempts. Scores must not be converted into JLPT scaled scores or a guaranteed pass. An outcome claim requires independent assessment and learner-performance evidence.

## Verification and scope

The reading test suite passed 126 tests, with 34 database integration tests skipped because a dedicated test database was not configured. TypeScript checking passed. Source counts were compared with the live database and the missing ten passages were imported through the existing importer.

All passages received automated structural validation. This audit has not completed a human-equivalent linguistic review of all 267 questions. Full passage-by-passage review and independent practice for the sixteen missing level/format combinations remain necessary before the requested complete-preparation claim can be made.

## Follow-up implementation

Added sixteen original independent practice passages, one for each previously missing level/format combination, and thirty-one questions. All required formats now have practice outside mock sets. The live total is 160 passages and 298 questions. New passages have answer explanations, feedback on all four options, evidence anchors, annotated Japanese and English support. They remain explicitly labelled AI drafts.

The new content passed structural validation, including length bands, unique answer keys, proof positions, paired-text evidence, table structure and vocabulary glossary requirements. A contextual reading error introduced by the annotation tool was corrected from 十分（じゅうぶん）to 10分（ぷん）where the text means ten minutes.

A separate PostgreSQL test database was created and the complete reading suite executed. All 160 tests passed, including all database integration and page integration tests. The corpus test was corrected to distinguish mock passages signed by its test-only ledger from independent drafts. TypeScript checking also passed.

The warning count is now 185 after adding the new material. These remain visible in reading-readiness.json. The sixteen missing-format errors have been resolved. All 160 editorial sign-offs remain pending. Structural checks and successful software tests do not establish language accuracy or sufficient exam-preparation depth. The newly added higher-level questions and English support require further editorial scrutiny, including distractor difficulty and translation completeness. The release gate remains closed.
