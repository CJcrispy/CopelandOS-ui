"use client";

import { cn } from "@/lib/utils";

interface HoverOverlayProps {
  label?: string;
  className?: string;
}

export function HoverOverlay({ label = "View", className }: HoverOverlayProps) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-black/20 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none",
        className,
      )}
      aria-hidden
    >
      <span className="text-sm font-medium text-white">{label}</span>
    </div>
  );
}
