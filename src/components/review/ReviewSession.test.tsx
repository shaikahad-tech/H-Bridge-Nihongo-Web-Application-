// @vitest-environment jsdom
import { axeCheck } from "@/test/ui";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import type { ReviewCard } from "@/lib/review/cards";

vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: vi.fn(), push: vi.fn() }) }));
const grade = vi.hoisted(() => vi.fn(async () => ({ ok: true })));
vi.mock("@/lib/actions/review", () => ({ gradeReviewItem: grade }));

import { ReviewSession } from "./ReviewSession";

const grammarCard: ReviewCard = {
  id: "r1",
  itemType: "GRAMMAR",
  itemRef: "grammar:7",
  prompt: "〜は",
  reading: null,
  answer: "は marks the topic — what the rest of the sentence is about.",
  audioUrl: null,
  status: "NEW",
  dueAt: new Date().toISOString(),
  grammar: {
    slug: "n5-wa-topic",
    formation: "Noun + は + comment（as a particle, は is pronounced わ）",
    example: { japanese: "私は学生です。", furigana: "<ruby>私<rt>わたし</rt></ruby>は<ruby>学生<rt>がくせい</rt></ruby>です。", english: "I'm a student." },
  },
};
const vocabCard: ReviewCard = {
  id: "r2",
  itemType: "VOCABULARY",
  itemRef: "vocabulary:3",
  prompt: "水",
  reading: "みず",
  answer: "water",
  audioUrl: null,
  status: "REVIEW",
  dueAt: new Date().toISOString(),
};

describe("ReviewSession", () => {
  it("shows a grammar card's pattern, then its meaning, formation and a concise example", async () => {
    const user = userEvent.setup();
    const { container } = render(<ReviewSession cards={[grammarCard, vocabCard]} />);
    expect(screen.getByText("〜は")).toBeInTheDocument();
    expect(screen.getByText(/recall what it means and how it's formed/i)).toBeInTheDocument();
    await user.keyboard(" ");
    expect(screen.getByText(grammarCard.answer)).toBeInTheDocument();
    expect(screen.getByText("Formation")).toBeInTheDocument();
    expect(container.querySelector('[lang="ja"] ruby')).not.toBeNull();
    expect(screen.getByText("I'm a student.")).toBeInTheDocument();
    expect(screen.queryByText("—")).not.toBeInTheDocument();
    await axeCheck(container);

    // Regression: the next (vocabulary) card keeps its own front and back.
    await user.keyboard("3");
    expect(grade).toHaveBeenCalledWith("r1", 2, expect.any(String));
    expect(await screen.findByText("水")).toBeInTheDocument();
    expect(screen.getByText(/recall the reading and meaning/i)).toBeInTheDocument();
    await user.keyboard(" ");
    expect(screen.getByText("みず")).toBeInTheDocument();
    expect(screen.getByText("water")).toBeInTheDocument();
    expect(screen.queryByText("Formation")).not.toBeInTheDocument();
  });
});
