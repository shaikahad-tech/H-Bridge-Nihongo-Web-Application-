const base = process.argv[2];
if (!base) throw new Error('Usage: node scripts/security-check.mjs <base-url>');
const url = new URL(base);
const page = await fetch(url);
if (!page.ok) throw new Error(`Home returned ${page.status}`);
for (const [name, expected] of Object.entries({
  'x-content-type-options': 'nosniff',
  'x-frame-options': 'DENY',
  'referrer-policy': 'strict-origin-when-cross-origin',
})) {
  if (page.headers.get(name) !== expected) throw new Error(`${name} header missing or wrong`);
}
const tutor = await fetch(new URL('/api/tutor', url), {
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ kind: 'EXPLAIN', message: 'hello' }),
});
if (tutor.status !== 401) throw new Error(`Anonymous tutor request returned ${tutor.status}`);
console.log(`Security smoke passed: ${url.origin}`);
