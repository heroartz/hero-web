import React from "react";
import type { VisualArtworkVariant } from "@/types/portfolio";

interface ProjectArtworkProps {
  variant: VisualArtworkVariant;
  className?: string;
}

/**
 * Showcase visuals for portfolio projects.
 */
export function ProjectArtwork({ variant, className = "" }: ProjectArtworkProps) {
  switch (variant) {
    case "nodesty":
      return (
        <div
          className={`relative h-full w-full overflow-hidden bg-[#090d16] ${className}`}
        >
          <img
            src="/images/nodesty-preview.png"
            alt="Nodesty web interface preview"
            loading="lazy"
            className="h-full w-full object-cover object-top"
          />
          {/* Subtle top/bottom vignette so floating glass controls stay crisp */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25"
          />
        </div>
      );

    case "mineplex-ost":
    default:
      return (
        <div
          className={`relative h-full w-full overflow-hidden bg-[#0f1018] ${className}`}
        >
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-center">
            <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.26em] text-violet-300">
              MINEPLEX GAMES · OST
            </span>
            <div className="font-[family-name:var(--font-display)] text-lg font-extrabold tracking-tight text-white">
              What&apos;s New in Mineplex?
            </div>
            <span className="font-mono text-[10px] text-white/65">
              Music by Hero · 07:41
            </span>
          </div>
        </div>
      );
  }
}
