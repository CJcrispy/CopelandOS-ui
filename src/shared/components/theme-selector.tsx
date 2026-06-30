"use client";

import { useTheme } from "next-themes";

import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { useAccentStore } from "@/features/ui/stores/theme-store";
import { ACCENT_THEMES, type AccentTheme } from "@/shared/lib/themes";

export function ThemeSelector({ className }: { className?: string }) {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const { accent, setAccent } = useAccentStore();
  const activeMode = theme === "system" ? resolvedTheme : theme;

  return (
    <div className={cn("space-y-6", className)}>
      <div className="space-y-3">
        <Label>Color mode</Label>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Color mode">
          {(["light", "dark"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setTheme(mode)}
              className={cn(
                "rounded-xl border px-4 py-2 text-sm font-medium capitalize transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                activeMode === mode
                  ? "border-primary bg-primary/10 text-foreground"
                  : "border-border bg-card hover:bg-muted",
              )}
              aria-pressed={activeMode === mode}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <Label>Accent color</Label>
        <div
          className="grid grid-cols-2 gap-2 sm:grid-cols-3"
          role="group"
          aria-label="Accent color"
        >
          {ACCENT_THEMES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setAccent(item.id as AccentTheme)}
              className={cn(
                "flex items-center gap-3 rounded-xl border px-3 py-2.5 text-left text-sm transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                accent === item.id
                  ? "border-primary bg-primary/10 ring-1 ring-primary/20"
                  : "border-border bg-card hover:bg-muted",
              )}
              aria-pressed={accent === item.id}
            >
              <span
                className="size-4 shrink-0 rounded-full ring-1 ring-border"
                style={{ background: item.swatch }}
                aria-hidden
              />
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
