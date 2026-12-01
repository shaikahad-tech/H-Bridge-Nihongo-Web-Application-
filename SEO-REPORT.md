# H-Bridge search audit

Production baseline, 1 December 2026. Next.js App Router 15.5, src/middleware.ts.

| ID | Severity | Category | Evidence | Impact | Fix | Effort | Verification |
|---|---|---|---|---|---|---|---|
|1|P0|Access|seo/baseline/home.headers: 307 /login|No public study entry point|Serve public home|M|Repeat raw HTTP check|
|2|P1|Discovery|seo/baseline/robots.txt.headers and sitemap.xml.headers: 404|No discovery files|Generate metadata routes|S|Inspect XML and robots|
|3|P1|Content|src/lib/grammar/content/review-ledger.json has zero entries|Cannot claim editor approval|Hold drafts pending checks|L|Inspect ledger|

Vocabulary search index counts: {'N5': 662, 'N4': 632, 'N3': 1566, 'N2': 1518, 'N1': 1837, None: 211893}. Counts do not establish redistribution rights. N5 is the only tracked grammar pack. Other levels use imported reference records.

## Scorecard

These are weighted audit judgments on the observed public experience, not search-engine scores. Baseline is production. After is a local production build on the same code branch. Field measurements, rich-result eligibility and rankings have no observed after value yet.

| Category | Weight | Before /100 | After /100 | Basis |
|---|---:|---:|---:|---|
| Indexability |20|10|95|Landing redirect and two missing files replaced by public HTML, robots and validated sitemap|
| Content |25|5|45|Five level guides; only one grammar lesson ready for indexing; advanced lists small|
| Performance |15|65|75|Mobile lab targets met; field data unavailable|
| On-page |10|20|85|Self-canonicals and unique title, description and H1 checked across sitemap|
| Architecture |10|10|90|Crawl reached every sitemap URL; protected studio requires login|
| Trust |10|40|65|Policies, report contact, attribution and editorial disclosure visible; editor sign-off outstanding|
| Structured data |5|0|55|Organization, WebSite and breadcrumbs implemented; external eligibility unverified|
| Measurement |5|0|55|CSV exercised with a fixture; property verification and API credentials outstanding|
| **Weighted total** |100|**20**|**71**|Rounded weighted mean|

### Inventory

| Level | Public reference grammar | Seed kanji | Seed words |
|---|---:|---:|---:|
|N5|29|24|23|
|N4|20|4|6|
|N3|15|2|2|
|N2|13|1|2|
|N1|13|1|1|

The 90-point reference guide is separate from the AI-drafted editorial pack. Only the expanded は reference enters the sitemap. Dictionary dumps and private learner records are excluded from public page generation. Tanos confirms CC BY for free material at https://www.tanos.co.uk/jlpt/sharing/. Public lists use local seed selections. Level exam times come from https://www.jlpt.jp/reference/pdf/guide_2026.pdf. Competitor topic coverage checked at https://jlptsensei.com/jlpt-n5-grammar-list/; keyword map terms are hypotheses until GSC supplies impressions.

### Verification and limits

Production Lighthouse JSON for the sign-in and legal pages is in seo/baseline/. Performance was 99–100, accessibility and SEO were 100. These pages served different intents than the new study pages. Local mobile snapshots in seo/after/ scored 100 for performance, accessibility and SEO on home, N5 hub, N5 grammar list and expanded は lesson. One lab run per URL cannot establish real-user p75 LCP, INP or CLS. The root already uses system fonts. Public material renders in the initial HTML without learner database calls.

The build checks all 29 canonical sitemap entries and all 90 grammar references. 89 grammar details are noindex. The anonymous crawl found no sitemap orphans. A protected dashboard link redirects to login. Unknown paths return 404. The GSC CSV path produced a striking-distance item on synthetic data. No real query counts, field vitals, Search Console API responses or Google Rich Results Test results were observed. Conduct external validation after publishing a reachable preview. Confirm current analytics/privacy disclosures before turning on real-user collection. Recheck selected resource metadata lengths and deepen sparse advanced lists before broad promotion.

### 30 / 60 / 90 days

- First 30 days: review and deploy the branch, verify Search Console, submit the sitemap to Google and Bing, and review initial coverage. Prepare 20–30 candidates per level only when source rights, depth and accuracy support them.
- By day 60: use query-page pairs to choose the next lessons and guides. Expand examples, furigana, contrast notes, practice and internal links. Have a Japanese editor check them. Create a printable N5/N4 study sheet and share it in communities that explicitly permit it.
- By day 90: revisit queries in positions 8–20, low CTR, competing pages, mobile usability and referring domains. Prioritize pages where learners gain something specific. Request inclusion in relevant resource directories under their rules. Re-audit indexing, lab performance and field vitals.

Rankings cannot be guaranteed. Indexing can take days to weeks and ranking improvements weeks to months. Use impressions and distinct long-tail queries as early indicators.

## Release checkpoint, 1 December 2026

Production deployment H3Gqii7p7WTZXrxptA4cxbDa7k6i is READY at https://hbridgeedu.vercel.app/. Public checks returned 200 for home, robots.txt, sitemap.xml, login, N5 hub and the expanded は lesson. All 29 sitemap URLs returned 200 and none contained noindex. Login contained noindex. An unsigned dashboard request reached login. The Google HTML verification token is present in the raw production home response, but Search Console still displayed the ownership dialog during the browser check, so property verification and sitemap submission remain unconfirmed. Preview remains behind Vercel authentication. No real query or Core Web Vitals field data was available at release.

## Search-console checkpoint, 1 December 2026

The URL-prefix property `https://hbridgeedu.vercel.app/` is verified in Google Search Console. Google accepted `sitemap.xml`; its initial listing showed type Unknown and zero discovered pages while processing. The live URL inspection said the home page is available to Google and can be indexed. A manual indexing request returned “Quota exceeded,” so no manual request was confirmed.

Bing Webmaster Tools verified the same site using its HTML meta tag, without importing ongoing Search Console access. Bing accepted `https://hbridgeedu.vercel.app/sitemap.xml` and listed it as Processing. The live sitemap contains 29 URLs. Schema.org Validator found Organization and WebSite on the home page and BreadcrumbList on the N5 guide, each with zero errors and warnings. Google's Rich Results Test crawled the N5 guide and found one valid breadcrumb item; the home page had no rich-result item, consistent with its general Organization and WebSite markup.

Search Console had no query rows yet. Its mobile and desktop Core Web Vitals reports both said there was not enough usage data in the last 90 days. Select future lessons from real query-page pairs only after that data appears; recheck sitemap processing and indexing separately.

## Entry-page change, 1 December 2026

The plain public root page was removed at the operator's request. `/` now sends signed-out visitors to `/login` and signed-in learners to `/dashboard`. The JLPT guides remain public and linked from sign-in; the sitemap now contains 28 indexable URLs. Earlier 29-URL counts above describe the previous release.
