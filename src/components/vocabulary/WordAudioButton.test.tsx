// @vitest-environment jsdom
import "@/test/ui";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { WordAudioButton } from "./WordAudioButton";

describe("WordAudioButton", () => {
  it("falls back to the speech voice once when a recording both errors and refuses to play", async () => {
    const speak = vi.fn();
    Object.assign(window, {
      speechSynthesis: { speak, cancel: vi.fn() },
      SpeechSynthesisUtterance: class {
        lang = "";
        rate = 1;
        onend: (() => void) | null = null;
        onerror: (() => void) | null = null;
        constructor(public text: string) {}
      },
    });
    let instance: { onerror: (() => void) | null } | null = null;
    class FakeAudio {
      onended: (() => void) | null = null;
      onerror: (() => void) | null = null;
      constructor() {
        instance = this;
      }
      play() {
        this.onerror?.(); // the file fails to load…
        return Promise.reject(new Error("NotSupportedError")); // …and play() rejects too
      }
      pause() {}
    }
    vi.stubGlobal("Audio", FakeAudio);
    const user = userEvent.setup();
    render(<WordAudioButton text="水" audioUrl="/audio/missing.mp3" />);
    await user.click(screen.getByRole("button", { name: /listen: 水/i }));
    await new Promise((r) => setTimeout(r, 0));
    expect(instance).not.toBeNull();
    expect(speak).toHaveBeenCalledTimes(1);
    vi.unstubAllGlobals();
  });
});
