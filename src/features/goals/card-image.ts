import { FREE_SQUARE } from "@/features/goals/lib";
import type { Goal } from "@/shared/api/types";

const WIDTH = 1080;
const MARGIN = 40;
const HEADER = 150;
const GAP = 10;
const SQUARE = (WIDTH - 2 * MARGIN - 4 * GAP) / 5;
const HEIGHT = HEADER + 5 * SQUARE + 4 * GAP + MARGIN;

function wrap(context: CanvasRenderingContext2D, text: string, width: number) {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    const longer = line ? `${line} ${word}` : word;
    if (line && context.measureText(longer).width > width) {
      lines.push(line);
      line = word;
    } else {
      line = longer;
    }
  }
  return [...lines, line];
}

/** Draws the card as a picture in the current theme, for people who can't open the app. */
export async function bingoCardImage(
  card: (Goal | undefined)[],
  year: number,
): Promise<File> {
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const context = canvas.getContext("2d")!;
  const style = getComputedStyle(document.documentElement);
  const color = (name: string) => style.getPropertyValue(`--${name}`).trim();
  const font = getComputedStyle(document.body).fontFamily;

  context.fillStyle = color("background");
  context.fillRect(0, 0, WIDTH, HEIGHT);
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillStyle = color("foreground");
  context.font = `700 64px ${font}`;
  context.fillText(`${year} Goal Bingo`, WIDTH / 2, HEADER / 2 + 8);

  card.forEach((goal, square) => {
    const x = MARGIN + (square % 5) * (SQUARE + GAP);
    const y = HEADER + Math.floor(square / 5) * (SQUARE + GAP);
    const isDone = square === FREE_SQUARE || goal?.done;
    const text = square === FREE_SQUARE ? "FREE" : (goal?.title ?? "");

    context.fillStyle = color(isDone ? "primary" : "surface");
    context.beginPath();
    context.roundRect(x, y, SQUARE, SQUARE, 20);
    context.fill();

    // The longest goals are 100 characters, so shrink until the text fits its square.
    const room = SQUARE - 24;
    let size = 34;
    let lines: string[];
    do {
      size -= 2;
      context.font = `600 ${size}px ${font}`;
      lines = wrap(context, text, room);
    } while (
      size > 10 &&
      (lines.length * size * 1.2 > room ||
        lines.some((line) => context.measureText(line).width > room))
    );

    context.fillStyle = color(isDone ? "primary-foreground" : "foreground");
    lines.forEach((line, index) =>
      context.fillText(
        line,
        x + SQUARE / 2,
        y + SQUARE / 2 + (index - (lines.length - 1) / 2) * size * 1.2,
        room,
      ),
    );
  });

  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve));
  if (!blob) throw new Error("Could not draw the card.");
  return new File([blob], `goal-bingo-${year}.png`, { type: "image/png" });
}
