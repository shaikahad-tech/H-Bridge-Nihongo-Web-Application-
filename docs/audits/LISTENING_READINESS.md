# Listening readiness audit

The local listening curriculum contains 189 exercises and 205 questions. Each level has at least eight exercises in every required question type, including a new quick-response exercise at each level. The counts below measure content inventory. [Official JLPT test composition](https://www.jlpt.jp/e/guideline/testsections.html)

| Level | Exercises | Questions | Required question types |
|---|---:|---:|---:|
| N5 | 33 | 33 | 4 |
| N4 | 33 | 33 | 4 |
| N3 | 41 | 41 | 5 |
| N2 | 41 | 49 | 5 |
| N1 | 41 | 49 | 5 |

The stored questions have unique options, valid answer keys, Japanese prompts, English glosses and explanations. The corpus checker validates the level and type matrix, script and question fields, option counts and optional audio availability. The derived kanji-level check found zero violations in the script and option text it scans. Two N5 quick-response lessons reuse one identical spoken line, so those lessons contribute less variety than their count suggests.

Audio-first practice plays the script and relevant spoken prompts. For quick response and verbal expression, learners hear the shuffled choices and select a numbered answer. Transcripts, translations and text for spoken answer choices become available after grading. Learners can also use the regular study controls to replay, slow down and review individual lines. The listening list shows attempted exercise counts and recent scores.

Generated audio uses Japanese neural speech for narration, dialogue, prompts and options. The synthesis input removes reading-aid spaces and the player defaults to normal speed. Generated clips can be checked with `python3 scripts/check-listening-corpus.py --audio`. [Microsoft Japanese voice list](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/language-support)

## Remaining evidence for exam readiness

Editorial review needs to confirm natural phrasing, contextual pronunciation, accurate translations, defensible answer keys and plausible options for each item. Audio also needs listening checks for names, counters, homographs, turn-taking and consistent volume. Multiple supported formats use simplified presentation, including spoken scenarios for verbal expression. Full-length held-out listening sections, independently rated audio, and learner outcome data are still needed for a readiness claim.

## Local verification

The local import contains 189 exercises across N5–N1. The content and kanji checks passed. The browser loaded neural audio and enabled numbered answers after playback. TypeScript and eight focused tests passed, including database grading and shared audio playback tests.

The audio generator produced 394 readable MP3s out of 1,207 required clips before the speech endpoint began timing out. Missing clips use the device's Japanese speech when available. The audio coverage check remains failing by design. The listening library links directly to the JLPT's official full-length workbook recordings. [Official workbook audio](https://www.jlpt.jp/e/samples/sampleindex.html)
