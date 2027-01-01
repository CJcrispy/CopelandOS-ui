import { cn } from "@/lib/utils";

const STARS = [
  [90, 40],
  [190, 90],
  [310, 35],
  [430, 75],
  [560, 30],
  [680, 95],
  [770, 45],
  [1120, 40],
  [1150, 110],
];

/** Layered hills that read as sunrise in light mode and moonlight in dark mode. */
export function FamilyScene({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 400"
      preserveAspectRatio="xMidYMax slice"
      className={cn("absolute inset-0 size-full", className)}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="scene-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--scene-sky-top)" }} />
          <stop offset="1" style={{ stopColor: "var(--scene-sky-bottom)" }} />
        </linearGradient>
      </defs>
      <rect width="1200" height="400" fill="url(#scene-sky)" />
      <g style={{ fill: "var(--scene-orb)", opacity: "var(--scene-stars)" }}>
        {STARS.map(([cx, cy]) => (
          <circle key={cx} cx={cx} cy={cy} r="1.8" />
        ))}
      </g>
      <circle
        cx="850"
        cy="248"
        r="62"
        style={{ fill: "var(--scene-orb)" }}
        opacity="0.18"
      />
      <circle cx="850" cy="248" r="38" style={{ fill: "var(--scene-orb)" }} />
      <path
        d="M0 300C150 235 280 250 420 285S700 230 850 268s250 5 350-32V400H0Z"
        style={{ fill: "var(--scene-hill-1)" }}
      />
      <path
        d="M0 318c180-45 330 10 520 2s300-50 450-24 170 24 230 8V400H0Z"
        style={{ fill: "var(--scene-hill-2)" }}
      />
      <path
        d="M0 345c220-30 390 16 620 12s380-30 580-8v51H0Z"
        style={{ fill: "var(--scene-hill-3)" }}
      />
    </svg>
  );
}
