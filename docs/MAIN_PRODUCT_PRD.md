# H-Bridge Main Product — Product Requirements & Enterprise Delivery Blueprint

**Status:** Proposed main-product specification  
**Audience:** Product, design, curriculum, engineering, security, operations, and enterprise sales  
**Last updated:** 2026-10-19  
**Primary product:** H-Bridge, an English-supported Japanese learning platform  
**Companion specifications:** `docs/ARCHITECTURE.md`, `docs/GRAMMAR_PRODUCT_SPEC.md`, `docs/SPEAKING_AUDIT_AND_SPEC.md`, `docs/READING_AUDIT_AND_SPEC.md`, and `docs/CONTENT_PIPELINE.md`

---

## 1. Executive decision

H-Bridge will be a **guided Japanese-learning product**, not a dictionary, a collection of isolated flashcards, or a generic AI chat application. A learner progresses through short, story-based episodes, practices the language in both directions, speaks with a responsive character, receives precise feedback, and retains the language through spaced repetition.

The main learning loop is:

```text
Choose goal / resume
  → learn English-supported meaning in context
  → understand Japanese form and usage
  → recognise it in Japanese
  → produce Japanese from an English cue or situation
  → speak, compare, and improve
  → review on a schedule
  → enter the next episode with the same characters and stronger language
```

### Product promise

> “I can understand what Japanese means, choose the right Japanese for a real situation, say it aloud, and remember it when I need it.”

### Important scope decision

This document interprets “English to English and English to Japanese” as:

1. **English-supported comprehension:** a learner first receives a clear English explanation, situation, and natural meaning; English is never presented as a word-for-word replacement for Japanese.
2. **English-to-Japanese production:** a learner is prompted with an English intent or real-world situation and must choose, build, type, or say Japanese.
3. **Japanese-to-English comprehension:** used selectively to check meaning, especially at beginner levels.

H-Bridge is **not** an English-learning product in this release. If English learning for Japanese speakers becomes a product line, it must use a separate curriculum and language-pair configuration rather than overloading this one.

---

## 2. Current MVP: what exists and what must change

The current codebase is a strong learning-system MVP:

- Next.js App Router, TypeScript, Prisma, and PostgreSQL.
- Content graph for kana, kanji, vocabulary, grammar, sentences, reading, listening, review, tutor conversations, and speaking items.
- A spaced-repetition engine and shared review queue.
- Grammar, reading, listening, and speaking content contracts/importers/validators.
- Speaking exercise players, local recording, optional browser recognition, shadowing, role-play, pronunciation, and generated audio support.
- An optional text tutor with a deterministic fallback and an Anthropic provider.

It is **not yet a production enterprise product**. The following are release blockers, not polish:

| Area | Current MVP state | Required main-product state |
| --- | --- | --- |
| Identity | Demo-user seam exists | Real account lifecycle, sessions, MFA options, SSO, role/tenant enforcement |
| Content | Rich authored data, many items awaiting editorial sign-off | Versioned, reviewed, published content with ownership and rollback |
| Voice character | Speaking is task-based; tutor is text-first | Low-latency, grounded voice conversation with explicit character/episode state |
| Episodes | Speaking role-plays and content exist but no top-level episode product model | Episode, scene, character, objective, branch, rewards, mastery, release workflow |
| Audio | Browser voice and optional generated MP3s | Versioned audio asset pipeline, CDN delivery, quality checks, consent-aware recording policy |
| Enterprise | Role enum and audit structures exist | Multi-tenant organisations, seats, SAML/OIDC SSO, SCIM, admin controls, reporting |
| Operations | Local Postgres and scripts | Managed environments, queues, observability, backups, incident response, release controls |

This document defines the target without requiring a premature microservice rewrite. The correct path is a **modular monolith first**, with clean boundaries that can later be extracted.

---

## 3. Product goals, non-goals, and success measures

### 3.1 Goals

1. Help English-speaking learners progress from beginner Japanese toward practical conversation and JLPT-aligned literacy.
2. Make Japanese production habitual: learners should repeatedly move from intent in English to Japanese output.
3. Use recurring characters and episodes to make practice meaningful and contextual rather than purely mechanical.
4. Give learners a safe, responsive voice interaction without pretending speech recognition or AI feedback is perfectly accurate.
5. Give schools and employers a secure way to manage learners, curate paths, and understand aggregate progress.
6. Preserve learner privacy, especially around voice data.

### 3.2 Non-goals for the first main-product release

- Claiming that the JLPT has a speaking test. It does not; speaking supports real-world ability and tested listening/grammar transfer.
- Fully autonomous, open-ended AI assessment of pronunciation, fluency, or grammar as a sole pass/fail authority.
- Storing raw learner audio by default.
- Building a separate native mobile app before the responsive web product and offline web foundations are reliable.
- Shipping AI-authored educational content as reviewed truth.
- Supporting every enterprise integration on day one; launch with standards-based SSO and a small, explicit admin surface.

### 3.3 North-star and guardrail metrics

| Type | Metric | Definition | Initial target |
| --- | --- | --- | --- |
| North star | Meaningful learning days | A day with a completed lesson, episode scene, or ≥5 reviewed cards | Measure before optimizing |
| Activation | First-learning success | New learner completes onboarding + one study task + one review action in 24 hours | ≥60% |
| Learning | Production completion | Learners who complete an English/situation → Japanese production activity | Track by level/type |
| Retention | Week-4 learner retention | Activated learners active in week 4 | Establish baseline, then improve |
| Quality | SRS persistence success | Review/attempt writes confirmed by server | 99.9%+ |
| Voice | Voice session completion | Character sessions ending normally, excluding explicit exits | Track by device/network |
| Content | Reviewed content coverage | Publishable items with current editorial sign-off | 100% of exposed scored content |
| Safety | Raw-audio retention compliance | Audio objects deleted according to consent/retention policy | 100% |
| Enterprise | Tenant isolation failures | Cross-tenant data reads/writes | 0 |

No learner-facing streak, XP, or leaderboard should become a target that creates pressure. Motivation must support learning, not manipulate it.

---

## 4. Users, jobs, and roles

### 4.1 Learner personas

| Persona | Primary job | Product need |
| --- | --- | --- |
| Curious beginner | Start speaking simple Japanese without being overwhelmed | Clear English explanation, kana support, tiny wins, safe pacing |
| JLPT-focused learner | Build reliable grammar, vocabulary, reading, and listening skill | Level sequence, evidence-based progress, exam-shaped practice |
| Relocating professional | Handle daily life and workplace interactions | Situational episodes, register, role-plays, speaking confidence |
| Heritage/intermediate learner | Close specific gaps and become natural | Diagnostic, adaptive paths, nuanced feedback, broader context |
| Teacher/coach | Assign a pathway and intervene where a learner is stuck | Cohort view, assignments, privacy-aware evidence |
| Organisation admin | Provision users, control access, prove value | SSO/SCIM, role control, aggregated reporting, audit logs |
| Editor | Safely create and release trustworthy learning material | Draft/review/publish workflow, provenance, preview, rollback |

