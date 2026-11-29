// @vitest-environment jsdom
import { setReducedMotion } from "@/test/ui";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import type { ReviewCard } from "@/lib/review/cards";

// framer-motion reads the OS setting once, so set it before anything renders.
setReducedMotion(true);

vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: vi.fn(), push: vi.fn() }) }));
vi.mock("@/lib/actions/review", () => ({ gradeReviewItem: vi.fn(async () => ({ ok: true })) }));

import { ReviewSession } from "./ReviewSession";

const card: ReviewCard = {
  id: "r1",
  itemType: "GRAMMAR",
  itemRef: "grammar:7",
  prompt: "〜は",
  reading: null,
  answer: "は marks the topic.",
  audioUrl: null,
  status: "NEW",
  dueAt: new Date().toISOString(),
  grammar: { slug: "n5-wa-topic", formation: "Noun + は", example: null },
};

describe("ReviewSession with reduced motion", () => {
  it("drops the swipe gesture and its hint; grading stays one key or one tap away", async () => {
    const user = userEvent.setup();
    render(<ReviewSession cards={[card]} />);
    await user.keyboard(" ");
    expect(screen.queryByText(/swipe the card/i)).not.toBeInTheDocument();
    for (const label of ["Again", "Hard", "Good", "Easy"]) expect(screen.getByRole("button", { name: new RegExp(label) })).toBeInTheDocument();
  });
});
