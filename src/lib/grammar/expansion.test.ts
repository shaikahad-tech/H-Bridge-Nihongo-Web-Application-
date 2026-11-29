import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { visibilityOf } from "./visibility";

const rawPath = (name: string) => resolve(process.cwd(), "data/raw", name);
const read = (name: string) => JSON.parse(readFileSync(rawPath(name), "utf8"));
const importFiles = ["n5n4", "n3", "n2", "n1"].map((level) => `grammar-import-${level}.json`);
const expansionFile = "grammar-expansion.json";
const hasLocalCorpus = [expansionFile, ...importFiles].every((name) => existsSync(rawPath(name)));

describe("reference grammar expansion", () => {
  it.skipIf(!hasLocalCorpus)("adds distinct entries across every level with usable reference content", () => {
    const expansion = read(expansionFile);
    const existing = importFiles.flatMap(read);
    const slugs = new Set(existing.map((row: { slug: string }) => row.slug));
    expect(new Set(expansion.map((row: { jlpt: string }) => row.jlpt))).toEqual(new Set(["N5", "N4", "N3", "N2", "N1"]));
    for (const row of expansion) {
      expect(slugs.has(row.slug), row.slug).toBe(false);
      slugs.add(row.slug);
      for (const field of ["title", "structure", "summary", "explanation", "usageNotes", "commonMistakes"]) {
        expect(row[field]?.trim().length, `${row.slug}: ${field}`).toBeGreaterThan(0);
      }
      expect(row.explanation).toContain("Example:");
      expect(new URL(row.sourceUrl).protocol).toBe("https:");
      expect(row.editorialStatus).toBe("reference");
    }
  });

  it("shows published references without presenting them as reviewed lessons", () => {
    expect(visibilityOf({ status: "PUBLISHED", contentHash: null, reviewedBy: null, reviewedAt: null }, false))
      .toEqual({ listed: true, fullText: true, learnable: false, banner: "legacy" });
  });
});
