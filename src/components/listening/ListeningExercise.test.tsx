// @vitest-environment jsdom
import { axeCheck } from "@/test/ui";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

const actions = vi.hoisted(() => ({ submit: vi.fn() }));
vi.mock("@/lib/actions/listening", () => ({ submitListeningAttempt: actions.submit }));

import type { ListeningDetail } from "@/lib/content/listening";
import { ListeningExercise } from "./ListeningExercise";

globalThis.fetch = vi.fn().mockRejectedValue(new Error("offline")) as never;

const data: ListeningDetail = {
  slug: "n5-task-shopping",
  title: "At the Supermarket",
  titleJa: "スーパーで",
  summary: null,
  jlpt: "N5",
  listeningType: "課題理解",
  minutes: 2,
  lines: 1,
  situation: null,
  script: [{ speaker: "女", furigana: "パンを 買ってきて。", english: "Buy bread." }],
  questions: [
    {
      prompt: "男の 人は 何を 買いますか。",
      promptFurigana: "<ruby>男<rt>おとこ</rt></ruby>の <ruby>人<rt>ひと</rt></ruby>は <ruby>何<rt>なに</rt></ruby>を <ruby>買<rt>か</rt></ruby>いますか。",
      promptEn: "What will the man buy?",
      options: [
        { key: 2, text: "パンと たまご", furigana: "パンと たまご", gloss: "Bread and eggs" },
        { key: 1, text: "ぎゅうにゅうと パン", furigana: "ぎゅうにゅうと パン", gloss: "Milk and bread" },
        { key: 0, text: "ぎゅうにゅうと たまご", furigana: "ぎゅうにゅうと たまご", gloss: "Milk and eggs" },
      ],
    },
  ],
  last: null,
  prev: null,
  next: null,
};

describe("ListeningExercise", () => {
  it("asks in Japanese, checks on the server, then explains — and passes axe", async () => {
    const user = userEvent.setup();
    actions.submit.mockResolvedValue({ ok: true, grade: { correct: 1, total: 1, questions: [{ chosen: 1, answer: 1, isCorrect: true, explain: "卵はまだあるので、牛乳とパンだけ。" }] } });
    const { container } = render(<ListeningExercise data={data} />);
    expect(container.querySelector("p[lang=ja] rt")?.textContent).toBe("おとこ");
    expect(screen.queryByText("What will the man buy?")).not.toBeInTheDocument();
    expect(screen.queryByText("Milk and bread")).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /ぎゅうにゅうと パン/ }));
    await axeCheck(container);
    await user.click(screen.getByRole("button", { name: "Check answer" }));
    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("1 of 1 correct — saved."));
    expect(actions.submit.mock.calls[0]![0]).toMatchObject({ slug: "n5-task-shopping", answers: [1] });
    expect(screen.getByText("What will the man buy?")).toBeInTheDocument();
    expect(screen.getByText("Milk and bread")).toBeInTheDocument();
    expect(screen.getByText(/牛乳とパンだけ/)).toBeInTheDocument();
    await axeCheck(container);
  });
});

it("hides quick-response wording and disables answers before audio playback", async () => {
  const user = userEvent.setup();
  render(<ListeningExercise data={{ ...data, listeningType: "即時応答" }} />);
  await user.click(screen.getByRole("button", { name: "Audio-first practice" }));
  expect(screen.getByRole("button", { name: /Option 1/ })).toBeDisabled();
  expect(screen.queryByText("ぎゅうにゅうと パン")).not.toBeInTheDocument();
  expect(screen.queryByRole("button", { name: "Show transcript" })).not.toBeInTheDocument();
  await user.click(screen.getByRole("button", { name: "Audio-first practice" }));
  expect(screen.getByRole("button", { name: /ぎゅうにゅうと パン/ })).toBeEnabled();
});
