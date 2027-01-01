export const ACCENT_THEMES = [
  {
    id: "hearth",
    label: "Hearth",
    swatch:
      "linear-gradient(135deg, oklch(0.58 0.15 38) 50%, oklch(0.87 0.09 128) 50%)",
  },
  { id: "blue", label: "Blue", swatch: "oklch(0.55 0.14 250)" },
  { id: "green", label: "Green", swatch: "oklch(0.52 0.13 160)" },
  { id: "purple", label: "Purple", swatch: "oklch(0.52 0.17 300)" },
  { id: "orange", label: "Orange", swatch: "oklch(0.62 0.16 55)" },
  { id: "rose", label: "Rose", swatch: "oklch(0.58 0.17 12)" },
] as const;

export type AccentTheme = (typeof ACCENT_THEMES)[number]["id"];

export const DEFAULT_ACCENT: AccentTheme = "hearth";

export function isAccentTheme(value: string): value is AccentTheme {
  return ACCENT_THEMES.some((theme) => theme.id === value);
}
