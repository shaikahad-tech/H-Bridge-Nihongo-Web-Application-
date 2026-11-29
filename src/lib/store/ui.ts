"use client";

import { create } from "zustand";

export interface AssistantContext {
  itemType: "KANA" | "KANJI" | "VOCABULARY" | "GRAMMAR" | "SENTENCE";
  itemRef: string;
  label: string;
}

interface UIState {
  paletteOpen: boolean;
  assistantOpen: boolean;
  assistantContext: AssistantContext | null;
  openPalette: () => void;
  closePalette: () => void;
  togglePalette: () => void;
  openAssistant: (ctx?: AssistantContext) => void;
  closeAssistant: () => void;
  toggleAssistant: () => void;
}

export const useUI = create<UIState>((set) => ({
  paletteOpen: false,
  assistantOpen: false,
  assistantContext: null,
  openPalette: () => set({ paletteOpen: true }),
  closePalette: () => set({ paletteOpen: false }),
  togglePalette: () => set((s) => ({ paletteOpen: !s.paletteOpen })),
  openAssistant: (ctx) => set({ assistantOpen: true, assistantContext: ctx ?? null }),
  closeAssistant: () => set({ assistantOpen: false }),
  toggleAssistant: () => set((s) => ({ assistantOpen: !s.assistantOpen })),
}));
