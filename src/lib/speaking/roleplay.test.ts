import { describe, expect, it } from "vitest";
import type { RolePlayItem } from "./contract";
import { l, m, partner, rp, you } from "./content/helpers";
import { rolePlayIssues } from "./roleplay";

const base = (turns: RolePlayItem["turns"]) =>
  rp({
    slug: "n5-rp-001-test",
    level: "N5",
    title: "Test",
    titleJa: "テスト",
    purpose: "Order a drink.",
    canDo: [19],
    scenario: l("きっさてんで　のみものを　たのみます。", "You order a drink at a café."),
    partner: "てんいん",
    turns,
  });
const codes = (item: RolePlayItem) => rolePlayIssues(item).map((i) => i.code);

describe("role-play graphs", () => {
  const ok = base([
    partner("p1", l("いらっしゃいませ。", "Welcome."), "y1"),
    you("y1", "Order a coffee.", [
      { label: "Order coffee", models: [m("コーヒーを　ください。", "A coffee, please.")], next: "p2" },
      { label: "Ask for the menu", models: [m("メニューを　ください。", "The menu, please.")], next: "p3" },
    ]),
    partner("p2", l("ホットですか。", "Hot?"), "y2"),
    partner("p3", l("どうぞ。", "Here you are."), "y2"),
    you("y2", "Answer.", [{ label: "Say yes", models: [m("はい、おねがいします。", "Yes, please.")] }]),
  ]);

  it("accepts a branching dialogue where every path ends and gives the learner two turns", () => {
    expect(rolePlayIssues(ok)).toEqual([]);
  });

  it("finds missing turns, unreachable turns and loops", () => {
    const broken = base([
      partner("p1", l("いらっしゃいませ。", "Welcome."), "y1"),
      you("y1", "Order.", [{ label: "Order", models: [m("コーヒーを　ください。", "A coffee, please.")], next: "p9" }]),
      partner("p2", l("どうぞ。", "Here you are."), "y1"),
    ]);
    expect(codes(broken)).toEqual(expect.arrayContaining(["roleplay.next", "roleplay.unreachable"]));
    const loop = base([
      partner("p1", l("いらっしゃいませ。", "Welcome."), "y1"),
      you("y1", "Order.", [{ label: "Order", models: [m("コーヒーを　ください。", "A coffee, please.")], next: "p1" }]),
    ]);
    expect(codes(loop)).toContain("roleplay.cycle");
  });

  it("requires two learner turns on every path, and well-formed turns", () => {
    const short = base([
      partner("p1", l("いらっしゃいませ。", "Welcome."), "y1"),
      you("y1", "Order.", [
        { label: "Order", models: [m("コーヒーを　ください。", "A coffee, please.")], next: "p2" },
        { label: "Leave", models: [m("また　きます。", "I'll come again.")] },
      ]),
      partner("p2", l("どうぞ。", "Here you are."), "y2"),
      you("y2", "Thank.", [{ label: "Thank", models: [m("ありがとう。", "Thanks.")] }]),
    ]);
    expect(codes(short)).toContain("roleplay.learner");
    const bad = base([
      { key: "p1", who: "partner", next: "y1" },
      { key: "y1", who: "learner", hint: "", intents: [] },
    ]);
    expect(codes(bad).filter((c) => c === "roleplay.turn").length).toBeGreaterThanOrEqual(3);
  });
});
