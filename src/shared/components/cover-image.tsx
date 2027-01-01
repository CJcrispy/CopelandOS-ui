"use client";

import Image from "next/image";
import { useState } from "react";

import { API_URL } from "@/shared/lib/api-config";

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
      // Photos we store ourselves are saved as a path on the API.
      src={src.startsWith("/api/") ? API_URL + src : src}
      alt=""
      fill
      draggable={false}
      className="object-cover"
      onError={() => setFailedSrc(src)}
    />
  );
}