### 4.2 Roles and permissions

| Role | Scope | Core permissions |
| --- | --- | --- |
| Learner | Own account | Learn, review, manage privacy, view own progress |
| Coach | Assigned organisation/cohorts | View aggregate and assigned-learner progress; assign content; no raw audio by default |
| Content editor | Global or organisation content space | Draft, review, preview, submit release requests |
| Content publisher | Global content space | Approve/release/rollback content; must be separate from author for controlled content |
| Organisation admin | One tenant | Seats, members, SSO configuration, cohorts, reports, retention policies |
| Support agent | Explicitly approved support context | Limited diagnostic access, audited, time-bound impersonation only if enabled |
| Platform admin | Platform-wide | Operational access under just-in-time controls and audit logs |

The existing `LEARNER`, `EDITOR`, and `ADMIN` roles must evolve into **role + scoped membership**, not global role alone.

---

## 5. Product experience

### 5.1 Information architecture

```text
Public
├── Landing
├── Pricing / organisation inquiry
├── Sign up / sign in / SSO
└── Legal: privacy, terms, cookies, accessibility

Authenticated learner
├── Home (one next action)
├── Learn
│   ├── Episodes
│   ├── Skills: Kana, Vocabulary, Grammar, Reading, Listening, Speaking, Writing
│   └── Library / lookup
├── Review
├── Character conversation
├── Progress
├── Profile & learning preferences
└── Help / report an issue

Organisation workspace
├── Overview
├── Learners and cohorts
├── Assignments / learning paths
├── Reports
├── Content catalogue (if permitted)
├── SSO / SCIM / domain controls
├── Audit log
└── Billing / seats

Editorial workspace
├── Content draft
├── Review queue
├── Audio jobs and quality checks
├── Episode builder
├── Preview
└── Release history / rollback
```

### 5.2 Learner home

The home page must give one clear next action above the fold:

1. Due review, if it is short and meaningful.
2. Resume an unfinished episode scene or skill lesson.
3. Start the recommended next episode.
4. Take a diagnostic if path selection is unresolved.

It also shows:

- a calm daily plan in minutes, editable by the learner;
- current level, objective, and progress explanation;
- active episode/character;
- recent wins based on real evidence, not hollow gamification;
- optional practice shortcuts; and
- a clear offline/audio/permission state where relevant.

### 5.3 Learning directions and answer modes

Every concept identifies a **learning direction** and **evidence type**.

| Direction | Example | Purpose |
| --- | --- | --- |
| Japanese → English | `駅` → “station” | Fast beginner meaning check |
| English → Japanese recognition | “Which line politely asks for help?” | Select contextually correct Japanese |
| English → Japanese production | “I’d like to reserve a table.” → say/build `予約したいです` | Active recall and usable speech |
| Situation → Japanese | In a station, ask where platform 3 is | Transfer beyond translation |
| Japanese → Japanese | Choose a more natural/polite expression | Nuance at intermediate/advanced levels |

The interface labels whether an answer is a **meaning check**, **model comparison**, **self-rating**, or **scored objective result**. It never implies an LLM or speech engine knows more than it does.

### 5.4 Episodes: the product spine

An episode is a compact, reusable real-world story. It is made of scenes; each scene teaches a small set of language, asks the learner to understand and produce it, and moves a relationship or practical goal forward.

**Example N5 episode: _First week in Tokyo_**

```text
Scene 1: Meet Aoi at the station
  Goal: greet, introduce yourself, ask a simple question
Scene 2: Find the right train
  Goal: destinations, 〜へ / 〜に, asking for help
Scene 3: Order lunch
  Goal: requests, counters, likes/dislikes
Scene 4: Make a plan
  Goal: time, invitations, 〜ませんか / 〜ましょう
Review scene: English cue / situation → speak Japanese naturally
```

An episode must have:

- level and preconditions;
- learning objectives tied to vocabulary, grammar, speaking items, and review cards;
- a setting, practical goal, and named characters;
- scenes, beats, optional safe branches, model variants, and recovery paths;
- English explanation only where pedagogically appropriate;
- Japanese-first dialogue with accessible furigana and translation reveal;
- reviewed audio for all essential dialogue;
- an objective completion definition;
- editorial source/revision/sign-off; and
- a reset/replay mode that does not duplicate learner progress.

Episode branches are **bounded authored branches**, not unbounded LLM plot generation. The character can improvise conversation within a strict capability boundary, but episode completion depends on verified, authored objectives.

### 5.5 Character experience

The character is a learning guide and conversation partner, not a fictional substitute for a human relationship.

Each character profile has:

- name, visual identity, voice, register, approved vocabulary range, and teaching style;
- an explicit persona specification and safety policy;
- allowed episode roles and response intents;
- a language level envelope (for example N5 character output must stay mostly at N5 plus annotated support);
- a session-memory policy; and
- reviewable scripted fallback turns.

#### Character session requirements

1. The learner enters a scene with a stated goal and selectable difficulty.
2. The character opens with an authored or AI-selected, grounded line.
3. The learner can speak, type, choose a response, replay the line, slow audio, reveal a hint, or exit.
4. The system uses the current scene, character card, learner level, and approved content as grounding.
5. The character replies in Japanese first; English help is available but does not replace Japanese.
6. A learner can interrupt playback, pause, or use text-only mode.
7. The system captures only approved session events and consented artifacts.
8. If live AI/voice fails, the scene continues in scripted mode with model answers and audio.

#### Conversation feedback

| Feedback | Availability | Rule |
| --- | --- | --- |
| Model response / acceptable variants | Always | Editorially reviewed |
| Key phrase coverage | Optional STT | “What the system heard,” not an absolute grade |
| Register/goal checklist | Always | Rule/content-based where possible |
| Grammar explanation | When grounded facts exist | Cite/point to content item |
| Pronunciation/pitch guidance | Optional and limited | Never present as medical or authoritative scoring |
| Open-ended AI coaching | Feature-flagged | Must be grounded, safe, rate-limited, and reviewable |

### 5.6 Login, sign-up, and onboarding

#### Login-page design requirements

The first screen must feel trustworthy, calm, and clearly educational.

