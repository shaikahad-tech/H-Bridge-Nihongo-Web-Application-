// @vitest-environment jsdom
import { axeCheck } from "@/test/ui";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import type { GrammarDashboard as Dashboard, GrammarTrackPage, TrackView } from "@/lib/grammar/queries";

const setReview = vi.hoisted(() => vi.fn());
vi.mock("@/lib/actions/grammar", () => ({ setGrammarReview: setReview, submitGrammarAttempt: vi.fn() }));

import { GrammarDashboard, ReferenceBrowser, ResumeCard } from "./GrammarDashboard";
import { GrammarReviewButton } from "./GrammarReviewButton";
import { GrammarTrack } from "./GrammarTrack";

const counts = (total: number, complete: number) => ({ total, complete, notStarted: total - complete, learning: 0, ready: 0, retained: complete });
const prog = (state: "not-started" | "learning" | "ready-to-review" | "retained", complete = false) => ({
  state,
  complete,
  checkPassed: state !== "not-started" && state !== "learning",
  remaining: { recognition: 0, "guided-production": 0, contrast: 0 },
  available: { recognition: 2, "guided-production": 1, contrast: 1 },
  inReview: complete,
  skipped: false,
  mastery: null,
});
const vis = (learnable: boolean) => ({ listed: true, fullText: learnable, learnable, banner: learnable ? ("none" as const) : ("draft" as const) });

function track(order: number, available: boolean, complete = 0): TrackView {
  return {
    slug: `n5-track-${order}`,
    order,
    title: `Track title ${order}`,
    titleJa: "文の基本",
    outcome: "Say what something is.",
    prerequisites: "Hiragana and katakana.",
    estMinutes: 64,
    lessons: [
      {
        slug: `lesson-${order}`,
        title: "Topic and です",
        objective: "Make a polite statement.",
        estMinutes: 10,
        complete: complete === 2,
        points: [
          { id: 1, slug: "n5-wa-topic", title: "〜は", summary: "は marks the topic.", visibility: vis(available), progress: prog(complete ? "retained" : "learning", complete > 0) },
          { id: 2, slug: "n5-da-desu", title: "〜です", summary: "です is the polite copula.", visibility: vis(available), progress: prog(complete > 1 ? "ready-to-review" : "not-started", complete > 1) },
        ],
      },
    ],
    review: { slug: `n5-track-${order}-review`, title: "Track review", objective: "Mixed practice.", estMinutes: 8, points: ["n5-wa-topic", "n5-da-desu"] },
    mixed: null,
    diagnostic: null,
    counts: counts(2, complete),
    available,
    complete: complete === 2,
  };
}

function dashboard(over: Partial<Dashboard> = {}): Dashboard {
  return {
    level: "N5",
    defaultLevel: "N5",
    preview: false,
    levels: (["N5", "N4", "N3", "N2", "N1"] as const).map((level) => ({ level, listed: 10, hasTracks: level === "N5", complete: 0, total: level === "N5" ? 2 : 0 })),
    tracks: [track(1, true), track(2, false)],
    next: { kind: "start", track: "n5-track-1", trackTitle: "Track title 1", lesson: "lesson-1", lessonTitle: "Topic and です", estMinutes: 10 },
    dueGrammar: 0,
    weak: [],
    diagnostic: null,
    ...over,
  };
}

