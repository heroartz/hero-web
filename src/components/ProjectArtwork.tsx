import React from "react";
import type { VisualArtworkVariant } from "@/types/portfolio";

interface ProjectArtworkProps {
  variant: VisualArtworkVariant;
  className?: string;
}

/**
 * Bespoke art-directed visual thumbnails for every UI/UX, Graphic, and Audio project.
 * Engineered with vector clarity and optical glass layers—zero broken external assets.
 */
export function ProjectArtwork({ variant, className = "" }: ProjectArtworkProps) {
  switch (variant) {
    case "aether-os":
      return (
        <div
          className={`relative h-full w-full overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-sky-950 ${className}`}
        >
          <div className="absolute -top-12 -left-10 h-44 w-44 rounded-full bg-sky-400/40 blur-3xl" />
          <div className="absolute -right-8 -bottom-10 h-44 w-44 rounded-full bg-indigo-500/45 blur-3xl" />
          {/* Floating Spatial OS Windows */}
          <div className="absolute inset-5 flex flex-col justify-between">
            <div className="mx-auto flex w-40 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/15 px-3 py-1 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-300" />
              <span className="text-[9px] font-semibold tracking-[0.2em] text-white/90">
                AETHER OS 2.4
              </span>
            </div>

            <div className="grid grid-cols-12 gap-2.5">
              <div className="col-span-7 rounded-2xl border border-white/25 bg-white/12 p-3 shadow-lg backdrop-blur-xl">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-rose-400/90" />
                  <span className="h-2 w-2 rounded-full bg-amber-300/90" />
                  <span className="h-2 w-2 rounded-full bg-emerald-400/90" />
                </div>
                <div className="mt-3 space-y-2">
                  <div className="h-2.5 w-2/3 rounded-full bg-white/40" />
                  <div className="h-2 w-full rounded-full bg-white/20" />
                  <div className="mt-3 grid grid-cols-3 gap-1.5">
                    <div className="h-10 rounded-xl border border-white/20 bg-sky-400/25" />
                    <div className="h-10 rounded-xl border border-white/20 bg-indigo-400/25" />
                    <div className="h-10 rounded-xl border border-white/20 bg-cyan-300/25" />
                  </div>
                </div>
              </div>

              <div className="col-span-5 flex flex-col gap-2.5">
                <div className="flex-1 rounded-2xl border border-white/25 bg-gradient-to-br from-sky-400/25 to-white/10 p-2.5 backdrop-blur-xl">
                  <div className="text-[8px] font-semibold uppercase tracking-widest text-sky-200">
                    Optical Blur
                  </div>
                  <div className="mt-2 h-8 rounded-lg border border-white/20 bg-white/15" />
                </div>
                <div className="rounded-2xl border border-white/20 bg-white/10 px-2.5 py-2 backdrop-blur-xl">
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
          className={`relative h-full w-full overflow-hidden bg-gradient-to-br from-emerald-950 via-slate-900 to-teal-950 ${className}`}
        >
          <div className="absolute -top-10 right-0 h-44 w-44 rounded-full bg-emerald-400/35 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-36 w-36 rounded-full bg-cyan-400/30 blur-3xl" />
          {/* Floating Mobile Device Frame */}
          <div className="absolute inset-x-10 inset-y-4 flex items-center justify-center">
            <div className="w-full max-w-[235px] rounded-[24px] border border-white/25 bg-white/12 p-3.5 shadow-2xl backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-emerald-200">
                  VELOCE
                </span>
                <span className="rounded-full bg-emerald-400/20 px-2 py-0.5 text-[9px] font-semibold text-emerald-300">
                  +18.4%
                </span>
              </div>
              <div className="mt-2 font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-white tabular-nums">
                €84,920.50
              </div>
              {/* Smooth Curve Chart SVG */}
              <svg viewBox="0 0 200 56" className="mt-2.5 h-12 w-full overflow-visible">
                <defs>
                  <linearGradient id="veloceArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#34d399" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M 0 44 C 28 40, 38 22, 68 28 C 96 34, 118 10, 152 16 C 174 20, 184 6, 200 4 L 200 56 L 0 56 Z"
                  fill="url(#veloceArea)"
                />
                <path
                  d="M 0 44 C 28 40, 38 22, 68 28 C 96 34, 118 10, 152 16 C 174 20, 184 6, 200 4"
                  fill="none"
                  stroke="#6ee7b7"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle cx="152" cy="16" r="4" fill="#ffffff" stroke="#10b981" strokeWidth="2" />
              </svg>
              <div className="mt-2 flex items-center justify-between gap-2">
                <div className="h-5 flex-1 rounded-full bg-white/15" />
                <div className="h-5 w-14 rounded-full bg-emerald-400/35" />
              </div>
            </div>
          </div>
        </div>
      );

    case "kinetik-daw":
      return (
        <div
          className={`relative h-full w-full overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-950 ${className}`}
        >
          <div className="absolute top-2 left-8 h-36 w-36 rounded-full bg-fuchsia-500/30 blur-3xl" />
          <div className="absolute right-4 bottom-2 h-36 w-36 rounded-full bg-cyan-400/35 blur-3xl" />
          <div className="absolute inset-5 flex flex-col justify-between rounded-2xl border border-white/20 bg-black/35 p-3.5 backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] font-semibold tracking-[0.2em] text-cyan-300">
                KINETIK // MOD-01
              </span>
              <span className="rounded-full border border-fuchsia-400/40 bg-fuchsia-500/20 px-2 py-0.5 font-mono text-[9px] text-fuchsia-200">
                124 BPM
              </span>
            </div>
            {/* Oscilloscope wave */}
            <svg viewBox="0 0 240 48" className="my-1 h-11 w-full">
              <path
                d="M 0 24 Q 15 4, 30 24 T 60 24 T 90 24 T 120 24 T 150 24 T 180 24 T 210 24 T 240 24"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="2.2"
              />
              <path
                d="M 0 24 Q 20 42, 40 24 T 80 24 T 120 24 T 160 24 T 200 24 T 240 24"
                fill="none"
                stroke="#c084fc"
                strokeWidth="1.5"
                strokeOpacity="0.7"
              />
            </svg>
            {/* Rotary Knobs */}
            <div className="grid grid-cols-4 gap-2">
              {["CUTOFF", "RESO", "DRIVE", "SPACE"].map((knob, idx) => (
                <div
                  key={knob}
                  className="flex flex-col items-center gap-1 rounded-xl border border-white/15 bg-white/8 py-1.5"
                >
                  <div className="relative flex h-6 w-6 items-center justify-center rounded-full border border-white/30 bg-gradient-to-b from-white/25 to-white/5">
                    <span
                      className="h-2.5 w-0.5 rounded-full bg-cyan-300"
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
          className={`relative h-full w-full overflow-hidden bg-gradient-to-br from-stone-900 via-zinc-900 to-amber-950 ${className}`}
        >
          <div className="absolute top-6 right-8 h-40 w-40 rounded-full bg-amber-400/35 blur-3xl" />
          <div className="absolute -bottom-6 -left-6 h-36 w-36 rounded-full bg-rose-400/25 blur-3xl" />
          {/* Swiss Editorial Poster Grid + Frosted Glass Monolith */}
          <div className="absolute inset-5 flex items-center justify-between gap-4">
            <div className="flex h-full flex-col justify-between text-white">
              <span className="font-mono text-[9px] tracking-[0.26em] text-amber-200/90">
                BIENNALE // 2026
              </span>
              <div>
                <div className="font-[family-name:var(--font-display)] text-2xl font-extrabold leading-none tracking-[-0.04em]">
                  MONO
                  <br />
                  LITH.
                </div>
                <div className="mt-2 h-0.5 w-12 bg-amber-300/80" />
              </div>
              <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-white/60">
                SPACE · LIGHT · FORM
              </span>
            </div>

            {/* Sculptural Glass Pillar */}
            <div className="relative flex h-full w-28 items-center justify-center">
              <div className="h-36 w-20 -skew-y-6 rounded-2xl border border-white/35 bg-gradient-to-br from-white/30 via-amber-200/15 to-transparent shadow-2xl backdrop-blur-xl" />
              <div className="absolute right-1 bottom-4 h-24 w-14 skew-y-6 rounded-xl border border-amber-200/35 bg-gradient-to-tr from-amber-300/25 to-white/20 backdrop-blur-md" />
            </div>
          </div>
        </div>
      );

    case "solstice-botanicals":
      return (
        <div
          className={`relative h-full w-full overflow-hidden bg-gradient-to-br from-amber-100 via-rose-100 to-orange-100 dark:from-stone-900 dark:via-rose-950/80 dark:to-amber-950/80 ${className}`}
        >
          <div className="absolute -top-6 left-1/3 h-40 w-40 rounded-full bg-amber-300/60 blur-3xl dark:bg-amber-400/30" />
          <div className="absolute right-6 bottom-0 h-32 w-32 rounded-full bg-rose-300/55 blur-3xl dark:bg-rose-400/25" />
          {/* Frosted Perfume Vessel Silhouette */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative flex flex-col items-center">
              {/* Cap */}
              <div className="h-6 w-9 rounded-t-lg border border-stone-900/15 bg-stone-800/85 shadow-md dark:border-white/25 dark:bg-stone-200/85" />
              {/* Neck */}
              <div className="h-2 w-5 bg-amber-600/60" />
              {/* Frosted Glass Bottle */}
              <div className="flex h-28 w-24 flex-col items-center justify-center rounded-[22px] border border-white/80 bg-white/55 shadow-[0_18px_36px_-10px_rgba(120,53,15,0.25),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-xl dark:border-white/25 dark:bg-white/12">
                <span className="text-[7px] font-semibold uppercase tracking-[0.28em] text-stone-600 dark:text-amber-100/80">
                  NO. 04
                </span>
                <span className="mt-1 font-[family-name:var(--font-display)] text-sm font-bold tracking-[0.12em] text-stone-900 dark:text-white">
                  SOLSTICE
                </span>
                <span className="mt-1.5 h-px w-8 bg-stone-900/25 dark:bg-white/30" />
                <span className="mt-1 text-[7px] tracking-widest text-stone-500 dark:text-stone-300">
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
          className={`relative h-full w-full overflow-hidden bg-gradient-to-br from-slate-950 via-fuchsia-950 to-indigo-950 ${className}`}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-36 w-36 rounded-full border-2 border-cyan-300/50 bg-gradient-to-tr from-fuchsia-500/25 via-transparent to-cyan-400/25 shadow-[0_0_50px_rgba(192,132,252,0.4)] backdrop-blur-md" />
            <div className="absolute h-24 w-24 rounded-full border border-white/40 bg-white/10 backdrop-blur-xl" />
            <div className="absolute text-center">
              <div className="font-mono text-[8px] tracking-[0.3em] text-cyan-200">
                AUDIOVISUAL
              </div>
              <div className="font-[family-name:var(--font-display)] text-xl font-extrabold tracking-[-0.03em] text-white">
                NOCTURNE
              </div>
              <div className="font-mono text-[9px] font-semibold tracking-[0.24em] text-fuchsia-300">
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
          className={`relative h-full w-full overflow-hidden bg-gradient-to-br ${
            variant === "neon-pulse"
              ? "from-cyan-950 via-slate-900 to-emerald-950"
              : variant === "velvet-horizon"
                ? "from-amber-950 via-rose-950 to-slate-900"
                : "from-violet-950 via-indigo-950 to-slate-950"
          } ${className}`}
        >
          <div className="absolute -top-10 -right-8 h-36 w-36 rounded-full bg-white/15 blur-3xl" />
          <div className="absolute inset-0 flex items-center justify-center opacity-50">
            <div className="h-32 w-32 rounded-full border border-white/25" />
            <div className="absolute h-20 w-20 rounded-full border border-white/20" />
          </div>
        </div>
      );
  }
}