```text
┌───────────────────────────────────────────────────────────────┐
│ H-Bridge logo                                      Help         │
│                                                               │
│ Learn Japanese for real moments.                              │
│ Short episodes, guided speaking, and review that remembers.   │
│                                                               │
│ [ Continue with Google ]                                     │
│ [ Continue with Apple  ]  (where relevant)                   │
│ ─────────────────── or ───────────────────                   │
│ Email                                                        │
│ [____________________________]                              │
│ [ Continue ]                                                 │
│                                                               │
│ [ Sign in with your organisation ]                           │
│                                                               │
│ Privacy-first voice practice · Accessibility · Terms          │
└───────────────────────────────────────────────────────────────┘
```

Requirements:

- Passwordless email link as the baseline; passkeys after account creation; password login only if the organisation requires it.
- Social sign-in is optional and region-aware.
- “Sign in with your organisation” supports email-domain discovery and a direct SSO link.
- Clear error messages, no account-enumeration leak, rate limiting, CAPTCHA only after abuse signals.
- WCAG 2.2 AA keyboard, focus, high-contrast, reduced-motion, and screen-reader support.
- Legal consent separated from optional marketing consent.
- No microphone prompt at sign-up or onboarding.

#### Onboarding

1. Create account / complete SSO.
2. Choose: personal learning, school/course, or employer pathway.
3. State prior Japanese experience, target level, goal, target date, and preferred study minutes.
4. Choose interface language and furigana/translation defaults.
5. Offer a 3–5 minute placement sample; allow “start at N5” without a test.
6. Introduce the first character and first episode goal.
7. Explain voice privacy before the first microphone interaction, not earlier.
8. Finish with one complete mini-loop: understand → respond → save to review.

### 5.7 Skill experiences

| Area | Core experience | Episode connection |
| --- | --- | --- |
| Kana | Recognition, writing, audio | Names, signs, and first dialogue lines |
| Vocabulary | Recall-first cards, usage notes, examples, production prompts | Objects/phrases needed in the next scene |
| Grammar | Formation, contrast, guided production, review | Grammar used to unlock a scene objective |
| Reading | Furigana, translation reveal, graded passages, exam/study modes | Messages, menus, notices, diaries within an episode |
| Listening | Listen first, replay, transcript reveal, questions | Character dialogue and ambient scenario audio |
| Speaking | Shadowing, quick response, role-play, read aloud, pronunciation | Learner’s turn in a scene and character conversation |
| Writing | Kana/kanji and guided composition | Optional notes, messages, and written mission variants |

---

## 6. Functional requirements

### 6.1 Account, tenant, and access requirements

| ID | Requirement | Priority |
| --- | --- | --- |
| IAM-01 | Replace the demo-user seam with verified sessions and per-request identity. | Must |
| IAM-02 | Enforce authorisation in the data-access layer and server actions, never only in UI. | Must |
| IAM-03 | Support personal accounts, organisation memberships, invitation, seat assignment, suspension, and removal. | Must |
| IAM-04 | Support OIDC/SAML enterprise SSO and JIT provisioning; add SCIM provisioning after tenant membership is stable. | Should |
| IAM-05 | Record security-sensitive actions in an immutable audit trail. | Must |
| IAM-06 | Support optional MFA/passkeys for platform and organisation admins. | Should |
| IAM-07 | Give users account export and deletion workflows. | Must |

### 6.2 Content and episode requirements

| ID | Requirement | Priority |
| --- | --- | --- |
| CNT-01 | All learner-facing scored content is versioned, attributed, reviewed, and publishable only after a named reviewer approves the exact content hash. | Must |
| CNT-02 | Episodes contain scenes, characters, objectives, branches, content links, audio assets, and a release lifecycle. | Must |
| CNT-03 | Every essential Japanese line has plain Japanese, accessible ruby/furigana form, English meaning, speaker, audio reference, and level. | Must |
| CNT-04 | AI-assisted drafts are labelled internally and cannot become published instructional truth without human review. | Must |
| CNT-05 | Content release supports preview, staged rollout, rollback, and change audit. | Must |
| CNT-06 | Editors can preview a learner’s level/accessibility profile without impersonating their private data. | Should |

### 6.3 Learning and review requirements

| ID | Requirement | Priority |
| --- | --- | --- |
| LRN-01 | The home page identifies a single recommended next action using due review, curriculum position, goals, and availability. | Must |
| LRN-02 | Each episode objective maps to measurable evidence: correct objective practice, completed speaking action/self-rating, or scheduled review decision. | Must |
| LRN-03 | English-to-Japanese production occurs in every beginner episode. | Must |
| LRN-04 | Review creation and grading are idempotent, durable, and visibly confirmed before the UI reports success. | Must |
| LRN-05 | Learners can replay, slow, hide/reveal translations, and choose text-only/no-audio paths. | Must |
| LRN-06 | Diagnostics alter recommendations but never hide reference material. | Must |
| LRN-07 | Coaches can assign an episode/path and see aggregated/assigned progress under tenant policy. | Should |

### 6.4 Character and voice requirements

| ID | Requirement | Priority |
| --- | --- | --- |
| VOI-01 | The character can respond in voice and text to a learner’s spoken or typed turn, within an explicit scene/persona/level scope. | Must |
| VOI-02 | The voice experience works in scripted fallback mode without an LLM, STT, microphone, or network-quality audio stream. | Must |
| VOI-03 | Use turn states: idle → listening → thinking → responding → interrupted → recovery. All states are visible and accessible. | Must |
| VOI-04 | The learner can stop speech immediately, replay, adjust speed, and switch to text-only. | Must |
| VOI-05 | No raw audio is stored without clear, revocable opt-in. Device-local recordings are the default for practice. | Must |
| VOI-06 | Live AI response is grounded to the episode state and approved learning graph; it may not invent curriculum facts. | Must |
| VOI-07 | Live conversational sessions apply per-user, per-tenant, and global budgets/rate limits. | Must |
| VOI-08 | Safety controls detect policy violations, provide safe fallback, and allow reporting. | Must |

### 6.5 Enterprise requirements

| ID | Requirement | Priority |
| --- | --- | --- |
| ENT-01 | Every tenant-owned row has an organisation boundary, and all queries are tenant-scoped. | Must |
| ENT-02 | Admins can manage members, roles, seats, cohorts, and paths. | Must |
| ENT-03 | Tenant reporting aggregates learning evidence without exposing private audio/transcripts by default. | Must |
| ENT-04 | SSO and SCIM configuration is self-service only after support/admin review; configuration changes are audited. | Should |
| ENT-05 | Define data-processing, retention, export, deletion, and incident-response processes before enterprise sale. | Must |
| ENT-06 | Feature flags support tenant and cohort rollouts, kill switches, and experiment allocation. | Must |

---

## 7. Audio, speech, and character-engine architecture

### 7.1 Product modes

The system must use a capability ladder, not a single provider dependency.

