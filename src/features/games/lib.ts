import type { Platform } from "@/shared/api/types";

const PLAIN_CASE = { color: "#2f343c", ratio: 0.79 };
const PLAYSTATION_CASE = { color: "#1b4fa8", ratio: 0.79 };
const XBOX_CASE = { color: "#1a7a34", ratio: 0.79 };

/** Case colour (dark enough for white lettering) and width relative to height. */
export const GAME_CASES: Record<Platform, { color: string; ratio: number }> = {
  PC: PLAIN_CASE,
  STEAM: PLAIN_CASE,
  MOBILE: PLAIN_CASE,
  PS5: PLAYSTATION_CASE,
  PS4: PLAYSTATION_CASE,
  XBOX_SERIES: XBOX_CASE,
  XBOX_ONE: XBOX_CASE,
  SWITCH: { color: "#c4161c", ratio: 0.62 },
};

/** Any angle as 0 to 359. */
export function normalizeAngle(angle: number) {
  return ((Math.round(angle) % 360) + 360) % 360;
}

/** The side of the box facing the viewer. Turning right shows the spine first. */
export function facingSide(angle: number) {
  const sides = ["Front", "Spine", "Back", "Opening edge"];
  return sides[Math.floor(((normalizeAngle(angle) + 45) % 360) / 90)];
}
