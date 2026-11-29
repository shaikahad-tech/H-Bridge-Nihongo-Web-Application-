# Architecture

H-Bridge is a Next.js App Router application using Firebase Authentication and
Cloud Firestore. See [Firestore cutover](FIRESTORE_CUTOVER.md) for the hosted
project, data inventory, and verification commands.

## Layers

- React Server Components render catalogue and learner data. Interactive
  practice uses client components.
- Server Actions and API routes validate the Firebase session before reading
  or changing learner state.
- `src/lib/firebase/` contains Firestore catalogue readers, private answer
  readers, and learner stores. Public catalogue documents are also available
  through Firestore's REST API.
- Pure domain modules calculate review schedules, grammar progress, scoring,
  and content validation without a database connection.
- The tutor uses a provider interface with a deterministic fallback when no
  LLM key is configured.

## Firestore data

- `catalog/` stores published kanji, vocabulary, grammar, reading, listening,
  speaking, and Study views. Denormalized documents match the app's read paths.
- `catalogPrivate/` stores answer keys and assessment material. Server code
  reads these through the Admin SDK.
- `users/{firebaseUid}` and its subcollections hold settings, review state,
  attempts, and progress. The Firebase UID is the ownership boundary.
- `_migration/` holds the hash-checked archive of the former SQL source.
  Live routes do not read this archive.

Firestore security rules allow public reads only for named catalogue paths and
restricted authenticated writes for learner settings. All other browser
writes, including catalogue edits and private answers, are denied. Server
mutations check identity and validate inputs before writing.

The historical PostgreSQL design and release notes are retained in older
`docs/` files as records of the previous implementation. They are not current
operating instructions.
