/**
 * Role-play graphs (pure; unit-tested). A role-play is a list of turns; the
 * first is the start. Partner turns name the next turn; learner turns offer
 * one or more intents, each leading to a next turn or ending the dialogue.
 */
import type { RolePlayItem, RolePlayTurn } from "./contract";

export interface GraphIssue {
  code: "roleplay.keys" | "roleplay.next" | "roleplay.unreachable" | "roleplay.cycle" | "roleplay.turn" | "roleplay.learner";
  message: string;
}

const nexts = (t: RolePlayTurn): string[] =>
  t.who === "partner" ? (t.next ? [t.next] : []) : (t.intents ?? []).flatMap((i) => (i.next ? [i.next] : []));

export function rolePlayIssues(item: RolePlayItem): GraphIssue[] {
  const out: GraphIssue[] = [];
  const byKey = new Map<string, RolePlayTurn>();
  for (const t of item.turns) {
    if (byKey.has(t.key)) out.push({ code: "roleplay.keys", message: `turn key "${t.key}" is used twice` });
    byKey.set(t.key, t);
    if (t.who === "partner") {
      if (!t.line) out.push({ code: "roleplay.turn", message: `partner turn "${t.key}" has no line` });
      if (t.intents?.length) out.push({ code: "roleplay.turn", message: `partner turn "${t.key}" cannot have intents` });
    } else {
      if (t.line) out.push({ code: "roleplay.turn", message: `learner turn "${t.key}" cannot have a partner line` });
      if (!t.hint?.trim()) out.push({ code: "roleplay.turn", message: `learner turn "${t.key}" needs a hint` });
      if (!t.intents?.length) out.push({ code: "roleplay.turn", message: `learner turn "${t.key}" needs at least one intent` });
      for (const [i, it] of (t.intents ?? []).entries()) {
        if (!it.label.trim()) out.push({ code: "roleplay.turn", message: `learner turn "${t.key}" intent ${i + 1} needs a label` });
        if (!it.models.length) out.push({ code: "roleplay.turn", message: `learner turn "${t.key}" intent ${i + 1} needs a model answer` });
      }
    }
  }
  for (const t of item.turns)
    for (const n of nexts(t)) if (!byKey.has(n)) out.push({ code: "roleplay.next", message: `turn "${t.key}" leads to missing turn "${n}"` });
  if (!item.turns.length) return [...out, { code: "roleplay.turn", message: "no turns" }];

  // Reachable from the start, and no cycles (every path ends).
  const seen = new Set<string>();
  const onPath = new Set<string>();
  let cycle = false;
  const visit = (key: string) => {
    if (onPath.has(key)) {
      cycle = true;
      return;
    }
    if (seen.has(key)) return;
    seen.add(key);
    onPath.add(key);
    const t = byKey.get(key);
    if (t) for (const n of nexts(t)) visit(n);
    onPath.delete(key);
  };
  visit(item.turns[0]!.key);
  if (cycle) out.push({ code: "roleplay.cycle", message: "the dialogue loops back on itself — every path must end" });
  for (const t of item.turns) if (!seen.has(t.key)) out.push({ code: "roleplay.unreachable", message: `turn "${t.key}" can never be reached` });

  // Every path gives the learner at least two turns to speak.
  const minLearner = (key: string, depth = 0): number => {
    const t = byKey.get(key);
    if (!t || depth > 50) return 0;
    const here = t.who === "learner" ? 1 : 0;
    const ns = nexts(t);
    if (t.who === "learner" && (t.intents ?? []).some((i) => !i.next)) return here;
    return here + (ns.length ? Math.min(...ns.map((n) => minLearner(n, depth + 1))) : 0);
  };
  if (!cycle && minLearner(item.turns[0]!.key) < 2) out.push({ code: "roleplay.learner", message: "every path must give the learner at least two turns" });
  return out;
}

/** Number of learner turns on the longest path (for the library card). */
export function learnerTurns(item: RolePlayItem): number {
  return item.turns.filter((t) => t.who === "learner").length;
}
