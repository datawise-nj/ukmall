"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { ImageOff } from "lucide-react";

/**
 * next/image wrapper for the original UK Mall photographs.
 * If an original file hasn't been migrated yet, it shows a neutral frame
 * (never a substitute photo) so the slot is ready for the real image.
 */
export default function AssetImage({ className, alt, ...props }: ImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`@container flex h-full w-full flex-col items-center justify-center gap-2 bg-sand text-ink-600/60 ${
          props.fill ? "absolute inset-0" : ""
        }`}
      >
        <ImageOff className="h-6 w-6" aria-hidden />
        <span className="hidden px-2 text-center text-[0.65rem] font-semibold uppercase tracking-[0.2em] @[9rem]:block">Original image pending</span>
      </div>
    );
  }

  return <Image {...props} alt={alt} className={className} onError={() => setFailed(true)} />;
}
