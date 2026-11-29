/**
 * The Japanese text units of a speaking item (pure). Word boundaries, the
 * vocabulary check and the reading check work per unit, exactly as in
 * Reading (src/lib/reading/units.ts).
 *
 * Unit keys name where the text sits: "cue", "situation", "model.0",
 * "choice.2", "line.3", "instruction", "step.1.cue", "step.1.answer",
 * "scenario", "partner", "turn.<key>", "turn.<key>.<intent>.<model>",
 * "task", "keyword.0", "point.0", "source.0", "prompt", "frame.0",
 * "connector.0", "pair.0.a", "pair.0.b", "titleJa".
 * Read-aloud items reuse a Reading passage, which Reading validates.
 */
import { plainOf } from "@/lib/reading/annotate";
import type { TextUnit } from "@/lib/reading/units";
import type { Line, SpeakingItem } from "./contract";

export function itemUnits(item: SpeakingItem): TextUnit[] {
  const units: TextUnit[] = [];
  const add = (key: string, annotated: string, body = true) => units.push({ key, annotated, plain: plainOf(annotated), body });
  add("titleJa", item.titleJa, false);
  switch (item.kind) {
    case "quick-response":
    case "verbal-expression":
      add(item.kind === "quick-response" ? "cue" : "situation", item.kind === "quick-response" ? item.cue.jp : item.situation.jp);
      item.models.forEach((m, i) => add(`model.${i}`, m.jp));
      item.choices.forEach((c, i) => add(`choice.${i}`, c.jp, false));
      break;
    case "shadowing":
      item.lines.forEach((l, i) => add(`line.${i}`, l.jp));
      break;
    case "pattern":
      add("instruction", item.instruction.jp, false);
      item.steps.forEach((s, i) => {
        add(`step.${i}.cue`, s.cue.jp);
        add(`step.${i}.answer`, s.answer.jp);
      });
      break;
    case "role-play":
      add("scenario", item.scenario.jp);
      add("partner", item.partner, false);
      for (const t of item.turns) {
        if (t.line) add(`turn.${t.key}`, t.line.jp);
        t.intents?.forEach((it, i) => it.models.forEach((m, j) => add(`turn.${t.key}.${i}.${j}`, m.jp)));
      }
      break;
    case "read-aloud":
      break;
    case "retell":
      if ("text" in item.from) item.from.text.forEach((l, i) => add(`source.${i}`, l.jp));
      add("task", item.task.jp, false);
      item.keywords.forEach((k, i) => add(`keyword.${i}`, k.jp, false));
      item.points.forEach((p, i) => add(`point.${i}`, p.jp, false));
      add("model", item.model.jp);
      break;
    case "speech":
      add("prompt", item.prompt.jp);
      item.frame.forEach((f, i) => add(`frame.${i}`, f.jp, false));
      item.connectors.forEach((c, i) => add(`connector.${i}`, c.jp, false));
      item.keywords.forEach((k, i) => add(`keyword.${i}`, k.jp, false));
      add("model", item.model.jp);
      break;
    case "pronunciation":
      item.pairs.forEach((p, i) => {
        add(`pair.${i}.a`, p.a.jp);
        add(`pair.${i}.b`, p.b.jp);
      });
      break;
  }
  return units;
}

/**
 * Every line a learner hears in an item, for model audio: the audio speaker
 * label ("speaking", or the source's label for reused lines), the plain text,
 * and the role shown on screen (a voice hint for the audio generator).
 */
export function itemAudioLines(item: SpeakingItem): { speaker: string; plain: string; role?: string }[] {
  const out: { speaker: string; plain: string; role?: string }[] = [];
  const own = (annotated: string, speaker = "speaking", role?: string) => out.push({ speaker, plain: plainOf(annotated).trim(), ...(role ? { role } : {}) });
  const line = (l: Line) => own(l.jp, l.audioSpeaker ?? "speaking", l.speaker);
  switch (item.kind) {
    case "quick-response":
      line(item.cue);
      item.models.forEach((m) => own(m.jp));
      item.choices.forEach((c) => own(c.jp));
      break;
    case "verbal-expression":
      line(item.situation);
      item.models.forEach((m) => own(m.jp));
      item.choices.forEach((c) => own(c.jp));
      break;
    case "shadowing":
      item.lines.forEach(line);
      break;
    case "pattern":
      item.steps.forEach((s) => {
        line(s.cue);
        own(s.answer.jp);
      });
      break;
    case "role-play":
      for (const t of item.turns) {
        if (t.line) line(t.line);
        t.intents?.forEach((it) => it.models.forEach((m) => own(m.jp)));
      }
      break;
    case "retell":
      if ("text" in item.from) item.from.text.forEach(line);
      own(item.model.jp);
      break;
    case "speech":
      line(item.prompt);
      own(item.model.jp);
      break;
    case "pronunciation":
      item.pairs.forEach((p) => {
        own(p.a.jp);
        own(p.b.jp);
      });
      break;
    case "read-aloud":
      break;
  }
  return out.filter((l) => l.plain);
}
