import { getFirestoreKanjiDetail, getFirestoreKanjiPage } from "@/lib/firebase/kanji-catalog";
import { firestoreGrammarPoint } from "@/lib/firebase/grammar-catalog";

/**
 * Retrieval for the tutor: turns an on-screen item reference into trustworthy
 * facts pulled from the content graph. This is what keeps tutor answers
 * grounded (and lets the offline fallback say something genuinely useful).
 */

export interface KanjiFacts {
  type: "kanji";
  literal: string;
  meanings: string[];
  on: string[];
  kun: string[];
  strokeCount: number;
  jlpt: string | null;
  mnemonic: string | null;
  compounds: { word: string; reading: string; meanings: string[] }[];
}

export interface GrammarFacts {
  type: "grammar";
  slug: string;
  title: string;
  structure: string;
  summary: string;
  explanation: string;
  usageNotes: string | null;
  commonMistakes: string | null;
  jlpt: string | null;
  examples: { japanese: string; english: string }[];
}

export type Facts = KanjiFacts | GrammarFacts | { type: "none" };

export async function buildGrounding(
  itemType?: string,
  itemRef?: string,
): Promise<{ context?: string; facts: Facts }> {
  if (itemType === "KANJI" && itemRef) {
    const id = itemRef.includes(":") ? itemRef.split(":")[1]! : itemRef;
    const numeric = Number(id);
    const literal = Number.isSafeInteger(numeric) && numeric > 0
      ? (await getFirestoreKanjiPage({ study: true, take: 20_000 })).list.find((item) => item.id === numeric)?.literal
      : id;
    const kanji = literal ? await getFirestoreKanjiDetail(literal) : null;
    if (kanji) {
      const on = kanji.readings.filter((r) => r.kind === "ON").map((r) => r.reading);
      const kun = kanji.readings.filter((r) => r.kind === "KUN").map((r) => r.reading);
      const compounds = kanji.compounds.slice(0, 6).map(({ word, reading, meanings }) => ({ word, reading, meanings }));
      const facts: KanjiFacts = {
        type: "kanji",
        literal: kanji.literal,
        meanings: kanji.meanings,
        on,
        kun,
        strokeCount: kanji.strokeCount,
        jlpt: kanji.jlpt,
        mnemonic: kanji.mnemonic,
        compounds,
      };
      const context = [
        `Kanji ${kanji.literal} — meanings: ${kanji.meanings.join(", ")}.`,
        `On'yomi: ${on.join("、") || "—"}; Kun'yomi: ${kun.join("、") || "—"}.`,
        `Strokes: ${kanji.strokeCount}; JLPT: ${kanji.jlpt ?? "—"}.`,
        kanji.mnemonic ? `Mnemonic: ${kanji.mnemonic}` : "",
        compounds.length
          ? `Example words: ${compounds.map((c) => `${c.word}（${c.reading}）= ${c.meanings.join(", ")}`).join("; ")}`
          : "",
      ]
        .filter(Boolean)
        .join(" ");
      return { context, facts };
    }
  }

  if (itemType === "GRAMMAR" && itemRef) {
    const slug = itemRef.includes(":") ? itemRef.split(":")[1]! : itemRef;
    const found = await firestoreGrammarPoint(slug);
    if (found.kind === "found") {
      const g = found.page;
      const full = g.visibility.fullText;
      const examples = full ? g.examples.slice(0, 4).map(({ japanese, english }) => ({ japanese, english })) : [];
      const facts: GrammarFacts = {
        type: "grammar",
        slug: g.slug,
        title: g.title,
        structure: g.structure,
        summary: g.summary,
        explanation: full ? g.explanation ?? g.summary : g.summary,
        usageNotes: full ? g.usageNotes : null,
        commonMistakes: full ? g.commonMistakes : null,
        jlpt: g.jlpt,
        examples,
      };
      const context = [
        `Grammar point ${g.title} (${g.jlpt ?? "—"}). Pattern: ${g.structure}.`,
        full ? g.explanation ?? g.summary : g.summary,
        full && g.usageNotes ? `Usage notes: ${g.usageNotes}` : "",
        full && g.commonMistakes ? `Common mistake: ${g.commonMistakes}` : "",
        examples.length
          ? `Examples: ${examples.map((e) => `${e.japanese} = ${e.english}`).join("; ")}`
          : "",
      ]
        .filter(Boolean)
        .join(" ");
      return { context, facts };
    }
  }

  return { facts: { type: "none" } };
}
