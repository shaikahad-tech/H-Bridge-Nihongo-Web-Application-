// @vitest-environment jsdom
import { axeCheck, setReducedMotion } from "@/test/ui";
import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const actions = vi.hoisted(() => ({ submit: vi.fn(), addWord: vi.fn() }));
vi.mock("@/lib/actions/reading", () => ({
  submitReadingAttempt: actions.submit,
  addReadingWordToReview: actions.addWord,
  saveMockProgress: vi.fn(),
  finishReadingMock: vi.fn(),
  startReadingMock: vi.fn(),
}));

import { readerFixture, resultFixture } from "./fixtures";
import { PassageReader } from "./PassageReader";

const instruction = { text: "次[つぎ]の文章[ぶんしょう]を読[よ]んで、質問[しつもん]に答[こた]えなさい。", textExam: "次の文章を読んで、質問に答えなさい。" };
const rts = (el: Element) => [...el.querySelectorAll("rt")].map((r) => r.textContent);

beforeEach(() => {
  Element.prototype.scrollIntoView = vi.fn();
});
afterEach(() => {
  vi.useRealTimers();
});

describe("PassageReader — Study mode", () => {
  it("shows furigana and per-paragraph translations, and passes axe", async () => {
    const user = userEvent.setup();
    const { container } = render(<PassageReader passage={readerFixture()} initialMode="study" instruction={instruction} />);
    const passage = screen.getByRole("region", { name: "Passage" });
    expect(rts(passage)).toContain("ちず");
    expect(screen.getByRole("note")).toHaveTextContent("Draft — not yet reviewed");

    await user.click(screen.getByRole("button", { name: "Furigana" }));
    expect(rts(passage)).toEqual([]);
    await user.click(screen.getByRole("button", { name: "Furigana" }));

    const [first] = within(passage).getAllByRole("button", { name: "Translation" });
    expect(first).toHaveAttribute("aria-expanded", "false");
    await user.click(first!);
    expect(within(passage).getByText(/walked without a map/)).toBeInTheDocument();
    // The underlined part carries its label in text.
    expect(passage.querySelector(".reading-underline")?.textContent).toBe("それ");
    expect(passage.querySelector(".reading-ul-label")?.textContent).toBe("①");
    await axeCheck(container);
  });

  it("can be answered and checked with the keyboard alone, then explains every option", async () => {
    const user = userEvent.setup();
    actions.submit.mockResolvedValue({ ok: true, result: resultFixture() });
    setReducedMotion(true);
    const { container } = render(<PassageReader passage={readerFixture()} initialMode="study" instruction={instruction} />);

    // Native radios: focus the first option of each question, arrow keys move, Space selects.
    const groups = screen.getAllByRole("radiogroup");
    within(groups[0]!).getAllByRole("radio")[0]!.focus();
    await user.keyboard(" ");
    within(groups[1]!).getAllByRole("radio")[0]!.focus();
    await user.keyboard("{ArrowDown}");
    expect(within(groups[1]!).getAllByRole("radio")[1]).toBeChecked();

    screen.getByRole("button", { name: "Check answers" }).focus();
    await user.keyboard("{Enter}");
    await screen.findByRole("heading", { name: "1 of 2 correct" });
    expect(actions.submit).toHaveBeenCalledWith(
      expect.objectContaining({
        slug: "n3-mid-90-test",
        mode: "study",
        timer: null,
        answers: [
          { questionId: "q1", answerId: "a1" },
          { questionId: "q2", answerId: "b2" },
        ],
      }),
    );
    // Focus moves to the result; the verdict is announced.
    expect(screen.getByRole("heading", { name: "1 of 2 correct" })).toHaveFocus();
    expect(container.querySelector('[role="status"][aria-live="polite"]')?.textContent).toMatch(/Checked: 1 of 2 correct/);

    // Every option's feedback, status by text and icon (not colour alone).
    expect(screen.getAllByText(/feedback that explains this option/)).toHaveLength(8);
    expect(screen.getByText("Correct", { selector: "span" })).toBeInTheDocument();
    expect(screen.getByText("Incorrect", { selector: "span" })).toBeInTheDocument();

    // "Show in the text" highlights the proving span, scrolling without animation under reduced motion.
    const show = screen.getAllByRole("button", { name: "Show in the text" })[0]!;
    await user.click(show);
    expect(show).toHaveAttribute("aria-pressed", "true");
    const mark = screen.getByRole("region", { name: "Passage" }).querySelector("mark.reading-proof")!.cloneNode(true) as Element;
    mark.querySelectorAll("rt, rp").forEach((n) => n.remove());
    expect(mark.textContent).toBe("先日、地図を見ないで歩いた");
    await waitFor(() => expect(Element.prototype.scrollIntoView).toHaveBeenCalledWith({ behavior: "auto", block: "center" }));
    await axeCheck(container);
    setReducedMotion(false);
  });

  it("asks for every answer before checking in Study mode", async () => {
    const user = userEvent.setup();
    actions.submit.mockResolvedValue({ ok: true, result: resultFixture() });
    actions.submit.mockClear();
    render(<PassageReader passage={readerFixture()} initialMode="study" instruction={instruction} />);
    await user.click(screen.getByRole("button", { name: "Check answers" }));
    expect(screen.getByRole("alert")).toHaveTextContent("Answer every question");
    expect(actions.submit).not.toHaveBeenCalled();
  });

  it("looks words up from the keyboard list and adds them to review", async () => {
    const user = userEvent.setup();
    actions.addWord.mockResolvedValue({ ok: true, alreadySaved: false });
    render(<PassageReader passage={readerFixture()} initialMode="study" instruction={instruction} />);
    await user.click(screen.getByRole("button", { name: "Words (1)" }));
    const word = screen.getByRole("button", { name: "地図" });
    await user.click(word);
    const dialog = screen.getByRole("dialog", { name: "地図" });
    expect(dialog).toHaveFocus();
    expect(within(dialog).getByText("map")).toBeInTheDocument();
    await user.click(within(dialog).getByRole("button", { name: "Add to review" }));
    expect(actions.addWord).toHaveBeenCalledWith({ slug: "n3-mid-90-test", vocabularyId: 7 });
    await within(dialog).findByText("In your review queue");
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(word).toHaveFocus();
  });

  it("opens a tapped word in the text (pointer)", async () => {
    const user = userEvent.setup();
    const { container } = render(<PassageReader passage={readerFixture()} initialMode="study" instruction={instruction} />);
    await user.click(container.querySelector('[data-lookup="0"]')!);
    expect(screen.getByRole("dialog", { name: "地図" })).toBeInTheDocument();
  });
});

