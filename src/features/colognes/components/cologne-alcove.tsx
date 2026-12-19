import type { Cologne } from "@/shared/api/types";
import { CoverImage } from "@/shared/components/cover-image";
import { cn } from "@/lib/utils";

/** Glass outlines: x, width, top and corner radius. All stand on y = 168. */
const BOTTLES = [
  { x: 12, width: 76, top: 62, radius: 8 },
  { x: 24, width: 52, top: 44, radius: 5 },
  { x: 8, width: 84, top: 76, radius: 26 },
];
const FLOOR = 168;
const GLASS = 5;

/** A drawn bottle, filled as far as the real one. */
function Bottle({ cologne }: { cologne: Cologne }) {
  // The same bottle always keeps the same shape.
  const shape = parseInt(cologne.id.slice(-4), 16) % BOTTLES.length;
  const { x, width, top, radius } = BOTTLES[shape];
  const insideHeight = FLOOR - top - GLASS * 2;
  const juice = (insideHeight * cologne.remainingPercent) / 100;
  const clipId = `juice-${cologne.id}`;

  return (
    <svg
      viewBox="0 0 100 170"
      className="absolute bottom-[6%] left-1/2 w-[62%] -translate-x-1/2 drop-shadow-[0_6px_5px_rgb(0_0_0/0.7)]"
    >
      <clipPath id={clipId}>
        <rect
          x={x + GLASS}
          y={top + GLASS}
          width={width - GLASS * 2}
          height={insideHeight}
          rx={radius - 3}
        />
      </clipPath>
      <rect x="36" y={top - 36} width="28" height="28" rx="2" fill="#17151a" />
      <rect x="39" y={top - 36} width="4" height="28" fill="#fff" opacity="0.25" />
      <rect x="40" y={top - 8} width="20" height="9" fill="#c9b27a" />
      <rect
        x={x}
        y={top}
        width={width}
        height={FLOOR - top}
        rx={radius}
        fill="#fff"
        fillOpacity="0.14"
        stroke="#fff"
        strokeOpacity="0.5"
      />
      <g clipPath={`url(#${clipId})`}>
        <rect
          x={x}
          y={FLOOR - GLASS - juice}
          width={width}
          height={juice}
          fill={cologne.color}
        />
        <rect
          x={x}
          y={FLOOR - GLASS - juice}
          width={width}
          height="2"
          fill="#fff"
          opacity="0.45"
        />
      </g>
      <rect
        x={x + GLASS + 4}
        y={top + radius}
        width="5"
        height={FLOOR - top - radius * 2}
        rx="2.5"
        fill="#fff"
        opacity="0.4"
      />
    </svg>
  );
}

interface CologneAlcoveProps {
  cologne: Cologne;
  className?: string;
}

/** A spotlit hole in the stone wall. Takes its width from the parent; brightens with `group` hover. */
export function CologneAlcove({ cologne, className }: CologneAlcoveProps) {
  return (
    <span
      aria-hidden
      className={cn(
        "relative isolate block aspect-[1/2] overflow-hidden rounded-sm bg-[#0c0b0e] bg-[url(/stone.svg)] bg-size-[300px] shadow-[0_0_0_1px_rgb(255_255_255/0.08)]",
        className,
      )}
    >
      <CoverImage src={cologne.imageUrl}>
        {/* The bottle's own color on the rock behind it. */}
        <span
          className="absolute inset-0 opacity-65 mix-blend-color transition-opacity duration-500 group-hover:opacity-100 motion-reduce:transition-none"
          style={{
            background: `radial-gradient(90% 45% at 50% 82%, ${cologne.color}, transparent)`,
          }}
        />
        <span
          className="absolute inset-0 opacity-50 transition-opacity duration-500 group-hover:opacity-80 motion-reduce:transition-none"
          style={{
            background: `radial-gradient(70% 32% at 50% 80%, ${cologne.color}, transparent)`,
          }}
        />
        {/* Darkness with a cone of light cut out of it. */}
        <span className="absolute inset-0 bg-[conic-gradient(at_50%_-4%,rgb(5_4_8/0.72)_0_150deg,transparent_169deg_191deg,rgb(5_4_8/0.72)_210deg),radial-gradient(75%_95%_at_50%_0%,rgb(255_240_215/0.35),transparent_60%),radial-gradient(85%_85%_at_50%_50%,transparent_35%,rgb(5_4_8/0.92))]" />
        <Bottle cologne={cologne} />
      </CoverImage>
      <span className="absolute inset-0 shadow-[inset_0_10px_24px_rgb(0_0_0/0.75),inset_14px_0_22px_-10px_rgb(0_0_0/0.9),inset_-14px_0_22px_-10px_rgb(0_0_0/0.9)]" />
    </span>
  );
}

/** The dark wall the alcoves are cut into. It stays dark in light mode, like a display case. */
export const STONE_WALL =
  "bg-[#141217] bg-[linear-gradient(rgb(16_14_20/0.72),rgb(10_9_13/0.95)),url(/stone.svg)] bg-size-[auto,600px] text-white";
