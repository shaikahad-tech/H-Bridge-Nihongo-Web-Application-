# H-Bridge search audit

Production baseline, 1 December 2026. Next.js App Router 15.5, src/middleware.ts.

| ID | Severity | Category | Evidence | Impact | Fix | Effort | Verification |
|---|---|---|---|---|---|---|---|
|1|P0|Access|seo/baseline/home.headers: 307 /login|No public study entry point|Serve public home|M|Repeat raw HTTP check|
|2|P1|Discovery|seo/baseline/robots.txt.headers and sitemap.xml.headers: 404|No discovery files|Generate metadata routes|S|Inspect XML and robots|
|3|P1|Content|src/lib/grammar/content/review-ledger.json has zero entries|Cannot claim editor approval|Hold drafts pending checks|L|Inspect ledger|

Vocabulary search index counts: {'N5': 662, 'N4': 632, 'N3': 1566, 'N2': 1518, 'N1': 1837, None: 211893}. Counts do not establish redistribution rights. N5 is the only tracked grammar pack. Other levels use imported reference records.
