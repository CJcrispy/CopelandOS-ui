import type { Goal } from "@/shared/api/types";

const SIZE = 5;
export const FREE_SQUARE = 12;
/** Longest goal the API stores. */
export const MAX_TITLE = 100;

const steps = [...Array(SIZE).keys()];
const LINES = [
  ...steps.map((row) => steps.map((column) => row * SIZE + column)),
  ...steps.map((column) => steps.map((row) => row * SIZE + column)),
  steps.map((step) => step * (SIZE + 1)),
  steps.map((step) => (step + 1) * (SIZE - 1)),
];

/** The 25 squares, left to right, top to bottom. Empty and free squares are undefined. */
export function toCard(goals: Goal[]): (Goal | undefined)[] {
  return [...Array(SIZE * SIZE).keys()].map((square) =>
    goals.find((goal) => goal.square === square),
  );
}

/** Every finished row, column and diagonal. The free square always counts. */
export function finishedLines(card: (Goal | undefined)[]): number[][] {
  return LINES.filter((line) =>
    line.every((square) => square === FREE_SQUARE || card[square]?.done),
  );
}
