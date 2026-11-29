// @vitest-environment jsdom
import "@/test/ui";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import type { ReviewCard } from "@/lib/review/cards";

vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: vi.fn(), push: vi.fn() }) }));
const grade = vi.hoisted(() => vi.fn());
vi.mock("@/lib/actions/review", () => ({ gradeReviewItem: grade }));

import { ReviewSession } from "./ReviewSession";

const card = (id: string, prompt: string): ReviewCard => ({
  id,
  itemType: "VOCABULARY",
  itemRef: `vocabulary:${id}`,
  prompt,
  reading: "よみ",
  answer: "meaning",
  audioUrl: null,
  status: "REVIEW",
  dueAt: new Date().toISOString(),
});

describe("ReviewSession saving", () => {
  it("never reports a grade as saved when the server failed, and lets the learner retry", async () => {
    // First save is refused, the second is fine; the retry succeeds.
    grade.mockImplementationOnce(async () => ({ ok: false, error: "not-found" }));
    grade.mockImplementationOnce(async () => ({ ok: true }));
    grade.mockImplementationOnce(async () => ({ ok: true }));
    const user = userEvent.setup();
    render(<ReviewSession cards={[card("a", "水"), card("b", "火")]} />);
    await user.keyboard(" ");
    await user.keyboard("3");
    expect(await screen.findByRole("alert")).toHaveTextContent(/1 review wasn't saved/);
    await user.keyboard(" ");
    await user.keyboard("3");
    expect(await screen.findByRole("heading", { name: /not all saved/i })).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("1 of 2 saved");
    await user.click(screen.getByRole("button", { name: /retry saving/i }));
    await waitFor(() => expect(screen.queryByRole("alert")).not.toBeInTheDocument());
    expect(grade).toHaveBeenLastCalledWith("a", 2, grade.mock.calls[0]![2]);
    expect(screen.getByRole("heading", { name: "Session complete" })).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("2 of 2 saved");
  });

  it("treats a network error the same as a refusal", async () => {
    grade.mockImplementationOnce(async () => {
      throw new Error("offline");
    });
    const user = userEvent.setup();
    render(<ReviewSession cards={[card("c", "木")]} />);
    await user.keyboard(" ");
    await user.keyboard("1");
    expect(await screen.findByRole("alert")).toHaveTextContent(/wasn't saved/);
  });
});
