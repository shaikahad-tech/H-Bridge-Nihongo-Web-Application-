// @vitest-environment jsdom
import { axeCheck } from "@/test/ui";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import type { PracticeItemView } from "@/lib/grammar/queries";

const submit = vi.hoisted(() => vi.fn());
vi.mock("@/lib/actions/grammar", () => ({ submitGrammarAttempt: submit, setGrammarReview: vi.fn() }));

import { GrammarPractice } from "./GrammarPractice";

const progress = { state: "learning", complete: false, checkPassed: false, remaining: { recognition: 1, "guided-production": 1, contrast: 0 }, available: { recognition: 2, "guided-production": 1, contrast: 0 }, inReview: false, skipped: false, mastery: null };

const choice: PracticeItemView = {
  id: "gp:n5-wa-topic:0",
  kind: "cloze",
  stage: "recognition",
  prompt: "Choose the particle that makes 私[わたし] the topic.",
  question: "私[わたし]＿＿学生[がくせい]です。",
  options: [
    { id: "a2", text: "を" },
    { id: "a1", text: "は" },
    { id: "a3", text: "に" },
  ],
  pairs: [],
  target: { slug: "n5-wa-topic", title: "〜は" },
  contrast: null,
};

const order: PracticeItemView = {
  id: "gp:n5-wa-topic:2",
  kind: "order",
  stage: "guided-production",
  prompt: "Build the sentence: 'Today is Sunday.'",
  question: "Today is Sunday.",
  options: [
    { id: "t2", text: "は" },
    { id: "t9", text: "を" },
    { id: "t3", text: "日曜日[にちようび]です" },
    { id: "t1", text: "今日[きょう]" },
  ],
  pairs: [],
  target: { slug: "n5-wa-topic", title: "〜は" },
  contrast: null,
};

const match: PracticeItemView = {
  id: "gp:n5-nai-form:3",
  kind: "match",
  stage: "recognition",
  prompt: "Match each dictionary form to its ない form.",
  question: "",
  options: [
    { id: "r2", text: "来[こ]ない" },
    { id: "r1", text: "しない" },
  ],
  pairs: [
    { questionId: "q0", left: "する" },
    { questionId: "q1", left: "来[く]る" },
  ],
  target: { slug: "n5-nai-form", title: "ない形" },
  contrast: null,
};

// Each test sets its own implementation. (Clearing the spy between tests makes
// vitest 2.1 report a handled rejected promise as a test failure.)

