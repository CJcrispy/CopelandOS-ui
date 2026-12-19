"use client";

import Image from "next/image";
import { useState } from "react";

interface CoverImageProps {
  src?: string | null;
  /** Shown when there is no image or it fails to load. */
  children: React.ReactNode;
}

/** Fills its parent, which needs a position. */
export function CoverImage({ src, children }: CoverImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (!src || src === failedSrc) return children;

  return (
    <Image
      src={src}
      alt=""
      fill
      draggable={false}
      className="object-cover"
      onError={() => setFailedSrc(src)}
    />
  );
}
