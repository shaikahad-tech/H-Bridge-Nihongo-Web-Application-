# Speaking audit

23 November 2026

All 1,516 speaking exercises are present in the local database. The app meets its own exercise-volume targets at each level. Speaking develops oral communication and supports the reply-selection skills used in JLPT Listening. Quick response occurs at N5–N1 and verbal expression at N5–N3. H-Bridge also offers verbal-expression practice at N2–N1 for communication. The JLPT tests listening, reading and language knowledge. [Official JLPT test composition](https://www.jlpt.jp/e/guideline/testsections.html)

| Level | Exercises | Reviewed |
|---|---:|---:|
| N5 | 314 | 0 |
| N4 | 318 | 0 |
| N3 | 312 | 0 |
| N2 | 286 | 0 |
| N1 | 286 | 0 |

## Changes

- Grouped the page into clear speech, responses in context and independent speaking. Each group links to the relevant exercises and shows attempted counts.
- Paginated the library at 18 exercises per page, with level and exercise type preserved in pagination links. Resume now uses the current level and filter, and the Can-do panel shows goals for the selected level.
- Clarified the distinction between a learner's self-rating on a draft and progress on reviewed material.
- Corrected the reading of 何ばんせん to なんばんせん and improved phrase spacing in seven beginner prompts. The validator now recognises 何とききますか as a valid scenario question. Six corrected exercises were reimported.
- Made speaking audio stop cleanly when switching lines and disabled audio-based tasks when their required lines cannot play. Browser voice fallback uses normal speed and omits reading-aid spaces.

## Verification and open findings

The structural validator passed. The release validator still reports 1,516 missing editorial approvals. It reports 1,454 warnings, consisting of 935 vocabulary-list flags, 302 tokenisation flags and 217 readings to check. These need passage-level review. Independent evaluation should cover pronunciation, phrasing, register, translations and the answer explanations. App completion and self-ratings measure practice.

Of 6,052 unique clips in the Speaking model-audio inventory, 140 are present as reused Listening recordings. Read-aloud exercises use the separate Reading audio player. The neural synthesis endpoint timed out on a fresh sample, so the remaining lines use device audio when available. The generator installs completed clips atomically and stops after repeated failures while preserving existing audio.

The Speaking suite passed 168 tests against a scratch database. Browser verification confirmed the practice groups, N2-only Can-do goals, and navigation to page 2 of the filtered library.