describe("PassageReader — Exam mode", () => {
  it("applies the test's furigana rule and hides study aids", async () => {
    const { container } = render(<PassageReader passage={readerFixture()} initialMode="exam" instruction={instruction} />);
    const passage = screen.getByRole("region", { name: "Passage" });
    // 看板 has an above-N3 kanji → keeps its reading; 地図 is at level → bare.
    expect(rts(passage)).toEqual(["かんばん"]);
    expect(screen.queryByRole("button", { name: "Translation" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Words/ })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Furigana" })).not.toBeInTheDocument();
    expect(container.querySelector("[data-lookup]")).toBeNull();
    expect(screen.getByRole("timer")).toHaveTextContent("5:00");
    await axeCheck(container);
  });

  it("lets the learner pause, extend or turn off the timer (WCAG 2.2.1), with sparse announcements", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: false });
    render(<PassageReader passage={readerFixture()} initialMode="exam" instruction={instruction} />);
    // The timer's own polite live region (not the per-second clock).
    const status = () => screen.getByRole("timer").closest("div.rounded-lg")!.querySelector('[role="status"]')!;
    act(() => vi.advanceTimersByTime(150_000));
    expect(screen.getByRole("timer")).toHaveTextContent("2:30");
    expect(status()).toHaveTextContent("Half the time has passed.");

    fireEvent.click(screen.getByRole("button", { name: "Pause" }));
    act(() => vi.advanceTimersByTime(60_000));
    expect(screen.getByRole("timer")).toHaveTextContent("2:30");
    expect(screen.getByText("Paused")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Resume" }));

    fireEvent.change(screen.getByRole("combobox", { name: "Limit" }), { target: { value: "extended" } });
    expect(screen.getByText("of 7:30")).toBeInTheDocument();
    expect(status()).toHaveTextContent("Time limit extended by half.");

    fireEvent.change(screen.getByRole("combobox", { name: "Limit" }), { target: { value: "untimed" } });
    act(() => vi.advanceTimersByTime(600_000));
    expect(screen.getByRole("timer")).toHaveAccessibleName(/no limit/);
    expect(screen.queryByText("Over time")).not.toBeInTheDocument();
  });

  it("warns about unanswered questions, then checks with blanks and shows the Study view", async () => {
    const user = userEvent.setup();
    actions.submit.mockResolvedValue({ ok: true, result: resultFixture({ mode: "exam", timerMode: "paced", questions: resultFixture().questions.map((q) => ({ ...q, chosenId: null, correct: false })), correct: 0 }) });
    actions.submit.mockClear();
    render(<PassageReader passage={readerFixture()} initialMode="exam" instruction={instruction} />);
    await user.click(screen.getByRole("button", { name: "Check answers" }));
    expect(screen.getByText(/2 questions are unanswered/)).toBeInTheDocument();
    expect(actions.submit).not.toHaveBeenCalled();
    await user.click(screen.getByRole("button", { name: "Check anyway" }));
    await screen.findByRole("heading", { name: "0 of 2 correct" });
    expect(actions.submit).toHaveBeenCalledWith(expect.objectContaining({ mode: "exam", timer: "paced", answers: [{ questionId: "q1", answerId: null }, { questionId: "q2", answerId: null }] }));
    expect(screen.getAllByText("Not answered")).toHaveLength(2);
    // After checking: the Study view (all readings available again).
    expect(rts(screen.getByRole("region", { name: "Passage" }))).toContain("ちず");
  });
});
