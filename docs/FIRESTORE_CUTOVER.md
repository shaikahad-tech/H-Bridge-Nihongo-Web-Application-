# Firestore cutover

The running app uses Firebase Authentication and Firestore in project
`jplearn-53e6e` (`(default)`, `asia-south1`). PostgreSQL and Prisma are no
longer dependencies, and the active project has no SQL connection or import
commands.

## Hosted data

- The 62-model source snapshot is stored in 969 hash-checked Firestore chunks
  (778,860 rows). This is a preservation archive, separate from the live
  catalogue. Passwords and sessions were excluded.
- Public catalogues hold kanji, vocabulary, grammar, reading, listening,
  speaking, and Study lessons. Private answer keys and assessments are under
  `catalogPrivate`, readable only by the server.
- Learner settings, review state, attempts, and progress live under
  `users/{firebaseUid}`. Google sign-in creates a learner's settings.

## Checks

```bash
npm run firestore:verify
npm run firestore:audit-cutover -- --fail
npm test
npm run build
```

`firestore:verify` checks the hosted archive against its recorded counts and
SHA-256 digests using only Firestore. Firestore rules allow public catalogue
reads and narrow authenticated settings writes; private catalogues and other
learner writes are denied to browser clients. Server actions validate identity
before writing learner state.

The old PostgreSQL source dumps and tooling are retained outside this project
in `../JPLearn-legacy-backups/` for disaster recovery. The app does not read
them. Historical release documents describe the old SQL implementation and
are not current operating instructions.

Editorial approval remains separate from storage migration. Unsigned grammar
points and reading mocks remain unavailable to learners; migrating their data
does not assert JLPT pass readiness.
