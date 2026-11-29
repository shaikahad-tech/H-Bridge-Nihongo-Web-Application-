import { describe, it, expect } from "vitest";
import { createCard, review, isDue, predictRetention, SRS, type Grade } from "./engine";

const fixedRng = () => 0.5; // no fuzz variance in tests
const now = new Date("2026-01-01T00:00:00Z");

function sequence(grades: Grade[], start = createCard(now)) {
  let card = start;
  let t = now;
  for (const g of grades) {
    const r = review(card, g, { now: t, rng: fixedRng });
    card = r.card;
    t = card.dueAt; // advance to when it's next due
  }
  return card;
}

describe("SRS engine", () => {
  it("creates a NEW card due immediately", () => {
    const c = createCard(now);
    expect(c.status).toBe("NEW");
    expect(isDue(c, now)).toBe(true);
    expect(c.reps).toBe(0);
  });

  it("moves a NEW card into LEARNING on a 'good' grade (sub-day interval)", () => {
    const { card } = review(createCard(now), 2, { now, rng: fixedRng });
    expect(card.status).toBe("LEARNING");
    expect(card.intervalDays).toBeLessThan(1);
  });

  it("graduates to REVIEW after completing the learning steps", () => {
    const card = sequence([2, 2]); // two 'good's = two learning steps
    expect(card.status).toBe("REVIEW");
    expect(card.intervalDays).toBeGreaterThanOrEqual(SRS.GRADUATING_INTERVAL_DAYS);
  });

  it("graduates immediately on 'easy'", () => {
    const { card } = review(createCard(now), 3, { now, rng: fixedRng });
    expect(card.status).toBe("REVIEW");
    expect(card.intervalDays).toBe(SRS.EASY_INTERVAL_DAYS);
  });

  it("grows intervals on successive 'good' reviews", () => {
    const c1 = sequence([2, 2]); // graduated, interval = 1d
    const c2 = sequence([2, 2, 2]); // one more review
    expect(c2.intervalDays).toBeGreaterThan(c1.intervalDays);
  });

  it("lapses a mature card back to LEARNING and increments lapses", () => {
    const mature = sequence([2, 2, 2, 2]);
    expect(mature.status).toBe("REVIEW");
    const { card } = review(mature, 0, { now: mature.dueAt, rng: fixedRng });
    expect(card.status).toBe("LEARNING");
    expect(card.lapses).toBe(1);
    expect(card.intervalDays).toBeLessThan(1);
  });

  it("keeps ease within bounds under repeated hard/again", () => {
    const card = sequence([2, 2, 1, 1, 0, 1, 0]);
    expect(card.ease).toBeGreaterThanOrEqual(SRS.MIN_EASE);
    expect(card.ease).toBeLessThanOrEqual(SRS.MAX_EASE);
  });

  it("raises mastery on success and drops it on lapse", () => {
    const good = sequence([2, 2, 2, 3]);
    expect(good.mastery).toBeGreaterThan(0.3);
    const { card: lapsed } = review(good, 0, { now: good.dueAt, rng: fixedRng });
    expect(lapsed.mastery).toBeLessThan(good.mastery);
  });

  it("caps intervals at the configured maximum", () => {
    const card = sequence(Array<Grade>(20).fill(3));
    expect(card.intervalDays).toBeLessThanOrEqual(SRS.MAX_INTERVAL_DAYS);
  });

  it("predicts retention within [0,1] and decays over time", () => {
    const card = sequence([2, 2, 2]);
    const rSoon = predictRetention(card, card.lastReviewedAt!);
    const rLater = predictRetention(
      card,
      new Date(card.lastReviewedAt!.getTime() + 30 * 86_400_000),
    );
    expect(rSoon).toBeGreaterThanOrEqual(0);
    expect(rSoon).toBeLessThanOrEqual(1);
    expect(rLater).toBeLessThan(rSoon);
  });
});