describe("GrammarPractice", () => {
  it("works with the keyboard alone and explains every option", async () => {
    submit.mockResolvedValue({
      ok: true,
      grammarSlug: "n5-wa-topic",
      progress,
      result: {
        ok: true,
        kind: "choice",
        correct: false,
        correctId: "a1",
        explanation: "The sentence is about 私, so 私 takes the topic marker は.",
        options: [
          { id: "a1", text: "は", isCorrect: true, chosen: false, feedback: "は marks 私 as the topic." },
          { id: "a2", text: "を", isCorrect: false, chosen: true, feedback: "を marks the object of an action verb." },
          { id: "a3", text: "に", isCorrect: false, chosen: false, feedback: "に marks a time or a destination." },
        ],
      },
    });
    const user = userEvent.setup();
    const { container } = render(<GrammarPractice items={[choice, order]} context="lesson" />);
    await axeCheck(container);

    // Japanese is marked up for screen readers, with ruby furigana.
    const ja = container.querySelector('legend [lang="ja"] ruby');
    expect(ja?.textContent).toBe("私わたし");
    expect(screen.getAllByText("blank", { selector: ".sr-only" }).length).toBe(1);

    const check = screen.getByRole("button", { name: /check answer/i });
    expect(check).toBeDisabled();
    await user.tab(); // first radio
    await user.keyboard("{ArrowDown}{ArrowUp}"); // native radio group: arrows choose
    expect(screen.getAllByRole("radio")[0]).toBeChecked();
    await user.keyboard("{Enter}"); // submits the form
    expect(submit).toHaveBeenCalledWith({ exerciseId: choice.id, context: "lesson", response: { kind: "choice", answerId: "a2" } });

    // Status is text + icon, not colour alone; every option has its feedback.
    await screen.findByText("Not quite");
    expect(screen.getByText("Your choice")).toBeInTheDocument();
    expect(screen.getByText("Answer")).toBeInTheDocument();
    for (const fb of ["は marks 私 as the topic.", "を marks the object of an action verb.", "に marks a time or a destination."])
      expect(container).toHaveTextContent(fb);
    expect(container).toHaveTextContent("Why: The sentence is about 私, so 私 takes the topic marker は.");
    // The verdict is announced; focus moves to "Next question".
    expect(screen.getByRole("status")).toHaveTextContent(/Not quite/);
    await waitFor(() => expect(screen.getByRole("button", { name: /next question/i })).toHaveFocus());
    await axeCheck(container);

    // Enter moves on; focus goes to the next prompt.
    await user.keyboard("{Enter}");
    expect(screen.getByText("Question 2 of 2")).toBeInTheDocument();
    await waitFor(() => expect(document.activeElement?.textContent).toMatch(/Build the sentence/));
  });

  it("builds a sentence by tapping words, then shows the right order and every word's feedback", async () => {
    submit.mockResolvedValue({
      ok: true,
      grammarSlug: "n5-wa-topic",
      progress,
      result: {
        ok: true,
        kind: "order",
        correct: true,
        firstWrong: null,
        expected: [
          { id: "t1", text: "今日[きょう]" },
          { id: "t2", text: "は" },
          { id: "t3", text: "日曜日[にちようび]です" },
        ],
        explanation: "Topic + は + comment.",
        tokens: [
          { id: "t1", text: "今日[きょう]", isCorrect: true, chosen: true, feedback: "The topic comes first." },
          { id: "t2", text: "は", isCorrect: true, chosen: true, feedback: "は follows the topic it marks." },
          { id: "t3", text: "日曜日[にちようび]です", isCorrect: true, chosen: true, feedback: "The comment ends the sentence." },
          { id: "t9", text: "を", isCorrect: false, chosen: false, feedback: "を marks an object; there is no action here." },
        ],
      },
    });
    const user = userEvent.setup();
    const { container } = render(<GrammarPractice items={[order]} context="lesson" />);
    const words = within(screen.getByRole("list", { name: "Words to choose from" }));
    await user.click(words.getByRole("button", { name: /今日/ }));
    await user.click(words.getByRole("button", { name: /^は$/ }));
    // Taking a word back works too.
    await user.click(screen.getByRole("button", { name: /は, position 2. Remove/ }));
    await user.click(words.getByRole("button", { name: /^は$/ }));
    await user.click(words.getByRole("button", { name: /日曜日/ }));
    expect(screen.getByRole("status").textContent).toMatch(/Added/);
    await user.click(screen.getByRole("button", { name: /check answer/i }));
    expect(submit).toHaveBeenCalledWith(expect.objectContaining({ response: { kind: "order", answerIds: ["t1", "t2", "t3"] } }));
    await screen.findByText("Correct");
    expect(container).toHaveTextContent("を marks an object; there is no action here.");
    expect(screen.getByText("(not needed)")).toBeInTheDocument();
    await axeCheck(container);
  });

  it("matches with native selects, showing readings the select can't render as ruby", async () => {
    submit.mockResolvedValue({
      ok: true,
      grammarSlug: "n5-nai-form",
      progress,
      result: {
        ok: true,
        kind: "match",
        correct: true,
        explanation: "Irregular verbs.",
        pairs: [
          { questionId: "q0", left: "する", correctId: "r1", chosenId: "r1", correct: true, feedback: "する is irregular: しない." },
          { questionId: "q1", left: "来[く]る", correctId: "r2", chosenId: "r2", correct: true, feedback: "来る becomes こない." },
        ],
      },
    });
    const user = userEvent.setup();
    const { container } = render(<GrammarPractice items={[match]} context="lesson" />);
    // One per select: the reading is spelled out because <option> can't hold ruby.
    expect(screen.getAllByRole("option", { name: "来（こ）ない" })).toHaveLength(2);
    const selects = screen.getAllByRole("combobox");
    await user.selectOptions(selects[0]!, "r1");
    await user.selectOptions(selects[1]!, "r2");
    await user.click(screen.getByRole("button", { name: /check answer/i }));
    expect(submit).toHaveBeenCalledWith(expect.objectContaining({ response: { kind: "match", pairs: [{ questionId: "q0", answerId: "r1" }, { questionId: "q1", answerId: "r2" }] } }));
    await screen.findByText("Correct");
    await axeCheck(container);
  });

  it("shows a clear error and keeps the answer when the server can't be reached", async () => {
    submit.mockImplementation(async () => {
      throw new Error("offline");
    });
    const user = userEvent.setup();
    render(<GrammarPractice items={[choice]} context="lesson" />);
    await user.click(screen.getAllByRole("radio")[1]!);
    await user.click(screen.getByRole("button", { name: /check answer/i }));
    expect(await screen.findByRole("alert")).toHaveTextContent(/couldn't reach the server/i);
    expect(screen.getAllByRole("radio")[1]).toBeChecked();
    expect(screen.getByRole("button", { name: /check answer/i })).toBeEnabled();
  });

  it("explains refusals instead of failing silently", async () => {
    submit.mockResolvedValue({ ok: false, error: "unauthenticated" });
    const user = userEvent.setup();
    render(<GrammarPractice items={[choice]} context="lesson" />);
    await user.click(screen.getAllByRole("radio")[0]!);
    await user.click(screen.getByRole("button", { name: /check answer/i }));
    expect(await screen.findByRole("alert")).toHaveTextContent(/sign in/i);
  });

  it("has an informative empty state", () => {
    render(<GrammarPractice items={[]} context="lesson" />);
    expect(screen.getByText(/no practice items yet/i)).toBeInTheDocument();
  });

  it("summarises the set and offers the missed items again", async () => {
    submit.mockResolvedValue({
      ok: true,
      grammarSlug: "n5-wa-topic",
      progress: { ...progress, state: "learning" },
      result: { ok: true, kind: "choice", correct: false, correctId: "a1", explanation: "x".repeat(12), options: [] },
    });
    const user = userEvent.setup();
    render(<GrammarPractice items={[choice]} context="lesson" finishHref="/grammar/next" finishLabel="Next point" />);
    await user.click(screen.getAllByRole("radio")[0]!);
    await user.click(screen.getByRole("button", { name: /check answer/i }));
    await user.click(await screen.findByRole("button", { name: /see results/i }));
    expect(await screen.findByRole("heading", { name: "0 of 1 correct" })).toHaveFocus();
    expect(screen.getByRole("link", { name: /next point/i })).toHaveAttribute("href", "/grammar/next");
    await user.click(screen.getByRole("button", { name: /try the missed one again/i }));
    expect(screen.getByText("Question 1 of 1")).toBeInTheDocument();
    expect(screen.getAllByRole("radio").every((r) => !(r as HTMLInputElement).checked)).toBe(true);
  });
});
