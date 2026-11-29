// @vitest-environment jsdom
/**
 * Listen-along is optional (release gate R3): it plays generated MP3s when
 * they exist, falls back to the browser's voice, and says so plainly when
 * neither is available — reading works the same either way.
 */
import { act, cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const audio = vi.hoisted(() => ({ ids: new Set<string>(), played: [] as string[] }));
const speech = vi.hoisted(() => ({ supported: true, spoken: [] as string[] }));
vi.mock("@/lib/listeningAudio", () => ({
  audioManifest: async () => audio.ids,
  playClipFile: async (id: string) => {
    audio.played.push(id);
    return true;
  },
}));
vi.mock("@/lib/useJapaneseSpeech", () => ({
  useJapaneseSpeech: () => ({
    supported: speech.supported,
    ready: true,
    quality: "standard",
    speak: async (text: string) => {
      speech.spoken.push(text);
    },
    cancel: () => {},
  }),
}));

import { audioId } from "@/lib/audioId";
import { ListenAlong, READING_SPEAKER } from "./ListenAlong";

const blocks = [
  { index: 0, plain: "最初の段落です。" },
  { index: 1, plain: "二つ目の段落です。" },
];

describe("ListenAlong", () => {
  beforeEach(() => {
    audio.ids = new Set();
    audio.played = [];
    speech.supported = true;
    speech.spoken = [];
  });
  afterEach(cleanup);

  it("reads every paragraph with the browser voice when no files exist, highlighting each in turn", async () => {
    const current: (number | null)[] = [];
    render(<ListenAlong blocks={blocks} onCurrent={(i) => current.push(i)} />);
    await act(async () => {});
    expect(screen.getByText("Using your browser's basic voice.")).toBeTruthy();
    await userEvent.click(screen.getByRole("button", { name: "Listen" }));
    expect(speech.spoken).toEqual(["最初の段落です。", "二つ目の段落です。"]);
    expect(current).toEqual([0, 1, null]);
  });

  it("prefers the generated neural-voice files when they exist", async () => {
    audio.ids = new Set(blocks.map((b) => audioId(READING_SPEAKER, b.plain)));
    render(<ListenAlong blocks={blocks} onCurrent={() => {}} />);
    await act(async () => {});
    await userEvent.click(screen.getByRole("button", { name: "Listen" }));
    expect(audio.played).toEqual(blocks.map((b) => audioId(READING_SPEAKER, b.plain)));
    expect(speech.spoken).toEqual([]);
  });

  it("explains that audio is unavailable without blocking reading", async () => {
    speech.supported = false;
    render(<ListenAlong blocks={blocks} onCurrent={() => {}} />);
    await act(async () => {});
    expect(screen.queryByRole("button", { name: "Listen" })).toBeNull();
    expect(screen.getByText(/reading works the same without it/)).toBeTruthy();
  });
});