```text
Level 0 — Text only
  Scripted dialogue + translation/help + objective practice.

Level 1 — Model audio
  Versioned MP3/Opus audio served from CDN; browser TTS fallback.

Level 2 — Local learner recording
  Device recording + replay + self-rating. No server audio storage.

Level 3 — Optional transcript / keyword coverage
  Browser or provider STT, consented; transcript shown as “what was heard”.

Level 4 — Live voice character
  Low-latency audio conversation, tool/grounding calls, interruption support.
  This is additive; episode completion still has an authored fallback.
```

### 7.2 Audio asset pipeline

```text
Approved content line
  → deterministic audio ID
  → synthesis job or human recording upload
  → loudness / duration / pronunciation QA
  → virus scan + immutable version
  → object storage + CDN
  → manifest / AudioAsset record
  → client cache + playback analytics
```

#### Requirements

- Maintain current deterministic `audioId` logic so content, manifests, and audio files are traceable.
- Store audio in object storage, never the application container or database BLOBs.
- Use content-addressed asset versions and cache-control headers; a re-recorded line gets a new asset version while old episode revisions remain playable.
- Preserve speaker/character, voice provider/model, locale, rate, source text hash, consent/licence, QA result, and creation metadata.
- Required automated checks: correct sample format, non-zero duration, integrated loudness range, no clipping, expected text hash, malware scan, and orphan-asset report.
- Required human checks on a sampled/released set: naturalness, pronunciation, pacing, character fit, harmful pronunciation errors, and accessibility transcript alignment.
- Generated speech must have an explicit commercial-use approval path. Human actor recordings require contract, usage scope, and takedown/replacement workflow.

### 7.3 Live character session design

```text
Browser client
  ├─ obtains authenticated, short-lived voice-session token
  ├─ sends/receives low-latency audio through provider transport
  ├─ renders transcript, captions, controls, and interruption state
  └─ keeps local recording unless learner opts in

Voice Session Gateway (server)
  ├─ authorises user + tenant + entitlement + rate/cost budget
  ├─ loads episode/scene/character/learner-level grounding
  ├─ issues provider-scoped ephemeral credentials
  ├─ validates tool calls against allow-list
  ├─ records metadata, latency, moderation state, and cost
  └─ falls back to scripted scene when unavailable

AI / speech provider
  ├─ STT or native audio input
  ├─ constrained dialogue response
  └─ TTS/native audio output
```

#### Grounding contract for a live turn

Every session sends the model a bounded, structured context:

```json
{
  "character": "aoi",
  "episode": "n5-first-week-tokyo",
  "scene": "station-meeting",
  "learnerLevel": "N5",
  "sceneGoal": "greet and ask where the platform is",
  "allowedVocabulary": ["駅", "ホーム", "どこ", "です"],
  "approvedModels": ["はじめまして。", "三番ホームはどこですか。"],
  "responseRules": {
    "maxJapaneseSentences": 2,
    "register": "polite",
    "englishHelp": "on-request",
    "noNewGrammarAboveLevel": true
  }
}
```

The model must not receive the whole database, unrestricted learner history, or secrets. Tool calls must be mediated by the server, schema-validated, allow-listed, tenant-scoped, and logged.

### 7.4 Provider strategy

Use interfaces rather than baking a single vendor into UI code:

```ts
interface SpeechToTextProvider { transcribe(input): Promise<Transcript> }
interface TextToSpeechProvider { synthesize(input): Promise<AudioAsset> }
interface RealtimeConversationProvider { createSession(input): Promise<SessionGrant> }
interface ModerationProvider { assess(input): Promise<Assessment> }
```

**Recommended sequence:**

1. Continue static/generated model audio plus browser fallback for lessons.
2. Use a batch STT provider only for optional, explicit feedback experiments.
3. Run a controlled live-voice technical spike with provider abstraction, short-lived client credentials, budget enforcement, scripted fallback, and a small cohort.
4. Select a realtime vendor only after measuring Japanese latency, interruption handling, accuracy, data residency, commercial terms, observability, and per-minute cost.

