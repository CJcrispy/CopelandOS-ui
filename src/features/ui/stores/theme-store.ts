"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

import { ACCENT_STORAGE_KEY } from "@/shared/constants/navigation";
import {
  DEFAULT_ACCENT,
  isAccentTheme,
  type AccentTheme,
} from "@/shared/lib/themes";

interface ThemeStore {
  accent: AccentTheme;
  setAccent: (accent: AccentTheme) => void;
}

export const useAccentStore = create<ThemeStore>()(
  persist(
    (set) => ({
      accent: DEFAULT_ACCENT,
      setAccent: (accent) => set({ accent }),
    }),
    { name: ACCENT_STORAGE_KEY },
  ),
);

export function applyAccentToDocument(accent: AccentTheme) {
  if (typeof document === "undefined") return;
  document.documentElement.dataset.accent = accent;
}

// Migrate legacy accent ids from earlier versions.
const LEGACY_ACCENT_MAP: Record<string, AccentTheme> = {
  slate: "blue",
  ocean: "blue",
  forest: "green",
  sunset: "orange",
};

export function normalizeAccent(value: string | undefined): AccentTheme {
  if (!value) return DEFAULT_ACCENT;
  if (isAccentTheme(value)) return value;
  return LEGACY_ACCENT_MAP[value] ?? DEFAULT_ACCENT;
}
