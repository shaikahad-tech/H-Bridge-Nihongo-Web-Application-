// @vitest-environment jsdom
import { axeCheck } from "@/test/ui";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

const actions = vi.hoisted(() => ({ save: vi.fn(), finish: vi.fn() }));
const router = vi.hoisted(() => ({ push: vi.fn(), replace: vi.fn() }));
vi.mock("next/navigation", () => ({ useRouter: () => router }));
vi.mock("@/lib/actions/reading", () => ({
  submitReadingAttempt: vi.fn(),
  addReadingWordToReview: vi.fn(),
  saveMockProgress: actions.save,
  finishReadingMock: actions.finish,
  startReadingMock: vi.fn(),
}));

import type { StoredTable } from "@/lib/reading/table";
import type { MockRun, ReadingDashboardData } from "@/lib/reading/types";
import { LessonQuiz } from "@/components/study/LessonQuiz";
import { readerFixture } from "./fixtures";
import { InfoTable } from "./InfoTable";
import { MockRunner } from "./MockRunner";
import { PassageBody } from "./PassageBody";
import { FormatProgressTable, MockSections, ReadingLibrary, ResumeCard } from "./ReadingDashboard";

const cell = (text: string, translation: string | null = null) => ({ text, textExam: text.replace(/\[[^\]]*\]/g, ""), plain: text.replace(/\[[^\]]*\]/g, ""), translation });

describe("情報検索 table", () => {
  const table: StoredTable = {
    caption: cell("秋[あき]の講座[こうざ]", "Autumn classes"),
    columns: [cell("講座名[こうざめい]", "Class"), cell("曜日[ようび]", "Day")],
    rows: [
      [cell("書道[しょどう]", "Calligraphy"), cell("日曜日[にちようび]", "Sunday")],
      [cell("ヨガ", "Yoga"), cell("火曜日[かようび]", "Tuesday")],
    ],
    rowHeaders: true,
  };

  it("is a real table: caption, column and row headers, marked evidence", async () => {
    const { container } = render(<InfoTable table={table} segmentIndex={1} exam={false} furigana translations={false} proofCells={["0.1"]} />);
    const t = screen.getByRole("table");
    expect(t.querySelector("caption")?.textContent).toContain("秋");
    expect(within(t).getAllByRole("columnheader")).toHaveLength(2);
    expect(within(t).getAllByRole("rowheader").map((h) => h.getAttribute("scope"))).toEqual(["row", "row"]);
    const proof = container.querySelector(".reading-proof-cell")!;
    expect(proof).toHaveTextContent(/Evidence/);
    expect(proof.textContent).toContain("日曜日");
    await axeCheck(container);
  });
});

describe("統合理解 layout", () => {
  it("shows texts Ａ and Ｂ as labelled sections", async () => {
    const base = readerFixture();
    const passage = readerFixture({
      format: "integrated",
      parts: { A: "会社員[かいしゃいん]の意見[いけん]", B: "学生[がくせい]の意見[いけん]", AExam: "会社員の意見", BExam: "学生の意見" },
      segments: [
        { ...base.segments[0]!, part: "A" },
        { ...base.segments[1]!, id: "s1", part: "B" },
      ],
    });
    const { container } = render(<PassageBody passage={passage} exam furigana={false} allTranslations={false} />);
    const a = screen.getByRole("region", { name: /Text A/ });
    const b = screen.getByRole("region", { name: /Text B/ });
    expect(a).toHaveTextContent("会社員の意見");
    expect(b).toHaveTextContent("それは楽しかった");
    await axeCheck(container);
  });
});

describe("MockRunner", () => {
  const p1 = readerFixture({ slug: "n5-short-90-a", format: "short", questions: readerFixture().questions.slice(0, 1) });
  const p2 = readerFixture({ id: "p2", slug: "n5-mid-90-b", questions: readerFixture().questions.slice(1) });
  const run: MockRun = {
    id: "mock1",
    level: "N5",
    set: 1,
    preview: false,
    timerMode: "paced",
    timeLimitSec: 1620,
    elapsedSec: 0,
    passages: [
      { attemptId: "at1", passage: p1 },
      { attemptId: "at2", passage: p2 },
    ],
    answers: {},
  };
  const instructions = { short: { text: "つぎの　ぶんしょうを　よんで", textExam: "つぎの　ぶんしょうを　よんで" }, mid: { text: "x", textExam: "x" } };

  it("saves answers as you go and hands in after confirming blanks", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    actions.save.mockResolvedValue({ ok: true, finished: false });
    actions.finish.mockResolvedValue({ ok: true, mockId: "mock1" });
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    const { container } = render(<MockRunner run={run} instructions={instructions} />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("passage 1 of 2");
    await axeCheck(container);

    await user.click(screen.getAllByRole("radio")[0]!);
    await act(async () => {
      vi.advanceTimersByTime(1000);
    });
    expect(actions.save).toHaveBeenCalled();
    const payload = actions.save.mock.calls.at(-1)![0];
    expect(payload).toMatchObject({ mockId: "mock1", timer: "paced", answers: [{ questionId: "q1", answerId: "a1" }, { questionId: "q2", answerId: null }] });
    await screen.findByText(/Saved/);

    // Move to passage 2 with the passage navigator; focus goes to the heading.
    await user.click(screen.getByRole("button", { name: /^2/ }));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("passage 2 of 2");

    await user.click(screen.getByRole("button", { name: "Hand in the section" }));
    expect(screen.getByText(/1 question is unanswered/)).toBeInTheDocument();
    expect(actions.finish).not.toHaveBeenCalled();
    await user.click(screen.getByRole("button", { name: "Hand in anyway" }));
    expect(actions.finish).toHaveBeenCalledWith(expect.objectContaining({ mockId: "mock1" }));
    await act(async () => {});
    expect(router.push).toHaveBeenCalledWith("/reading/mock/result/mock1");
    vi.useRealTimers();
  });
});

