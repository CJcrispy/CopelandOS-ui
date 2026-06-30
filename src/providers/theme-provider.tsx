"use client";

import { useEffect } from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

import {
  applyAccentToDocument,
  normalizeAccent,
  useAccentStore,
} from "@/features/ui/stores/theme-store";
import { DEFAULT_ACCENT } from "@/shared/lib/themes";

function AccentSync() {
  const accent = useAccentStore((state) => state.accent);

  useEffect(() => {
    const resolved = normalizeAccent(accent ?? DEFAULT_ACCENT);
    applyAccentToDocument(resolved);
  }, [accent]);

  return null;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      disableTransitionOnChange
      storageKey="copelandos-theme"
    >
      <AccentSync />
      {children}
    </NextThemesProvider>
  );
}
