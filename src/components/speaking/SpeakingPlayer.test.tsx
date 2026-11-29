// @vitest-environment jsdom
import { axeCheck } from "@/test/ui";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

const actions = vi.hoisted(() => ({ submit: vi.fn(), review: vi.fn() }));
vi.mock("@/lib/actions/speaking", () => ({ submitSpeakingAttempt: actions.submit, addSpeakingToReview: actions.review }));

import { dashboardFixture, pattern, pronunciation, quickResponse, rolePlay, shadowing } from "./fixtures";
import { rolePlayGraph } from "./RolePlayer";
import { CanDoList, SpeakingLibrary, SpeakingProgress, SpeakingWeak } from "./SpeakingDashboard";
import { SpeakingPlayer } from "./SpeakingPlayer";

beforeEach(() => {
  actions.submit.mockReset();
  actions.review.mockReset();
  // No generated audio in tests: the manifest is missing.
  globalThis.fetch = vi.fn().mockRejectedValue(new Error("offline")) as never;
});

const rating = async (user: ReturnType<typeof userEvent.setup>, labels: string[]) => {
  for (const l of labels) await user.click(screen.getByRole("checkbox", { name: new RegExp(l) }));
};

describe("SpeakingPlayer — quick response", () => {
  it("runs reply → compare → exam options → save, grading on the server, and passes axe", async () => {
    const user = userEvent.setup();
    actions.submit.mockResolvedValue({
      ok: true,
      result: {
        attemptId: "at1",
        isCorrect: true,
        correctChoiceId: "sc2",
        feedback: [
          { choiceId: "sc1", isCorrect: false, feedback: "That repeats the offer as if you were the helper." },
          { choiceId: "sc2", isCorrect: true, feedback: "Right: accepting an offer." },
          { choiceId: "sc3", isCorrect: false, feedback: "どういたしまして answers thanks." },
        ],
        allChecks: true,
        comfortable: true,
      },
    });
    const { container } = render(<SpeakingPlayer item={quickResponse()} />);
    expect(screen.getByRole("note")).toHaveTextContent("Draft — not yet reviewed");
    // Like the test, the cue is heard first; the text can be shown.
    expect(screen.queryByText(/荷物/)).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Show the text" }));
    expect(container.querySelector("rt")?.textContent).toBe("にもつ");

    await user.click(screen.getByRole("button", { name: "I'm ready to answer" }));
    // No microphone in jsdom: the learner is told and can carry on.
    expect(screen.getByText(/Recording isn't available in this browser/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Compare with the model" }));
    expect(screen.getByText("Thank you. Then, yes please.")).toBeInTheDocument();

    // Options are numbered, text hidden until asked for; no correctness in the page.
    const options = screen.getByRole("group", { name: /Exam check/ });
    expect(within(options).getAllByRole("radio")).toHaveLength(3);
    expect(within(options).queryByText(/どういたしまして/)).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Check and save" })).toBeDisabled();
    await user.click(within(options).getAllByRole("radio")[1]!);
    await rating(user, ["Understood", "Natural", "Right register", "Right speed"]);
    await axeCheck(container);
    await user.click(screen.getByRole("button", { name: "Check and save" }));

    await waitFor(() => expect(screen.getByRole("heading", { name: /Comfortable/ })).toBeInTheDocument());
    const sent = actions.submit.mock.calls[0]![0];
    expect(sent).toMatchObject({ slug: "n4-qr-001-offer-help", responseMode: "spoken", choiceId: "sc2", recorded: false, promptsDone: 1 });
    expect(sent.rating).toEqual({ understood: true, natural: true, register: true, speed: true });
    // After checking, every option explains itself.
    expect(screen.getByText("That repeats the offer as if you were the helper.")).toBeInTheDocument();
    expect(screen.getByText(/どういたしまして answers thanks/)).toBeInTheDocument();
    await axeCheck(container);
  });

  it("offers a choose-only path that can't claim the spoken checks, and adds the phrase to review", async () => {
    const user = userEvent.setup();
    actions.submit.mockResolvedValue({ ok: true, result: { attemptId: "a", isCorrect: false, correctChoiceId: "sc2", feedback: [], allChecks: false, comfortable: false } });
    actions.review.mockResolvedValue({ ok: true, alreadySaved: false });
    render(<SpeakingPlayer item={quickResponse()} />);
    await user.click(screen.getByRole("button", { name: "Choose only" }));
    expect(screen.getByRole("checkbox", { name: /Natural/ })).toBeDisabled();
    await user.click(screen.getAllByRole("radio")[0]!);
    await user.click(screen.getByRole("button", { name: "Check and save" }));
    await waitFor(() => expect(screen.getByRole("heading", { name: /Not quite/ })).toBeInTheDocument());
    expect(actions.submit.mock.calls[0]![0]).toMatchObject({ responseMode: "chosen", choiceId: "sc1" });
    // The model answers appear after checking in this mode.
    expect(screen.getByText(/^Model ·/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /Add to review/ }));
    await waitFor(() => expect(screen.getByRole("button", { name: /In your review/ })).toBeDisabled());
    expect(actions.review).toHaveBeenCalledWith({ slug: "n4-qr-001-offer-help" });
  });

  it("shows a save error instead of losing the attempt", async () => {
    const user = userEvent.setup();
    actions.submit.mockResolvedValue({ ok: false, error: "unauthenticated" });
    render(<SpeakingPlayer item={quickResponse()} />);
    await user.click(screen.getByRole("button", { name: "Choose only" }));
    await user.click(screen.getAllByRole("radio")[2]!);
    await user.click(screen.getByRole("button", { name: "Check and save" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Sign in to save your practice.");
  });
});

describe("SpeakingPlayer — other kinds", () => {
  it("shadowing: speed, style, A–B range and loop; lines with speakers", async () => {
    const user = userEvent.setup();
    actions.submit.mockResolvedValue({ ok: true, result: { attemptId: "a", isCorrect: null, correctChoiceId: null, feedback: [], allChecks: false, comfortable: false } });
    const { container } = render(<SpeakingPlayer item={shadowing()} />);
    expect(screen.getByRole("button", { name: "0.8×" })).toHaveAttribute("aria-pressed", "false");
    await user.click(screen.getByRole("button", { name: "0.8×" }));
    expect(screen.getByRole("button", { name: "0.8×" })).toHaveAttribute("aria-pressed", "true");
    expect(within(screen.getByRole("list", { name: "Lines" })).getAllByRole("listitem")).toHaveLength(4);
    await user.click(screen.getByRole("checkbox", { name: "Show the text" }));
    expect(screen.queryByText("いってきます。")).not.toBeInTheDocument();
    await axeCheck(container);
    await user.click(screen.getByRole("button", { name: /I've finished/ }));
    await user.click(screen.getByRole("button", { name: "Save" }));
    await waitFor(() => expect(actions.submit).toHaveBeenCalled());
    expect(actions.submit.mock.calls[0]![0]).toMatchObject({ choiceId: null, promptsDone: 0 });
  });

  it("role-play: rebuilds the branching dialogue and walks it turn by turn", async () => {
    const g = rolePlayGraph(rolePlay());
    expect(g.start).toBe("p1");
    expect(g.learner.get("y2")!.intents.map((i) => i.label)).toEqual(["Hot", "Iced"]);

    const user = userEvent.setup();
    const { container } = render(<SpeakingPlayer item={rolePlay()} />);
    await user.click(screen.getByRole("button", { name: "Type" }));
    await user.click(screen.getByRole("button", { name: "Start the conversation" }));
    expect(await screen.findByText("Order a drink.")).toBeInTheDocument();
    await user.type(screen.getByRole("textbox"), "コーヒーをください");
    await user.click(screen.getByRole("button", { name: "Compare with the model" }));
    await user.click(screen.getByRole("button", { name: "Continue" }));
    // Second turn branches: choose what to do first.
    expect(await screen.findByText("Say which.")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Iced" }));
    await user.click(screen.getByRole("button", { name: "Compare with the model" }));
    expect(screen.getByText("Iced, please.")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Continue" }));
    expect(await screen.findByText(/The conversation is over/)).toBeInTheDocument();
    expect(screen.getByText("かしこまりました。")).toBeInTheDocument();
    await axeCheck(container);
  });

  it("pattern drill: check each step, then rate", async () => {
    const user = userEvent.setup();
    render(<SpeakingPlayer item={pattern()} />);
    expect(screen.getByRole("heading", { name: "Step 1 of 2" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Check" }));
    expect(screen.getByText("のみます")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Next step" }));
    await user.click(screen.getByRole("button", { name: "Check" }));
    await user.click(screen.getByRole("button", { name: "Finish — rate it" }));
    expect(screen.getByRole("group", { name: /How did it go/ })).toBeInTheDocument();
  });

  it("pronunciation: shows both words with their pitch pattern in text, not colour alone", async () => {
    const { container } = render(<SpeakingPlayer item={pronunciation()} />);
    expect(screen.getByText(/頭高型/)).toBeInTheDocument();
    expect(screen.getByText(/平板型/)).toBeInTheDocument();
    expect(screen.getByText(/HL\+L/)).toBeInTheDocument();
    expect(screen.getByText(/LH\+H/)).toBeInTheDocument();
    await axeCheck(container);
  });
});

describe("Speaking dashboard", () => {
  it("shows progress against targets, weak areas, Can-do status in text, and the library — and passes axe", async () => {
    const data = dashboardFixture();
    const { container } = render(
      <div>
        <h1>Speaking</h1>
        <SpeakingProgress data={data} />
        <SpeakingWeak data={data} />
        <CanDoList data={data} />
        <SpeakingLibrary data={data} />
      </div>,
    );
    expect(screen.getByRole("rowheader", { name: /Quick response/ })).toBeInTheDocument();
    expect(screen.getByText(/target 120 items/)).toBeInTheDocument();
    expect(screen.getByText(/comfortable in 25% of 8 tries/)).toBeInTheDocument();
    expect(screen.getByText(/Practised ·/)).toBeInTheDocument();
    expect(screen.queryByText(/Argue a point/)).not.toBeInTheDocument();
    expect(screen.getAllByText(/Draft/).length).toBeGreaterThan(0);
    await axeCheck(container);
  });
});