describe("Reading dashboard", () => {
  const data: ReadingDashboardData = {
    level: "N3",
    levels: [
      { level: "N5", passages: 16 },
      { level: "N4", passages: 20 },
      { level: "N3", passages: 32 },
      { level: "N2", passages: 0 },
      { level: "N1", passages: 0 },
    ],
    progress: [
      { format: "short", available: 16, done: 4, accuracy: 0.75, answered: 4, medianCpm: 52 },
      { format: "mid", available: 8, done: 0, accuracy: null, answered: 0, medianCpm: null },
    ],
    weak: [],
    weakTypes: [],
    next: { kind: "read", slug: "n3-mid-01-without-a-map", format: "mid", position: 1, ofFormat: 8 },
    nextTitle: "地図[ちず]を見[み]ないで歩[ある]く",
    mocks: [
      { set: 1, passages: 8, reviewed: 0, availability: "awaiting-review", inProgressId: null, best: null, taken: 0, read: 2 },
      { set: 2, passages: 8, reviewed: 8, availability: "scored", inProgressId: null, best: { correct: 12, total: 16, mockId: "m9" }, taken: 1, read: 0 },
    ],
    mockMinutes: 53,
    paceCpm: 48,
    myCpm: 52,
    library: [
      {
        slug: "n3-mid-01-without-a-map",
        title: "Walking without a map",
        titleJa: "地図[ちず]を見[み]ないで歩[ある]く",
        purpose: "Read an essay about a walk without a map app and find out what the writer learned.",
        format: "mid",
        genre: "essay",
        charCount: 330,
        questionCount: 3,
        paceSeconds: 480,
        types: ["reason", "reference", "author"],
        draft: true,
        status: "unread",
        last: null,
        mockSet: 1,
      },
    ],
    totals: { passages: 32, drafts: 32, read: 4 },
    preview: false,
  };

  it("shows one next action, progress, mocks and a filterable library — and passes axe", async () => {
    const { container } = render(
      <div>
        <ResumeCard data={data} />
        <FormatProgressTable data={data} />
        <MockSections data={data} />
        <ReadingLibrary data={data} filters={{ format: null, type: null, status: null }} />
      </div>,
    );
    expect(screen.getByRole("heading", { name: "Next: 中文 1 of 8" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Read" })).toHaveAttribute("href", "/reading/n3-mid-01-without-a-map");
    expect(screen.getByRole("table")).toHaveTextContent("75% (4 questions)");
    expect(screen.getByText("Waiting for editorial sign-off")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Take again/ })).toHaveAttribute("href", "/reading/mock/N3/2");
    // A library card gives a reading purpose, never a grammar inventory.
    expect(screen.getByText(/find out what the writer learned/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /理由・因果/ })).toHaveAttribute("href", expect.stringContaining("type=reason"));
    await axeCheck(container);
  });
});

describe("LessonQuiz (Grammar in context)", () => {
  const questions = [
    { prompt: "Which word means 'book'?", choices: ["ほん", "ペン", "かさ", "いす"], answerIndex: 0, explain: "本 (ほん) is book." },
    { prompt: "Which is 'pen'?", choices: ["ほん", "ペン", "かさ", "いす"], answerIndex: 1 },
  ];

  it("shuffles choices the same way every time and announces the verdict", async () => {
    const user = userEvent.setup();
    const order = (c: HTMLElement) => within(c).getAllByRole("button", { pressed: false }).map((b) => b.textContent);
    const a = render(<LessonQuiz questions={questions} seed="context-practice/n5-my-day" />);
    const first = order(a.container);
    a.unmount();
    const b = render(<LessonQuiz questions={questions} seed="context-practice/n5-my-day" />);
    expect(order(b.container)).toEqual(first);
    const q1 = within(b.container.querySelectorAll("fieldset")[0] as HTMLElement);
    await user.click(q1.getByRole("button", { name: /ほん/ }));
    expect(q1.getByRole("status")).toHaveTextContent("Correct.");
    expect(b.container).not.toHaveTextContent("review queue");
    await axeCheck(b.container);
  });
});
