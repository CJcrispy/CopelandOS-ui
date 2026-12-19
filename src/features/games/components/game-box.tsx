"use client";

import { useRef, useState } from "react";

import { GAME_CASES, facingSide, normalizeAngle } from "@/features/games/lib";
import { formatEnumLabel } from "@/shared/api/enums";
import type { Game } from "@/shared/api/types";
import { CoverImage } from "@/shared/components/cover-image";
import { cn } from "@/lib/utils";

interface GameBoxProps {
  game: Game;
  className?: string;
  style?: React.CSSProperties;
}

/** A 3D case. The parent sets its height with `--box` and needs a `perspective`. */
export function GameBox({ game, className, style }: GameBoxProps) {
  const { color, ratio } = GAME_CASES[game.platform];
  const width = `calc(var(--box) * ${ratio})`;
  const depth = "calc(var(--box) * 0.09)";
  const halfDepth = "calc(var(--box) * 0.045)";
  const halfWidth = `calc(var(--box) * ${ratio / 2})`;
  const platform = formatEnumLabel(game.platform);
  const year = game.releaseDate?.slice(0, 4);

  const side = "absolute inset-y-0 left-1/2 overflow-hidden";
  const edge = "absolute inset-x-0 top-1/2";

  return (
    <span
      aria-hidden
      className={cn(
        "relative block shrink-0 text-left text-white transform-3d motion-reduce:transition-none",
        className,
      )}
      style={{
        width,
        height: "var(--box)",
        fontSize: "calc(var(--box) * 0.05)",
        lineHeight: 1.25,
        ...style,
      }}
    >
      <span
        className="absolute inset-0 flex flex-col overflow-hidden rounded-r-[0.3em]"
        style={{ backgroundColor: color, transform: `translateZ(${halfDepth})` }}
      >
        <span className="px-[0.7em] py-[0.3em] font-semibold">{platform}</span>
        <span className="relative m-[0.2em] mt-0 flex-1 overflow-hidden bg-black/35">
          <CoverImage src={game.coverImage}>
            <span className="font-heading absolute inset-0 flex items-center justify-center p-[0.5em] text-center text-[1.7em] leading-tight font-semibold">
              <span className="line-clamp-6 wrap-anywhere">{game.title}</span>
            </span>
          </CoverImage>
        </span>
      </span>

      <span
        className="absolute inset-0 flex flex-col gap-[0.8em] overflow-hidden rounded-l-[0.3em] p-[1.2em]"
        style={{
          backgroundColor: color,
          transform: `rotateY(180deg) translateZ(${halfDepth})`,
        }}
      >
        <span className="font-heading line-clamp-4 text-[1.4em] leading-tight font-semibold wrap-anywhere">
          {game.title}
        </span>
        <span className="flex flex-col gap-[0.4em] border-t border-white/40 pt-[0.8em]">
          <span>{formatEnumLabel(game.genre)}</span>
          <span>{formatEnumLabel(game.gameStatus)}</span>
          {year ? <span>{year}</span> : null}
        </span>
        <span className="mt-auto font-semibold">{platform}</span>
      </span>

      <span
        className={cn(
          side,
          "flex items-center justify-between gap-[1em] p-[0.8em] font-semibold whitespace-nowrap [writing-mode:vertical-rl]",
        )}
        style={{
          width: depth,
          marginLeft: `calc(${halfDepth} * -1)`,
          backgroundColor: `color-mix(in srgb, ${color}, black 18%)`,
          transform: `rotateY(-90deg) translateZ(${halfWidth})`,
        }}
      >
        <span className="min-h-0 truncate">{game.title}</span>
        <span className="shrink-0 font-normal">{platform}</span>
      </span>

      <span
        className={side}
        style={{
          width: depth,
          marginLeft: `calc(${halfDepth} * -1)`,
          backgroundColor: `color-mix(in srgb, ${color}, black 30%)`,
          transform: `rotateY(90deg) translateZ(${halfWidth})`,
        }}
      />
      {["90deg", "-90deg"].map((angle) => (
        <span
          key={angle}
          className={edge}
          style={{
            height: depth,
            marginTop: `calc(${halfDepth} * -1)`,
            backgroundColor: `color-mix(in srgb, ${color}, black 30%)`,
            transform: `rotateX(${angle}) translateZ(calc(var(--box) / 2))`,
          }}
        />
      ))}
    </span>
  );
}

const START = { x: -6, y: 28 };
const STEP = 15;
const MAX_TILT = 35;

const clampTilt = (tilt: number) => Math.min(MAX_TILT, Math.max(-MAX_TILT, tilt));

/** The box on a lit backdrop. Drag it or use the arrow keys to turn it. */
export function SpinnableGameBox({ game, className }: GameBoxProps) {
  const [turn, setTurn] = useState(START);
  const [isDragging, setIsDragging] = useState(false);
  const lastPoint = useRef({ x: 0, y: 0 });

  const rotate = (x: number, y: number) =>
    setTurn((current) => ({ x: clampTilt(current.x + x), y: current.y + y }));

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowLeft") rotate(0, -STEP);
    else if (event.key === "ArrowRight") rotate(0, STEP);
    else if (event.key === "ArrowUp") rotate(STEP, 0);
    else if (event.key === "ArrowDown") rotate(-STEP, 0);
    else if (event.key === "Home") setTurn(START);
    else return;
    event.preventDefault();
  };

  const stopDragging = () => setIsDragging(false);

  return (
    <div
      role="slider"
      tabIndex={0}
      aria-label={`Turn the ${game.title} box`}
      aria-valuemin={0}
      aria-valuemax={359}
      aria-valuenow={normalizeAngle(turn.y)}
      aria-valuetext={facingSide(turn.y)}
      onKeyDown={handleKeyDown}
      onPointerDown={(event) => {
        if (event.button !== 0) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        lastPoint.current = { x: event.clientX, y: event.clientY };
        setIsDragging(true);
      }}
      onPointerMove={(event) => {
        if (!isDragging) return;
        const { x, y } = lastPoint.current;
        lastPoint.current = { x: event.clientX, y: event.clientY };
        rotate((y - event.clientY) * 0.4, (event.clientX - x) * 0.7);
      }}
      onPointerUp={stopDragging}
      onPointerCancel={stopDragging}
      className={cn(
        // pan-y: a vertical swipe on a phone still scrolls the page.
        "focus-visible:ring-ring flex touch-pan-y items-center justify-center overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_50%_35%,#3a4350,#12151a_75%)] py-10 outline-none select-none perspective-[1100px] focus-visible:ring-3",
        isDragging ? "cursor-grabbing" : "cursor-grab",
        className,
      )}
    >
      <GameBox
        game={game}
        className={isDragging ? undefined : "transition-transform duration-200"}
        style={{ transform: `rotateX(${turn.x}deg) rotateY(${turn.y}deg)` }}
      />
    </div>
  );
}
