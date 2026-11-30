import Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";
import type { LLMProvider, TutorRequest, TutorResponse } from "./types";
import type { KanjiFacts, GrammarFacts } from "./grounding";

export type { LLMProvider, TutorRequest, TutorResponse } from "./types";

const SYSTEM_PROMPT =
  "You are a warm, precise Japanese tutor embedded inside a learning app. " +
  "Answer concisely and at the learner's level. When a Context block is provided, ground your answer strictly in it and do not invent readings or meanings. " +
  "Show Japanese with readings in parentheses where helpful. If asked to correct a sentence, give the corrected version first, then a one-line why.";

/** Anthropic-backed tutor. Used when LLM_PROVIDER=anthropic and a key is set. */
class AnthropicProvider implements LLMProvider {
  name = "anthropic";
  private client: Anthropic;
  private model: string;

  constructor(apiKey: string, model: string) {
    this.client = new Anthropic({ apiKey });
    this.model = model;
  }

  async tutor(req: TutorRequest): Promise<TutorResponse> {
    const user = [
      req.context ? `Context:\n${req.context}` : "",
      req.level ? `Learner level: ${req.level}.` : "",
      `Task: ${req.kind}.`,
      req.message ? `Learner says: ${req.message}` : "",
    ]
      .filter(Boolean)
      .join("\n\n");

    const res = await this.client.messages.create({
      model: this.model,
      max_tokens: 700,
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: user }],
    });
    const text = res.content
      .map((c) => (c.type === "text" ? c.text : ""))
      .join("")
      .trim();
    return { text: text || "…", grounded: Boolean(req.context), provider: this.name };
  }
}

class GeminiProvider implements LLMProvider {
  name = "gemini";

  constructor(private apiKey: string) {}

  async tutor(req: TutorRequest): Promise<TutorResponse> {
    const input = [req.context ? `Context:\n${req.context}` : "", req.level ? `Learner level: ${req.level}.` : "",
      `Task: ${req.kind}.`, req.message ? `Learner says: ${req.message}` : ""].filter(Boolean).join("\n\n");
    const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-lite-latest:generateContent", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": this.apiKey },
      body: JSON.stringify({ systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
        contents: [{ role: "user", parts: [{ text: input }] }], generationConfig: { maxOutputTokens: 700 } }),
      cache: "no-store",
      signal: AbortSignal.timeout(25000),
    });
    if (!response.ok) throw new Error(`Gemini request failed: ${response.status}`);
    const result = z.object({ candidates: z.array(z.object({ content: z.object({
      parts: z.array(z.object({ text: z.string().optional() }).passthrough()),
    }).optional() }).passthrough()).optional() }).passthrough().parse(await response.json());
    const text = result.candidates?.[0]?.content?.parts.map(part => part.text ?? "").join("").trim();
    if (!text) throw new Error("Gemini returned no text");
    return { text, grounded: Boolean(req.context), provider: this.name };
  }
}

/** Deterministic, content-grounded tutor that needs no API key — so the app is
 *  LLM-*enhanced*, never LLM-*dependent*. Composes answers from graph facts. */
export class FallbackProvider implements LLMProvider {
  name = "offline";

  async tutor(req: TutorRequest): Promise<TutorResponse> {
    const f = req.facts;
    if (f && f.type === "kanji")
      return { text: this.kanji(f, req.kind), grounded: true, provider: `${this.name}` };
    if (f && f.type === "grammar") {
      const text =
        req.kind === "CORRECT_SENTENCE"
          ? this.checkSentence(f, req.message ?? "")
          : this.grammar(f, req.kind);
      return { text, grounded: true, provider: this.name };
    }
    return {
      text: "The full conversational tutor turns on when an ANTHROPIC_API_KEY is set. In the meantime: study one reading at a time, and send this item to your review queue so spaced repetition locks it in.",
      grounded: false,
      provider: this.name,
    };
  }

  private grammar(f: GrammarFacts, kind: string): string {
    switch (kind) {
      case "EXAMPLES":
        return f.examples.length
          ? `Examples of ${f.title}:\n` +
              f.examples.map((e) => `• ${e.japanese}\n  ${e.english}`).join("\n")
          : `No example sentences are linked to ${f.title} yet.`;
      case "WHY_USED":
        return `${f.title} is used because: ${f.summary} Pattern: ${f.structure}.${
          f.usageNotes ? ` ${f.usageNotes}` : ""
        }`;
      case "SIMPLER":
        return `In short: ${f.summary} Build it as ${f.structure}.`;
      case "HARDER":
        return `${f.explanation}${f.commonMistakes ? ` Watch out: ${f.commonMistakes}` : ""}`;
      default:
        return `${f.title} — ${f.structure}. ${f.explanation}${
          f.commonMistakes ? ` Common mistake: ${f.commonMistakes}` : ""
        }`;
    }
  }

