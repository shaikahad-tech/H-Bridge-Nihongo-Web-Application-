# Measure search demand

1. An authorized H-Bridge operator opens Google Search Console, selects Add property → URL prefix, and enters https://hbridgeedu.vercel.app/.
2. Choose HTML tag. Copy its content value to GOOGLE_SITE_VERIFICATION in Vercel Production. Deploy the reviewed branch, then click Verify.
3. Open Sitemaps and submit sitemap.xml. Inspect the five public level guides, choose Test live URL, then Request indexing if quota permits. The site root redirects to sign-in or the learner dashboard.
4. Import the verified property in Bing Webmaster Tools and submit the sitemap. Check for AI search reporting if your property offers it.
5. Under Performance → Search results, export English-language CSV for the last complete 28 days, the preceding 28 days, and 90 days ending two days ago. Unzip into current/, previous/, quarter/ under one directory. Run node scripts/gsc-report.mjs --csv <directory>. A single export works with limited comparisons.
6. Alternatively enable the Search Console API, grant a read-only service account property access, and supply its base64 JSON locally as GSC_SERVICE_ACCOUNT_JSON. Run node scripts/gsc-report.mjs --api. Keep the credentials outside the checkout.

Weekly, inspect Pages, Sitemaps and Performance. Compare queries, pages, devices and countries. Investigate impressions without a relevant page before commissioning content. Pick three backlog items. Record indexing exclusions and mobile CWV issues manually from their respective reports.
Monthly, archive exports privately and review indexed/submitted URLs, clicks, impressions, CTR, position, distinct queries, mobile impression share, CWV pass rate and referring domains. Check links, enhancements, manual actions and security issues.
