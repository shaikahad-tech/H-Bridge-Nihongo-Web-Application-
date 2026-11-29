import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { z } from "zod";
import { GRAMMAR_PACKS, REVIEW_LEDGER } from "../src/lib/grammar/content";
import { LEVEL_ORDER } from "../src/lib/grammar/contract";
import { releaseGate } from "../src/lib/grammar/validate";

import { guideUnits } from "../src/lib/grammar/study-guide";

const rowSchema = z.object({
  slug: z.string().min(1),
  jlpt: z.enum(["N5", "N4", "N3", "N2", "N1"]),
  explanation: z.string().nullish(),
  structure: z.string().nullish(),
  usageNotes: z.string().nullish(),
  commonMistakes: z.string().nullish(),
});
const referenceDetails = JSON.parse(readFileSync(
  resolve(__dirname, "../data/raw/grammar-reference-details.json"), "utf8",
)) as Record<string, Partial<z.infer<typeof rowSchema>>>;
const reference = ["n5n4", "n3", "n2", "n1"].flatMap((name) =>
  z.array(rowSchema).parse(JSON.parse(readFileSync(
    resolve(__dirname, "../data/raw", `grammar-import-${name}.json`), "utf8",
  ))),
);
const seen = new Set<string>();
const expansion = z.array(rowSchema).parse(JSON.parse(readFileSync(
  resolve(__dirname, "../data/raw/grammar-expansion.json"), "utf8",
)));
reference.push(...expansion);
for (const point of reference) {
  if (seen.has(point.slug)) throw new Error(`Duplicate reference slug: ${point.slug}`);
  seen.add(point.slug);
}

const levels = LEVEL_ORDER.map((level) => {
  const pack = GRAMMAR_PACKS[level];
  const points = new Map<string, z.infer<typeof rowSchema>>(reference.filter((p) => p.jlpt === level).map((p) => [p.slug, { ...p, ...referenceDetails[p.slug] }]));
  for (const point of pack?.points ?? []) points.set(point.slug, point);
  const inventory = [...points.values()].map((point) => {
    const authored = pack?.points.find((p) => p.slug === point.slug);
    const tracks = pack?.tracks.filter((t) => t.lessons.some((l) => l.points.includes(point.slug))) ?? [];
    return {
      slug: point.slug,
      missingFields: (["structure", "explanation", "usageNotes", "commonMistakes"] as const)
        .filter((field) => !point[field]?.trim()),
      authoredExamples: authored?.examples.length ?? null,
      authoredPractice: authored?.practice.length ?? null,
      tracks: tracks.map((t) => t.slug),
    };
  });
  return {
    level,
    sourcePoints: inventory.length,
    selfStudyUnits: level === "N5" ? 0 : guideUnits(level).length,
    authoredPoints: pack?.points.length ?? 0,
    tracks: pack?.tracks.length ?? 0,
    releaseIssues: pack ? releaseGate(pack, REVIEW_LEDGER) : [],
    inventory,
  };
});

if (process.argv.includes("--json")) {
  console.log(JSON.stringify({ scope: "Local reference imports and editorial packs; live database not queried. Null counts mean unmeasured outside editorial packs.", levels }, null, 2));
} else {
  console.log("Local grammar source coverage including reference expansion (not live database counts)");
  console.table(levels.map(({ inventory, releaseIssues, ...summary }) => ({
    ...summary,
    pointsMissingFields: inventory.filter((p) => p.missingFields.length).length,
    pointsOutsideTracks: inventory.filter((p) => !p.tracks.length).length,
    releaseIssues: releaseIssues.length,
  })));
  console.log("Use --json for each point's missing fields, authored content counts, track membership, and release issues.");
}