OpenAI’s current realtime documentation describes WebRTC/SIP session behavior and stateful conversation items, which is suitable for a technical spike but not a reason to remove the provider abstraction. [OpenAI Realtime server events](https://platform.openai.com/docs/api-reference/realtime-server-events/conversation/item/input_audio_transcription/completed)

### 7.5 Voice privacy policy

- Default: recording remains in browser IndexedDB for learner playback; metadata only reaches the server.
- Explicit opt-in choices: “Use recognition for this attempt,” “Save this recording to my account,” or tenant-approved coaching upload. Each explains recipient, retention, and revocation.
- Never send background microphone audio; acquire microphone only after a learner action.
- Do not use learner audio to train internal or external models without separate, opt-in consent.
- Enterprise tenants may configure a stricter policy, never a weaker one than the platform baseline.
- If server storage is enabled, use tenant-scoped object prefixes, short-lived signed URLs, encryption at rest, lifecycle deletion, legal-hold controls, access audit, and download prevention where possible. Object storage encryption is a baseline, not the entire privacy design. [AWS S3 encryption guidance](https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingEncryption.html)

---

## 8. System design

### 8.1 Architectural decision: modular monolith, event-ready

Keep Next.js as the primary application boundary during the first enterprise release. Split code by domain and use queues/events for slow or asynchronous work. Extract services only when load, deployment cadence, or security isolation proves the boundary is needed.

```text
                   ┌──────────────────────────────────┐
                   │ Browser / PWA                     │
                   │ Next.js React UI                  │
                   └───────────────┬──────────────────┘
                                   │ HTTPS / WebRTC
                   ┌───────────────▼──────────────────┐
                   │ Edge / CDN / WAF                  │
                   └───────────────┬──────────────────┘
                                   │
                   ┌───────────────▼──────────────────┐
                   │ H-Bridge Application              │
                   │ Next.js server + domain modules   │
                   │ auth · learning · episodes        │
                   │ review · content · orgs · billing │
                   └─────┬──────────────┬───────────┬──┘
                         │              │           │
                ┌────────▼───┐  ┌──────▼─────┐ ┌──▼─────────────┐
                │ PostgreSQL │  │ Redis/Queue│ │ Object storage │
                │ source of  │  │ jobs/cache │ │ audio/uploads  │
                │ truth      │  └──────┬─────┘ └──┬─────────────┘
                └────────────┘         │          │
                              ┌─────────▼──────────▼──────────┐
                              │ Worker processes                │
                              │ audio · imports · notifications │
                              │ analytics rollups · exports     │
                              └─────────┬──────────┬──────────┘
                                        │          │
                         ┌──────────────▼───┐  ┌───▼───────────────┐
                         │ Auth / SSO / SCIM│  │ AI / STT / TTS     │
                         │ provider          │  │ provider adapters  │
                         └───────────────────┘  └───────────────────┘
```

### 8.2 Backend domains

| Module | Responsibility | Current starting point | Main-product addition |
| --- | --- | --- | --- |
| Identity | Sessions, auth, consent, access | `User`, `Session`, auth seam | Real provider integration, session security, tenant scope |
| Organisation | Tenants, members, cohorts, SSO | None | `Organization`, membership, policies, SCIM |
| Curriculum | Courses, lessons, content graph | Existing content graph | Episode/scenes/characters and release workflow |
| Learning | Recommendations, attempts, mastery | Existing queries/SRS/attempts | Cross-skill objective map, learner pathway engine |
| Review | SRS cards and logs | Existing engine | Durable confirmations, production cards, tenant policy |
| Speech | Audio assets, session grants, consent | Existing speaking/audio utilities | Provider adapters, voice session gateway, audio QA |
| Tutor | Grounding, character tool calls, fallback | Existing `/api/tutor` | Thread persistence, policy guard, voice integration |
| Content ops | Import, validation, sign-off, publishing | Existing import/ledger patterns | Episode/audio revisions, approval stages, release audit |
| Analytics | Product events and reporting | `AnalyticsEvent` | event schema, warehouse exports, tenant reports |
| Notifications | Learner/admin communication | Notification model | queue, preferences, delivery providers |
| Billing | Entitlements, seats, subscription state | None | provider webhooks, invoices/limits, revenue audit |

### 8.3 Data design additions

Use Prisma migrations with forward migration, tested rollback plan, fixture migration test, and data backfill plan.

#### Organisation and access

```text
Organization(id, name, slug, status, dataRegion, plan, settings, ...)
OrganizationMembership(id, organizationId, userId, role, status, ...)
Cohort(id, organizationId, name, ...)
CohortMembership(cohortId, userId, ...)
Invitation(id, organizationId, email, role, expiresAt, ...)
SsoConnection(id, organizationId, protocol, metadata, domain, status, ...)
ScimProvisioningConfig(id, organizationId, provider, status, ...)
ConsentRecord(id, userId, organizationId?, purpose, version, grantedAt, revokedAt)
```

#### Episodes and characters

```text
Character(id, slug, name, profile, voiceProfile, safetyPolicyVersion, status, ...)
Episode(id, slug, level, title, premise, objectives, status, revision, ...)
EpisodeCharacter(episodeId, characterId, role, ...)
EpisodeScene(id, episodeId, orderIndex, goal, setting, completionRule, ...)
SceneBeat(id, sceneId, orderIndex, kind, payload, ...)
SceneBranch(id, sceneId, fromBeatId, condition, nextBeatId, ...)
EpisodeObjective(id, episodeId, contentType, contentRef, evidenceRule, ...)
LearnerEpisodeProgress(userId, episodeId, sceneId, status, evidence, ...)
CharacterSession(id, userId, episodeSceneId?, characterId, provider, status, ...)
CharacterTurn(id, sessionId, turnIndex, mode, transcript?, groundedRefs, latency, ...)
```

#### Audio and speech

```text
AudioAsset(id, contentType, contentRef, textHash, voiceProfile, locale,
           storageKey, durationMs, status, licence, qaStatus, revision, ...)
AudioGenerationJob(id, assetId, provider, status, inputHash, attempts, error, ...)
VoiceSession(id, userId, characterSessionId?, tenantId?, provider,
             consentMode, startedAt, endedAt, metering, ...)
SpeechFeedback(id, speakingAttemptId, provider, kind, keywordSummary,
               policyVersion, expiresAt, ...)
```

#### Rules

- `tenantId` is mandatory on tenant-owned records; global editorial content remains globally scoped but access is derived from release/entitlements.
- Any learner-owned query begins from authenticated user + tenant membership; never trusts a client-provided `userId` or `organizationId`.
- Content references use stable slug/id plus immutable content revision/hash for reproducible attempts.
- Raw audio is not a column in `SpeakingAttempt` or `CharacterTurn`.
- Transcripts are sensitive learning data: store only when user/tenant policy permits and apply a retention time.

### 8.4 API boundary

Use Server Components for safe server reads, Server Actions for narrowly scoped UI mutations, and route handlers for webhooks, streaming, downloads, and public/partner APIs.

| Surface | Example | Controls |
| --- | --- | --- |
| Server Action | Save a review grade, finish a scene | Auth, CSRF framework controls, Zod schema, ownership, idempotency key |
| Internal route | `POST /api/voice/session` | Session, entitlement, rate/cost check, short-lived grant only |
| Webhook | Billing/SSO/SCIM provider event | Signature verification, replay protection, queue hand-off |
| Admin API | Content import/release | Admin auth, tenant/editor scope, signed audit event, allow-listed origin |
| Export API | Learner data / organisation report | Explicit permission, async job, short-lived download URL |

All write APIs require: authentication, authorisation, schema validation, request correlation ID, idempotency when a retry can duplicate state, audit/event emission, and an error contract safe for clients.

### 8.5 Background jobs

Use a durable queue for:

- audio synthesis, transcode, QA, and manifest update;
- content import, validation, preview build, release, and rollback;
- email/push notifications;
- cohort reporting rollups;
- consent-driven audio/transcript deletion;
- export generation;
- billing/SCIM webhook processing;
- analytics compaction and warehouse export;
- optional AI evaluation tasks that must never block a learner’s page.

Jobs require idempotency keys, retry policy, poison-message handling, observability, and manual retry controls. Do not run these as request-time loops or client-triggered database scans.

---

## 9. Front-end architecture and design system

### 9.1 Front-end principles

- Japanese content is readable without audio, animation, or a microphone.
- Every critical interaction works by mouse, keyboard, touch, screen reader, and at 200% zoom.
- Learners are told what is recorded, sent, or merely stored on-device.
- The UI uses real loading, empty, offline, and error states; no blank study screen.
- Client components own ephemeral media/interaction state; server data remains server-side by default.

### 9.2 Recommended application structure

```text
src/app/
  (public)/              landing, auth, legal
  (learner)/             home, learn, episodes, review, skills, progress
  (org)/                 organisation admin, cohorts, reports
  (editorial)/           content, audio, release workflow
  api/                   webhooks, voice-session, exports, streaming

src/features/
  identity/ organisation/ episodes/ character/ learning/ review/
  speaking/ audio/ content/ analytics/ billing/

src/components/
  ui/                    primitives and design-system components
  patterns/              login, onboarding, episode player, audio player
  accessibility/         live-region and preference helpers

src/lib/
  auth/ policy/ db/ queue/ observability/ providers/ validation/
```

Feature modules own their view models, queries, mutations, policies, and tests. They must not reach into another feature’s database tables except through an explicit domain API/query.

### 9.3 Design system additions

- **Episode player:** scene progress, dialogue bubble, character panel, Japanese/English reveal, objective card, quiet visual state.
- **Voice console:** large Push-to-talk/Record control, transcript state, live caption region, playback/interrupt controls, privacy indicator, audio-level visual that is not colour-only.
- **Feedback pattern:** “Model answer,” “What was heard,” “Try again,” and “Why this fits” are visibly distinct.
- **Permission pattern:** microphone and recognition requests are contextual, reversible, and explain alternatives.
- **Trust pattern:** editorial/release badges never expose draft content as confirmed learning material.
- **Enterprise UI:** consistent organisation switcher, role-aware navigation, audit/report views, and data-boundary explanations.

### 9.4 Offline and resilience

Phase 1: cache static assets, approved audio, current episode scene, and queued lightweight learning events; clearly indicate when sync is pending.

Phase 2: PWA installation, offline episode replay, local review queue, background sync with idempotency keys.

Never promise offline live character conversation. It must degrade to authored dialogue/audio/text.

---

## 10. Security, privacy, and compliance baseline

### 10.1 Security controls

- Real auth before public launch; rotate session tokens, secure/httpOnly/sameSite cookies, device/session management, login throttling, and CSRF protections.
- Policy enforcement at service/data layer; add row-level tenant constraints where feasible and test for cross-tenant denial.
- Secure admin/import routes behind privileged authentication, not a static unscoped token alone.
- Secrets in a managed secret store; no service key exposed to browser/client bundle.
- Input validation with Zod; output encode/sanitize untrusted content; allow curated ruby only through an audited rendering path.
- Signed webhooks with timestamp/replay protection.
- WAF, rate limits, bot and abuse protections on public/auth/AI endpoints.
- Dependency scanning, SAST, secret scanning, migration review, and a security review for voice/audio providers.
- Quarterly access review and immediate revocation on membership removal.

### 10.2 Privacy controls

- Data inventory and purpose record for identity, learning events, voice metadata, optional transcript, and optional audio.
- Consent versioning and revocation; user controls must accurately change processing going forward.
- Data minimisation: learning analytics stores events needed to improve product; no unrestricted raw prompts, audio, or transcripts.
- Configurable region, retention, deletion, and export controls for enterprise contracts.
- Separate processor/vendor review for identity, analytics, error monitoring, AI, TTS/STT, payment, email, and storage.
- DPA/SCC/legal review according to sales regions before contractual commitments.

### 10.3 AI safeguards

- Grounded system prompts with scene/level constraints; no claim that generated feedback is editorial fact.
- Retrieval only from content the learner is entitled to see.
- Prompt-injection resistance: content is data, not instructions; tools are server-mediated.
- Red-team Japanese/English jailbreaks, harmful role-play scenarios, prompt leakage, personal-data extraction, and unsafe relationship framing.
- Store minimal, redacted session telemetry; review samples only under consent and access policy.
- Kill switch per model/provider/tenant/character and scripted fallback for every core flow.

---

## 11. Reliability, observability, and operations

### 11.1 Service objectives

| Capability | Initial objective |
| --- | --- |
| Learner pages / content reads | 99.9% monthly availability |
| Review and attempt writes | 99.9% successful persisted writes, with idempotent retry |
| Audio asset delivery | 99.95% CDN availability; fallback message/TTS if unavailable |
| Login/SSO | 99.95% excluding upstream IdP outage |
| Voice-session grant | 99.9%; scripted fallback on provider failure |
| Content release | Transactionally consistent or rolled back; no mixed revision state |

Latency targets should be instrumented by region/device before contractual SLOs are sold. A useful starting budget: page interaction under 200 ms server work for cacheable operations, core API p95 under 500 ms, audio playback initiation under 1.5 s on normal broadband, and realtime first-response target defined from measured provider performance.

### 11.2 Observability

Instrument application, worker, database, queue, object storage, and provider calls with traces, metrics, logs, and correlation IDs. OpenTelemetry is suitable because it is vendor-neutral and supports these signal types. [OpenTelemetry documentation](https://opentelemetry.io/docs/)

Required dashboards:

- sign-in/sign-up/SSO success and error rate;
- learner activation funnel and episode completion;
- review/attempt durability and idempotency conflicts;
- content release state and stale-sign-off count;
- audio job success, QA failures, CDN error rate;
- voice turn latency, interruption count, failure/fallback rate, and cost;
- tenant isolation authorization denials;
- queue age/retry/dead-letter volume;
- database capacity, slow query, error, and migration state.

Required alerts:

- security/auth anomaly;
- write failure above threshold;
- cross-tenant policy violation (page immediately);
- provider circuit-breaker open;
- data-deletion job failure;
- content publish without review invariant;
- backup failure or recovery test failure.

### 11.3 Delivery environments

| Environment | Purpose | Data rule |
| --- | --- | --- |
| Local | Development, fixtures | Synthetic/local data only |
| CI | Tests/migrations/contract checks | Ephemeral scratch database |
| Preview | PR/user acceptance | Synthetic or strictly masked data |
| Staging | Production-like release rehearsal | Controlled test tenants, no production learner audio |
| Production | Customers | Managed backups, change controls, least privilege |

Run migrations through deployment automation, not by editing production schemas manually. Test restore from backup on a scheduled cadence.

---

## 12. Backend tools and technology choices

This is a recommended baseline, not a mandate to adopt every vendor at once.

| Need | Recommended approach | Why / rule |
| --- | --- | --- |
| Web app | Continue Next.js + TypeScript | Existing codebase; strong server/client boundary |
| Database | Managed PostgreSQL + Prisma | Existing relational content graph; add connection pooling/backups/read replicas only when measured |
| Cache / rate limits / ephemeral sessions | Managed Redis-compatible service | Queue support, rate limits, short-lived voice/session state |
| Job queue | Durable queue backed by Redis/Postgres or managed queue | Audio, imports, exports, notifications must not run inline |
| Object/audio storage | S3-compatible private bucket + CDN | Versioned audio, signed URLs, lifecycle retention |
| Auth | Standards-based provider behind internal adapter | OIDC/SAML, passkeys, MFA, organisations, SCIM; do not hand-roll enterprise SSO |
| AI text/voice | Provider adapters + internal gateway | Preserve fallback, cost/rate controls, vendor exit path |
| Analytics | Event schema → warehouse/product analytics | Separate product events from application logs and PII |
| Observability | OpenTelemetry + chosen backend | Portable traces/metrics/logs, correlation across app/jobs/providers |
| Error tracking | Client/server error monitoring with PII scrubbing | Actionable production debugging |
| Feature flags | Existing schema extended or managed flag service | Tenant/cohort kill switches and safe rollout |
| CI/CD | Git-based pipeline with tests, migrations, preview deploys, policy checks | Reproducible delivery |
| Security | Secret manager, WAF, dependency/SAST/secret scanning | Baseline enterprise controls |
| Billing | Billing provider behind entitlement module | Never make payment provider webhooks the learning source of truth |

For enterprise SSO, choose a provider that supports the actual required standards and operating model—SAML/OIDC connections, domain routing, lifecycle provisioning, and auditable configuration—not just social login. Auth0 documents enterprise connections for federated IdPs and SCIM configuration as examples of the required capability class. [Auth0 enterprise connection documentation](https://tus.auth0.com/docs/authenticate/enterprise-connections/connection-profile)

### Build vs buy decisions

| Capability | Build | Buy / use managed |
| --- | --- | --- |
| Japanese pedagogy, episode logic, SRS, content graph, learner pathways | Yes | Core differentiation |
| Basic authentication and enterprise federation | No | Use proven standards/provider |
| Object storage, CDN, transactional email, observability transport | No | Commodity infrastructure |
| Audio generation orchestration, QA policy, character constraints | Yes | Product behaviour, provider-neutral |
| Realtime voice transport/model | Integrate behind adapter | Do not train/deploy own model initially |
| Billing and tax/invoice handling | Integrate | Keep entitlements in H-Bridge |

---

## 13. Analytics and experimentation plan

### 13.1 Canonical event schema

Every event includes: `eventName`, `occurredAt`, anonymous/session ID, user ID when permitted, organisation ID when applicable, content revision, app version, locale, and correlation ID. Never put raw audio, full free-text conversation, email, or access tokens in event properties.

Key events:

```text
auth_signed_up / auth_signed_in / onboarding_completed
episode_started / scene_started / scene_completed / episode_completed
learning_prompt_shown / answer_checked / production_attempt_completed
review_shown / review_grade_persisted / review_write_failed
audio_played / audio_failed / audio_speed_changed
microphone_permission_requested / granted / denied
recording_created_local / recording_uploaded_opt_in / recording_deleted
recognition_enabled / recognition_completed
character_session_started / turn_completed / turn_interrupted / fallback_used
content_previewed / content_reviewed / content_published / content_rolled_back
tenant_member_invited / provisioned / deprovisioned
```

### 13.2 Experiment principles

- Experiment only after metric instrumentation, consent/legal review, and feature-flag rollback exist.
- Randomise at the right unit: learner for interface learning flows; cohort/tenant only with explicit enterprise approval.
- Do not experiment with unreviewed educational correctness.
- Protect accessibility and privacy variants from being excluded from learning outcomes.
- Predefine success, guardrails, stopping criteria, and owner.

---

## 14. Step-by-step modular delivery plan

Each module finishes with tests, documentation, observability, accessibility review, and an explicit rollout/rollback plan. Modules are ordered by dependency, not by team preference.

### Module 0 — Product foundations and decisions

**Deliverables**

- Approve this product scope, language-direction decision, learner segments, and initial episode themes.
- Define content governance: author, reviewer, publisher separation; source/licence checklist.
- Define privacy classification and audio/transcript policy.
- Establish architecture decision records and owner map.
- Create a system event taxonomy and naming governance.

**Exit gate:** product, curriculum, security, and engineering agree on boundaries; no “enterprise” feature is implemented without a data owner and retention policy.

### Module 1 — Identity and access foundation

**Deliverables**

- Replace demo identity with production auth adapter and secure session management.
- Build sign-up/sign-in/reset/passkey-ready screens.
- Add verified email, consent records, account settings, export/deletion request workflow.
- Introduce domain policy helpers and require them in every mutation/read.
- Close and secure all administrative/import routes.

**Exit gate:** two users cannot see/mutate each other’s records; unauthenticated mutation attempts fail; login UX passes keyboard/screen-reader/manual security testing.

### Module 2 — Organisation / enterprise tenancy

**Deliverables**

- Organisation, membership, cohorts, invitations, roles, tenant scoping.
- Organisation admin UI for seats/members/cohorts.
- Audit log for role, membership, policy, and content-release actions.
- Tenant data isolation tests (unit, integration, negative tests).

**Exit gate:** organisation A cannot enumerate/read/write organisation B data; every support/admin escalation is audited.

### Module 3 — Episode and character content domain

**Deliverables**

- Episode/scene/beat/branch/objective/character schema and import contract.
- Validator for level limits, referenced content, dialogue/audio completeness, branch reachability, and reviewed release state.
- Editorial UI/preview and review ledger support.
- First N5 episode family, entirely reviewed before learner rollout.

**Exit gate:** an editor can create, preview, approve, publish, roll back, and audit a complete episode without database surgery.

### Module 4 — Learner episode experience

**Deliverables**

- `/learn` and `/episodes/[slug]` experience.
- Scene player: Japanese-first dialogue, English reveal, objectives, progress, recovery, review links.
- Home recommendation includes episode resume.
- Episode evidence model and replay/reset behaviour.

**Exit gate:** a learner completes an episode start-to-finish without an LLM, microphone, or audio recording.

### Module 5 — Review reliability and learning pathway

**Deliverables**

- Resolve all review writes before UI success; retry/idempotency strategy.
- Cross-skill objective map and recommendations.
- Production cards for English/situation → Japanese response.
- Learner progress explanation, diagnostics, and assignment support.

**Exit gate:** all completed objective evidence is durable, reproducible from database records, and reflected correctly in the home recommendation.

### Module 6 — Audio asset platform

**Deliverables**

- `AudioAsset` and synthesis-job records; object-storage/CDN integration.
- Worker queue, audio generation adapter, QA, manifests, signed delivery.
- Editor/release audio readiness dashboard.
- Versioning, licence attribution, purge/replacement controls.

**Exit gate:** a content release cannot claim audio readiness without valid assets and QA; asset loss/degradation has browser-TTS/text fallback.

### Module 7 — Speaking and local recording hardening

**Deliverables**

- Finish existing speaking content editorial release workflow and real-device QA.
- Improve recorder, offline/local storage lifecycle, self-rating, and safe browser recognition UX.
- Bring speaking into episode objectives and shared review.
- Resolve device/browser support matrix and accessibility behaviour.

**Exit gate:** N5 speaking works with no microphone and with microphone denied; no raw audio is uploaded by default; all exposed scored items are reviewed.

### Module 8 — Responsive character, scripted first

**Deliverables**

- Character session state machine and scripted scene responses.
- Text/voice UI shell, playback interruption, fallback, transcript controls, and session analytics.
- Bounded character persona and scene context contract.
- Model/tool gateway interface with zero live-AI dependency.

**Exit gate:** character scenes feel responsive and complete their learning goal using reviewed scripts and audio alone.

### Module 9 — Live voice technical spike

**Deliverables**

- One provider adapter, short-lived server-issued grants, budget enforcement, moderation, and observability.
- Japanese latency/quality/barging-in evaluation on supported browsers.
- Explicit opt-in, data-flow disclosure, fallback, and kill switch.
- Small internal cohort only; no promise of scoring accuracy.

**Exit gate:** measured latency/cost/reliability meet agreed thresholds; security/privacy review approves; scripted fallback preserves learning when disabled.

### Module 10 — Enterprise SSO, SCIM, and reporting

**Deliverables**

- SAML/OIDC SSO, tenant-domain discovery, JIT provisioning, SCIM lifecycle support.
- Cohort/path assignment, organisation dashboard, aggregate reports, exports.
- Tenant policy controls for audio/AI/retention.

**Exit gate:** an organisation administrator can provision/deprovision a user, assign a cohort path, access only allowed reporting, and audit key events end-to-end.

### Module 11 — Billing, entitlements, and support operations

**Deliverables**

- Plan/seat/entitlement service and billing-provider webhook processing.
- Admin support tools with least privilege and audited, time-bound access.
- Public status, incident runbooks, customer support and data-rights processes.

**Exit gate:** a failed billing webhook never corrupts learning data; entitlement changes are reversible/audited; incident drill is completed.

### Module 12 — Scale, compliance, and release readiness

**Deliverables**

- Performance/load testing, backup restore drill, disaster recovery target, SLO dashboards.
- Penetration test/remediation, privacy/legal review, accessibility audit.
- Production runbooks, feature-flag matrix, launch checklist, and change-management policy.

**Exit gate:** production readiness review approves launch with documented exceptions and owners/dates for any accepted risk.

---

## 15. Testing and quality strategy

### Required test layers

| Layer | Examples |
| --- | --- |
| Unit | SRS calculations, episode branch graph, level constraints, policy functions, audio-ID logic |
| Contract/content | Every content pack validates; release gate fails for stale/missing sign-off or missing audio/branch |
| Integration | Auth/tenant boundaries, attempts, review idempotency, episode progress, worker jobs, webhooks |
| UI | Login, onboarding, scene player, recording denial, keyboard flow, error/recovery states |
| Accessibility | Automated axe checks plus manual keyboard, screen reader, 200% zoom, contrast, reduced-motion pass |
| E2E | Sign up → onboarding → episode → review → sign out; SSO tenant lifecycle; fallback voice path |
| Security | Dependency/SAST/secrets scans, authorisation matrix tests, rate-limit and webhook signature tests |
| Load | Review/episode reads, voice-session grant, audio CDN, queue backlogs, peak organisation report |
| Human QA | Japanese editorial review, audio pronunciation, cultural/register review, real device/browser matrix |

### Critical invariants

1. A user cannot access another user’s or tenant’s data.
2. A review grade or learning attempt is not reported successful until durable persistence succeeds.
3. A published scored learning item has a matching editorial review for its exact content revision.
4. A live character failure cannot leave the learner in a dead-end; authored continuation exists.
5. Raw learner audio is never persisted without the correct consent/policy path.
6. Administrative actions are authenticated, authorised, audited, and replay-safe.
7. Content changes cannot silently change the interpretation of past attempt data.

---

## 16. Release readiness checklist

### Public learner launch

- [ ] Real identity/session system replaces demo identity.
- [ ] Secure login/onboarding/account recovery/export/deletion flows.
- [ ] All exposed content has current editorial sign-off; no draft content is misrepresented.
- [ ] First episode journey works with text/no microphone/no LLM/no audio asset fallback.
- [ ] Review writes are durable and visible failures recover cleanly.
- [ ] Audio privacy policy, consent, and local-storage deletion UX work.
- [ ] Security and accessibility minimum checks pass.
- [ ] Error monitoring, backups, alerts, and rollback plan are live.

### Enterprise launch

- [ ] Multi-tenant isolation tested.
- [ ] Organisation roles/cohorts/audit reporting live.
- [ ] SSO integration tested with a real customer IdP.
- [ ] SCIM provisioning/deprovisioning test pass.
- [ ] Data processing, retention, incident, and support commitments approved.
- [ ] Tenant controls for AI/audio/transcript retention documented and enforced.
- [ ] Contractual SLA/SLO and escalation process agreed.

### Live voice launch

- [ ] Provider evaluation passed for Japanese quality, latency, interruption, cost, and outage behaviour.
- [ ] Character prompt/tool policy red-team complete.
- [ ] Consent and turn/transcript retention controls live.
- [ ] Scripted fallback verified for provider, network, microphone, and browser denial.
- [ ] Session cost budgets/alerts/kill switch live.
- [ ] Human quality review validates the character’s level, register, and safety behaviour.

---

## 17. Decisions required from product leadership

These decisions change scope materially and must be confirmed before engineering locks the data model:

1. **Primary customer first:** direct-to-learner, schools, employers, or a deliberately sequenced dual-track launch?
2. **First supported learner language:** English only, or an interface-localisation framework from day one?
3. **Episode genre and character tone:** everyday-life realism, workplace/relocation, anime-inspired fiction, or a blend? This affects voice, licensing, cultural review, and content volume.
4. **Audio policy:** generated speech only, human character actors for premium episodes, or both?
5. **Live voice timing:** is live character conversation a launch feature or a gated beta after scripted episode success?
6. **Enterprise commitment:** which SSO/SCIM/region/reporting requirements are contractual at launch?
7. **Monetisation:** subscription, seat-based enterprise, content packs, trial rules, and whether voice minutes have a plan allowance.
8. **Retention:** how long can optional transcripts and opt-in recordings exist for consumer vs enterprise users?

Until these are resolved, Modules 0–4 can proceed safely; live voice, billing, and enterprise automation should remain behind feature flags.

---

## 18. Definition of done for the main product

H-Bridge is ready to call itself the main product when a new learner can securely sign up, choose a goal, complete a short English-supported Japanese episode, understand and produce Japanese in context, speak with or without a microphone, receive trustworthy feedback, add language to review, return for the next recommended task, and control their data.

It is enterprise-ready when an organisation can securely provision/deprovision learners, isolate its data, assign pathways, use SSO, audit important actions, receive privacy-respecting reporting, and rely on documented operational/support commitments.

It is not complete merely because an AI character can talk. The character is successful only when it improves the learner’s ability to understand, produce, and retain Japanese within a reliable, humane, and verifiable learning system.