describe("Grammar dashboard", () => {
  it("puts the single next action first and hides weak areas until there is evidence", async () => {
    const { container } = render(<GrammarDashboard d={dashboard()} />);
    const resume = screen.getByRole("region", { name: "Topic and です" });
    expect(within(resume).getByRole("link", { name: /start/i })).toHaveAttribute("href", "/grammar/tracks/n5-track-1");
    expect(screen.queryByText(/worth another look/i)).not.toBeInTheDocument();
    // Level selector marks the current level for assistive tech.
    expect(screen.getByRole("link", { name: /^N5/ })).toHaveAttribute("aria-current", "page");
    // A track nobody has signed off says so in words.
    expect(screen.getByText(/in editorial review/i)).toBeInTheDocument();
    await axeCheck(container);
  });

  it("sends due grammar reviews to the review queue", () => {
    render(<ResumeCard d={dashboard({ next: { kind: "review", count: 3 }, dueGrammar: 3 })} />);
    expect(screen.getByRole("heading", { name: "Review 3 grammar points" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /start review/i })).toHaveAttribute("href", "/review?only=grammar");
  });

  it("explains a level without tracks rather than showing a blank", () => {
    render(<ResumeCard d={dashboard({ level: "N3", tracks: [], next: { kind: "none" } })} />);
    expect(screen.getByRole("heading", { name: /N3 tracks arrive in a later release/i })).toBeInTheDocument();
  });

  it("says when every open track is done but more are waiting for review", () => {
    render(<ResumeCard d={dashboard({ next: { kind: "level-complete" } })} />);
    expect(screen.getByRole("heading", { name: /finished every track that's open/i })).toBeInTheDocument();
  });

  it("shows at most three weak areas, each with a practise link", async () => {
    const weak = [1, 2, 3].map((i) => ({ slug: `p${i}`, title: `〜${i}`, accuracy: 0.4, attempts: 5, missedContrast: true, contrastLabel: "〜は / 〜が" }));
    const { container } = render(<GrammarDashboard d={dashboard({ weak })} />);
    const section = screen.getByRole("region", { name: /worth another look/i });
    expect(within(section).getAllByRole("link", { name: /practise/i })).toHaveLength(3);
    expect(within(section).getAllByRole("link", { name: /practise/i })[0]).toHaveAttribute("href", "/grammar/p1#practice");
    await axeCheck(container);
  });
});

describe("Reference browser", () => {
  it("labels every filter and handles an empty result", async () => {
    const { container } = render(
      <ReferenceBrowser level="N5" filters={{ q: "zzz" }} result={{ total: 0, page: 1, pages: 1, items: [], categories: [{ key: "sentence-structure-particles", label: "Sentence structure and particles" }] }} />,
    );
    for (const name of ["Search", "Level", "Category", "Form", "Register", "Learning state"]) expect(screen.getByLabelText(name)).toBeInTheDocument();
    expect(screen.getByText(/no grammar points match/i)).toBeInTheDocument();
    await axeCheck(container);
  });

  it("labels drafts and legacy reference points in words", () => {
    render(
      <ReferenceBrowser
        level="N5"
        filters={{}}
        result={{
          total: 2,
          page: 1,
          pages: 1,
          categories: [],
          items: [
            { slug: "a", title: "〜は", structure: "Noun + は", summary: "Topic.", jlpt: "N5", banner: "draft", category: "Sentence structure and particles", register: "Neutral", state: "not-started" },
            { slug: "b", title: "〜わけだ", structure: "…", summary: "So.", jlpt: "N2", banner: "legacy", category: null, register: null, state: "not-started" },
          ],
        }}
      />,
    );
    const cards = screen.getAllByRole("listitem");
    expect(within(cards[0]!).getByText("Draft")).toBeInTheDocument();
    expect(within(cards[1]!).getByText("Reference")).toBeInTheDocument();
  });
});

describe("Grammar track page", () => {
  const page = (t: TrackView): GrammarTrackPage => ({ level: "N5", preview: false, track: t, prev: null, next: null, resume: { lesson: "lesson-1", point: "n5-wa-topic", title: "〜は" }, diagnostic: null });

  it("shows outcome, prerequisites, duration, each point's state in words, and the final review", async () => {
    const { container } = render(<GrammarTrack data={page(track(1, true, 1))} />);
    expect(screen.getByRole("heading", { level: 1, name: "Track title 1" })).toBeInTheDocument();
    expect(screen.getByText("Say what something is.")).toBeInTheDocument();
    expect(screen.getByText("Hiragana and katakana.")).toBeInTheDocument();
    expect(screen.getByText(/About 64 minutes/)).toBeInTheDocument();
    expect(screen.getByText("Retained")).toBeInTheDocument();
    expect(screen.getByText("Not started")).toBeInTheDocument();
    expect(screen.getByRole("progressbar", { name: /progress/i })).toHaveAttribute("aria-valuenow", "1");
    expect(screen.getByRole("link", { name: /start the review/i })).toHaveAttribute("href", "/grammar/tracks/n5-track-1/practice/n5-track-1-review");
    await axeCheck(container);
  });

  it("explains a track still in editorial review and offers no practice", () => {
    render(<GrammarTrack data={page(track(2, false))} />);
    expect(screen.getByRole("note")).toHaveTextContent(/this track is in editorial review/i);
    expect(screen.queryByRole("link", { name: /start the review/i })).not.toBeInTheDocument();
    expect(screen.queryByText("Learning")).not.toBeInTheDocument();
  });
});

describe("GrammarReviewButton", () => {
  const initial = { inReview: false, skipped: false, state: "ready-to-review" as const, complete: false, checkPassed: true };

  it("adds to review and says so in a live region", async () => {
    setReview.mockResolvedValue({ ok: true, inReview: true, skipped: false, progress: prog("ready-to-review", true) });
    const user = userEvent.setup();
    const { container } = render(<GrammarReviewButton slug="n5-wa-topic" initial={initial} />);
    expect(screen.getByText(/add it to review \(or skip it\)|add it to review, or skip it/i)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /add to review/i }));
    expect(setReview).toHaveBeenCalledWith({ slug: "n5-wa-topic", intent: "add" });
    expect(await screen.findByRole("status")).toHaveTextContent(/added to your review queue/i);
    expect(screen.getByRole("button", { name: /remove from review/i })).toBeInTheDocument();
    expect(screen.getByText("Complete.")).toBeInTheDocument();
    await axeCheck(container);
  });

  it("explains a refusal", async () => {
    setReview.mockResolvedValue({ ok: false, error: "not-available" });
    const user = userEvent.setup();
    render(<GrammarReviewButton slug="n5-wo-particle" initial={initial} />);
    await user.click(screen.getByRole("button", { name: /skip for now/i }));
    expect(await screen.findByRole("status")).toHaveTextContent(/editorial review/i);
  });
});
