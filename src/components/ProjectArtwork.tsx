import React from "react";
import type { VisualArtworkVariant } from "@/types/portfolio";

interface ProjectArtworkProps {
  variant: VisualArtworkVariant;
  className?: string;
}

/**
 * Clean, flat, architectural thumbnails for portfolio projects—
 * crisp geometric frames and editorial contrast without heavy gradients or blur blobs.
 */
export function ProjectArtwork({ variant, className = "" }: ProjectArtworkProps) {
  switch (variant) {
    case "nodesty":
      return (
        <div
          className={`relative h-full w-full overflow-hidden bg-[#090d16] ${className}`}
        >
          {/* Subtle architectural blueprint grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(148,163,184,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.16) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          {/* Nodesty Cloud Console / Product Interface Preview */}
          <div className="relative flex h-full w-full flex-col justify-between p-4 sm:p-5">
            {/* Top domain bar */}
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 rounded-md border border-white/12 bg-white/6 px-2.5 py-1">
                <span className="h-1.5 w-1.5 rounded-xs bg-emerald-400" />
                <span className="font-mono text-[9px] font-semibold tracking-[0.18em] text-white/90">
                  NODESTY.COM
                </span>
              </div>
              <span className="rounded-sm border border-emerald-400/30 bg-emerald-400/12 px-2 py-0.5 font-mono text-[9px] font-semibold text-emerald-300 tabular-nums">
                99.95% SLA
              </span>
            </div>

            {/* Compute tiers & telemetry mockup */}
            <div className="grid grid-cols-12 gap-2.5">
              <div className="col-span-7 rounded-lg border border-white/14 bg-white/[0.05] p-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[8px] font-semibold uppercase tracking-[0.18em] text-sky-300">
                    RYZEN 9 9950X · VPS
                  </span>
                  <span className="font-mono text-[8px] text-white/50">
                    NVMe Gen4
                  </span>
                </div>
                <div className="mt-2 font-[family-name:var(--font-display)] text-sm font-extrabold tracking-tight text-white">
                  Cloud Compute
                </div>
                <div className="mt-2.5 grid grid-cols-3 gap-1.5">
                  <div className="rounded-md border border-sky-400/30 bg-sky-400/12 px-2 py-1.5">
                    <div className="font-mono text-[7px] text-sky-200/75">
                      CPU
                    </div>
                    <div className="font-mono text-[10px] font-bold text-white tabular-nums">
                      5.7 GHz
                    </div>
                  </div>
                  <div className="rounded-md border border-white/12 bg-white/6 px-2 py-1.5">
                    <div className="font-mono text-[7px] text-white/55">
                      DDR5
                    </div>
                    <div className="font-mono text-[10px] font-bold text-white tabular-nums">
                      64 GB
                    </div>
                  </div>
                  <div className="rounded-md border border-white/12 bg-white/6 px-2 py-1.5">
                    <div className="font-mono text-[7px] text-white/55">
                      DDoS
                    </div>
                    <div className="font-mono text-[10px] font-bold text-emerald-300 tabular-nums">
                      Active
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-span-5 flex flex-col gap-2">
                <div className="flex-1 rounded-lg border border-white/14 bg-white/[0.05] p-2.5">
                  <div className="font-mono text-[8px] font-semibold uppercase tracking-[0.16em] text-white/65">
                    AMD EPYC
                  </div>
                  <div className="mt-2 space-y-1.5">
                    <div className="h-1.5 w-full overflow-hidden rounded-xs bg-white/10">
                      <div className="h-full w-4/5 bg-sky-400" />
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-xs bg-white/10">
                      <div className="h-full w-3/5 bg-emerald-400" />
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-white/12 bg-white/[0.04] px-2.5 py-2 font-mono text-[9px] text-white/80">
                  <span>EU / TR</span>
                  <span className="text-sky-300 tabular-nums">10 Gbps</span>
                </div>
              </div>
            </div>
          </div>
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
