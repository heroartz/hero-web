import React from "react";
import type { VisualArtworkVariant } from "@/types/portfolio";

interface ProjectArtworkProps {
  variant: VisualArtworkVariant;
  className?: string;
}

/**
 * Clean, flat, architectural thumbnails for UI/UX, Graphic, and Audio projects—
 * crisp geometric frames and editorial contrast without heavy gradients or blur blobs.
 */
export function ProjectArtwork({ variant, className = "" }: ProjectArtworkProps) {
  switch (variant) {
    case "aether-os":
      return (
        <div
          className={`relative h-full w-full overflow-hidden bg-[#0e1117] ${className}`}
        >
          {/* Floating Spatial OS Windows */}
          <div className="absolute inset-5 flex flex-col justify-between">
            <div className="mx-auto flex w-40 items-center justify-center gap-2 rounded-md border border-white/15 bg-white/8 px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-xs bg-sky-400" />
              <span className="text-[9px] font-semibold tracking-[0.2em] text-white/90">
                AETHER OS 2.4
              </span>
            </div>

            <div className="grid grid-cols-12 gap-2.5">
              <div className="col-span-7 rounded-lg border border-white/15 bg-white/6 p-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-xs bg-white/40" />
                  <span className="h-2 w-2 rounded-xs bg-white/25" />
                  <span className="h-2 w-2 rounded-xs bg-white/25" />
                </div>
                <div className="mt-3 space-y-2">
                  <div className="h-2 w-2/3 rounded-xs bg-white/35" />
                  <div className="h-2 w-full rounded-xs bg-white/15" />
                  <div className="mt-3 grid grid-cols-3 gap-1.5">
                    <div className="h-10 rounded-md border border-white/15 bg-sky-500/20" />
                    <div className="h-10 rounded-md border border-white/15 bg-white/8" />
                    <div className="h-10 rounded-md border border-white/15 bg-white/8" />
                  </div>
                </div>
              </div>

              <div className="col-span-5 flex flex-col gap-2.5">
                <div className="flex-1 rounded-lg border border-white/15 bg-white/8 p-2.5">
                  <div className="text-[8px] font-semibold uppercase tracking-widest text-sky-300">
                    Optical Blur
                  </div>
                  <div className="mt-2 h-8 rounded-md border border-white/15 bg-white/10" />
                </div>
                <div className="rounded-lg border border-white/15 bg-white/6 px-2.5 py-2">
                  <div className="flex items-center justify-between text-[9px] text-white/80">
                    <span>Depth</span>
                    <span className="font-mono text-sky-300">94%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case "veloce-fintech":
      return (
        <div
          className={`relative h-full w-full overflow-hidden bg-[#0c1412] ${className}`}
        >
          {/* Floating Mobile Device Frame */}
          <div className="absolute inset-x-10 inset-y-4 flex items-center justify-center">
            <div className="w-full max-w-[235px] rounded-xl border border-white/15 bg-white/6 p-3.5">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-emerald-300">
                  VELOCE
                </span>
                <span className="rounded-sm bg-emerald-400/15 px-2 py-0.5 text-[9px] font-semibold text-emerald-300">
                  +18.4%
                </span>
              </div>
              <div className="mt-2 font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-white tabular-nums">
                €84,920.50
              </div>
              {/* Crisp Chart SVG */}
              <svg viewBox="0 0 200 56" className="mt-2.5 h-12 w-full overflow-visible">
                <path
                  d="M 0 44 L 38 30 L 72 34 L 116 16 L 152 20 L 200 6"
                  fill="none"
                  stroke="#34d399"
                  strokeWidth="2.2"
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                />
                <rect x="148" y="16" width="8" height="8" rx="1.5" fill="#ffffff" stroke="#10b981" strokeWidth="2" />
              </svg>
              <div className="mt-2 flex items-center justify-between gap-2">
                <div className="h-5 flex-1 rounded-md bg-white/10" />
                <div className="h-5 w-14 rounded-md bg-emerald-400/30" />
              </div>
            </div>
          </div>
        </div>
      );

    case "kinetik-daw":
      return (
        <div
          className={`relative h-full w-full overflow-hidden bg-[#101016] ${className}`}
        >
          <div className="absolute inset-5 flex flex-col justify-between rounded-lg border border-white/15 bg-black/40 p-3.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] font-semibold tracking-[0.2em] text-sky-300">
                KINETIK // MOD-01
              </span>
              <span className="rounded-sm border border-white/20 bg-white/8 px-2 py-0.5 font-mono text-[9px] text-white/85">
                124 BPM
              </span>
            </div>
            {/* Oscilloscope wave */}
            <svg viewBox="0 0 240 48" className="my-1 h-11 w-full">
              <path
                d="M 0 24 L 15 8 L 30 24 L 45 40 L 60 24 L 75 8 L 90 24 L 105 40 L 120 24 L 135 8 L 150 24 L 165 40 L 180 24 L 195 8 L 210 24 L 225 40 L 240 24"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="2"
              />
            </svg>
            {/* Controls */}
            <div className="grid grid-cols-4 gap-2">
              {["CUTOFF", "RESO", "DRIVE", "SPACE"].map((knob, idx) => (
                <div
                  key={knob}
                  className="flex flex-col items-center gap-1 rounded-md border border-white/12 bg-white/6 py-1.5"
                >
                  <div className="relative flex h-6 w-6 items-center justify-center rounded-md border border-white/25 bg-white/10">
                    <span
                      className="h-2.5 w-0.5 bg-sky-300"
                      style={{ transform: `rotate(${-45 + idx * 32}deg)` }}
                    />
                  </div>
                  <span className="font-mono text-[7px] tracking-wider text-white/70">
                    {knob}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case "monolith-biennale":
      return (
        <div
          className={`relative h-full w-full overflow-hidden bg-[#141312] ${className}`}
        >
          {/* Swiss Editorial Poster Grid */}
          <div className="absolute inset-5 flex items-center justify-between gap-4">
            <div className="flex h-full flex-col justify-between text-white">
              <span className="font-mono text-[9px] tracking-[0.26em] text-amber-300/90">
                BIENNALE // 2026
              </span>
              <div>
                <div className="font-[family-name:var(--font-display)] text-2xl font-extrabold leading-none tracking-[-0.04em]">
                  MONO
                  <br />
                  LITH.
                </div>
                <div className="mt-2 h-0.5 w-12 bg-amber-400" />
              </div>
              <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-white/60">
                SPACE · LIGHT · FORM
              </span>
            </div>

            {/* Architectural Pillar */}
            <div className="relative flex h-full w-28 items-center justify-center">
              <div className="h-36 w-20 rounded-md border border-white/25 bg-white/10" />
              <div className="absolute right-1 bottom-4 h-24 w-14 rounded-md border border-amber-300/40 bg-amber-300/15" />
            </div>
          </div>
        </div>
      );

    case "solstice-botanicals":
      return (
        <div
          className={`relative h-full w-full overflow-hidden bg-[#ece8e1] dark:bg-[#191716] ${className}`}
        >
          {/* Architectural Perfume Vessel */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative flex flex-col items-center">
              <div className="h-6 w-9 rounded-t-sm border border-stone-900/20 bg-stone-900 dark:border-white/25 dark:bg-stone-200" />
              <div className="h-2 w-5 bg-stone-600/50 dark:bg-stone-400/50" />
              <div className="flex h-28 w-24 flex-col items-center justify-center rounded-lg border border-stone-900/15 bg-white/80 dark:border-white/20 dark:bg-white/8">
                <span className="text-[7px] font-semibold uppercase tracking-[0.28em] text-stone-600 dark:text-stone-300">
                  NO. 04
                </span>
                <span className="mt-1 font-[family-name:var(--font-display)] text-sm font-bold tracking-[0.12em] text-stone-900 dark:text-white">
                  SOLSTICE
                </span>
                <span className="mt-1.5 h-px w-8 bg-stone-900/25 dark:bg-white/30" />
                <span className="mt-1 text-[7px] tracking-widest text-stone-500 dark:text-stone-400">
                  EAU DE PARFUM
                </span>
              </div>
            </div>
          </div>
        </div>
      );

    case "nocturne-festival":
      return (
        <div
          className={`relative h-full w-full overflow-hidden bg-[#0c0d12] ${className}`}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-36 w-36 rounded-xl border border-white/20 bg-white/5" />
            <div className="absolute h-24 w-24 rounded-lg border border-white/30 bg-white/8" />
            <div className="absolute text-center">
              <div className="font-mono text-[8px] tracking-[0.3em] text-sky-300">
                AUDIOVISUAL
              </div>
              <div className="font-[family-name:var(--font-display)] text-xl font-extrabold tracking-[-0.03em] text-white">
                NOCTURNE
              </div>
              <div className="font-mono text-[9px] font-semibold tracking-[0.24em] text-white/70">
                18–20 · 09 · 26
              </div>
            </div>
          </div>
        </div>
      );

    case "subterranean-glass":
    case "neon-pulse":
    case "velvet-horizon":
    default:
      return (
        <div
          className={`relative h-full w-full overflow-hidden bg-[#111216] ${className}`}
        >
          <div className="absolute inset-0 flex items-center justify-center opacity-60">
            <div className="h-32 w-32 rounded-xl border border-white/20" />
            <div className="absolute h-20 w-20 rounded-lg border border-white/25" />
          </div>
        </div>
      );
  }
}
