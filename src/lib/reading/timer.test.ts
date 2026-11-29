import { describe, expect, it } from "vitest";
import { clock, dueAnnouncement, initialTimer, isOverTime, limitOf, markAnnounced, remaining, spokenDuration, timerReducer, type TimerState } from "./timer";

/** Tick second by second, collecting the announcements a screen reader would hear. */
function run(s: TimerState, seconds: number) {
  const said: string[] = [];
  for (let i = 0; i < seconds; i++) {
    s = timerReducer(s, { type: "tick", seconds: 1 });
    const a = dueAnnouncement(s);
    if (a) {
      said.push(a.id);
      s = markAnnounced(s, a.id);
    }
  }
  return { s, said };
}

describe("reading timer", () => {
  it("counts only while running", () => {
    let s = initialTimer(600);
    s = timerReducer(s, { type: "tick", seconds: 5 });
    s = timerReducer(s, { type: "pause" });
    s = timerReducer(s, { type: "tick", seconds: 100 });
    expect(s.elapsed).toBe(5);
    s = timerReducer(s, { type: "resume" });
    s = timerReducer(s, { type: "tick", seconds: 1 });
    expect(s.elapsed).toBe(6);
  });

  it("announces sparse milestones, each once", () => {
    const { said, s } = run(initialTimer(1200), 1300);
    expect(said).toEqual(["half", "5min", "1min", "up"]);
    expect(isOverTime(s)).toBe(true);
  });

  it("skips the five-minute warning on short limits", () => {
    expect(run(initialTimer(240), 300).said).toEqual(["1min", "up"]);
  });

  it("extends the limit by half and re-arms only the milestones ahead", () => {
    let { s } = run(initialTimer(600), 560); // half and 1min said
    expect(s.announced).toEqual(["half", "1min"]);
    s = timerReducer(s, { type: "mode", mode: "extended" });
    expect(limitOf(s)).toBe(900);
    expect(s.announced).toEqual(["half"]); // 560 ≥ 450, so half stays said
    const rest = run(s, 400);
    expect(rest.said).toEqual(["5min", "1min", "up"]);
  });

  it("can be turned off — no limit, no announcements, never over time", () => {
    let s = timerReducer(initialTimer(60), { type: "mode", mode: "untimed" });
    const r = run(s, 500);
    s = r.s;
    expect(limitOf(s)).toBeNull();
    expect(remaining(s)).toBeNull();
    expect(r.said).toEqual([]);
    expect(isOverTime(s)).toBe(false);
  });

  it("formats time for display and speech", () => {
    expect(clock(425)).toBe("7:05");
    expect(clock(-30)).toBe("−0:30");
    expect(clock(3725)).toBe("1:02:05");
    expect(spokenDuration(500)).toBe("8 minutes 20 seconds");
    expect(spokenDuration(60)).toBe("1 minute");
    expect(spokenDuration(0)).toBe("0 seconds");
  });
});