  /**
   * Offline sentence check. Without a model there is no real correction, so
   * rather than pretend, this runs the checks that *are* decidable — does the
   * sentence use the target pattern, is it actually in Japanese script, is it
   * terminated — and hands back the reference material to self-check against.
   * Being clear about which of those it is matters more than sounding fluent.
   */
  private checkSentence(f: GrammarFacts, sentence: string): string {
    const s = sentence.trim();
    if (!s) return "Write a sentence first, then I'll check it.";

    const hasJapanese = /[぀-ヿ一-龯]/.test(s);
    // The pattern's literal kana/kanji markers, e.g. 「〜ている」→ ている
    const markers = (f.structure.match(/[぀-ヿ一-龯]+/g) ?? []).filter((m) => m.length >= 1);
    const used = markers.filter((m) => s.includes(m));
    const terminated = /[。！？!?]$/.test(s);

    const lines = [`You wrote: ${s}`, ""];
    lines.push(
      hasJapanese
        ? "✓ Written in Japanese script."
        : "✗ No kana or kanji found — write the sentence in Japanese.",
    );
    lines.push(
      used.length
        ? `✓ Uses the target pattern (${used.join("、")}).`
        : `✗ I can't find ${f.title} in your sentence. The pattern is ${f.structure}.`,
    );
    lines.push(
      terminated ? "✓ Ends with sentence-final punctuation." : "· Consider ending with 。",
    );
    lines.push("");
    lines.push(`Reference — ${f.title}: ${f.summary}`);
    if (f.commonMistakes) lines.push(`Common mistake: ${f.commonMistakes}`);
    if (f.examples.length)
      lines.push(`Model sentence: ${f.examples[0]!.japanese} (${f.examples[0]!.english})`);
    lines.push("");
    lines.push(
      "These are structural checks only. Set ANTHROPIC_API_KEY for full corrections with natural rephrasing.",
    );
    return lines.join("\n");
  }

  private kanji(f: KanjiFacts, kind: string): string {
    const on = f.on.length ? `On'yomi ${f.on.join("、")}` : "";
    const kun = f.kun.length ? `Kun'yomi ${f.kun.join("、")}` : "";
    const readings = [on, kun].filter(Boolean).join("; ");
    switch (kind) {
      case "EXAMPLES":
        return f.compounds.length
          ? `Example words with ${f.literal}:\n` +
              f.compounds
                .map((c) => `• ${c.word}（${c.reading}）— ${c.meanings.join(", ")}`)
                .join("\n")
          : `No linked example words yet for ${f.literal}. Import JMdict to expand coverage.`;
      case "WHY_USED":
        return `${f.literal} carries the sense of “${f.meanings[0]}”. It appears in words like ${
          f.compounds[0]?.word ?? "—"
        }, where that core meaning shows through.`;
      case "SIMPLER":
        return `Simple version: ${f.literal} = “${f.meanings[0]}”. ${readings}. ${f.strokeCount} strokes.`;
      case "HARDER":
        return `${f.literal} — full readings: ${readings || "—"}. Contrast its on'yomi (used in compounds) with its kun'yomi (used standalone or with okurigana). ${
          f.mnemonic ?? ""
        }`;
      default:
        return `${f.literal} means “${f.meanings.join(", ")}”. ${readings}. ${f.strokeCount} strokes${
          f.jlpt ? `, JLPT ${f.jlpt}` : ""
        }.${f.mnemonic ? ` Mnemonic: ${f.mnemonic}` : ""}`;
    }
  }
}

export function getProvider(): LLMProvider {
  const provider = process.env.LLM_PROVIDER ?? "anthropic";
  if (provider === "gemini" && process.env.GEMINI_API_KEY) return new GeminiProvider(process.env.GEMINI_API_KEY);
  const key = process.env.ANTHROPIC_API_KEY;
  if (provider === "anthropic" && key) {
    return new AnthropicProvider(key, process.env.LLM_MODEL ?? "claude-sonnet-4-6");
  }
  return new FallbackProvider();
}
