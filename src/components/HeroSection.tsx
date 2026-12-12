"use client";

import React from "react";
import { ArrowDownRight, AudioLines, Layers, Mail, Palette } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { GlassBadge, GlassButton, GlassCard } from "@/components/liquid-glass";

const COLS = 15;
const ROWS = 9;

/** Signature fading crosshair grid from liquidglass.onemorethink.dev — gives clear glass real DOM lines to refract. */
const fadeGridCell = (col: number, row: number) => {
  const distance = Math.hypot(
    (col - (COLS - 1) / 2) / (COLS / 2),
    (row - (ROWS - 1) / 2) / (ROWS / 2)
  );
  return Math.min(1, Math.max(0, (1 - distance) / 0.48));
};

const PILLAR_STYLES = [
  {
    Icon: Palette,
    bg: "linear-gradient(135deg, #f59e0b 0%, #f43f5e 52%, #fb923c 100%)",
    badge: "Visual",
  },
  {
    Icon: Layers,
    bg: "linear-gradient(135deg, #3291ff 0%, #6366f1 55%, #06b6d4 100%)",
    badge: "UI/UX",
  },
  {
    Icon: AudioLines,
    bg: "linear-gradient(135deg, #8b5cf6 0%, #ec4899 50%, #38bdf8 100%)",
    badge: "Audio",
  },
] as const;

export function HeroSection() {
  const { dict } = useLanguage();

  return (
    <section id="hero" className="relative overflow-hidden">
      <div className="relative mx-auto w-[calc(100%-1.5rem)] max-w-[1320px] border-x border-rail sm:w-[calc(100%-3rem)]">
        {/* Corner rivets */}
        <i
          aria-hidden="true"
          className="rivet"
          style={{ left: "-0.5px", bottom: "-0.5px", translate: "-50% 50%" }}
        />
        <i
          aria-hidden="true"
          className="rivet"
          style={{ right: "-0.5px", bottom: "-0.5px", translate: "50% 50%" }}
        />

        <div className="relative isolate flex min-h-[min(860px,calc(100svh-16px))] flex-col items-center justify-center px-5 pt-32 pb-20 text-center sm:px-10 sm:pt-36 sm:pb-24">
          {/* Reference site's fading DOM grid centered behind headline & glass CTAs */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[44%] left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(15,44px)]"
          >
            {Array.from({ length: COLS * ROWS }, (_, i) => (
              <span
                key={i}
                className="relative size-[44px]"
                style={{ opacity: fadeGridCell(i % COLS, Math.floor(i / COLS)) }}
              >
                <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
                <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
              </span>
            ))}
          </div>

          {/* Status & Disciplines Strip */}
          <div
            className="enter inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-border bg-surface/90 px-3.5 py-1.5 text-xs font-medium text-muted-foreground"
            style={{ "--d": "0.08s", "--rise": "12px" } as React.CSSProperties}
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            <span>{dict.hero.availability}</span>
          </div>

          <p
            className="enter mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground"
            style={{ "--d": "0.16s", "--rise": "10px" } as React.CSSProperties}
          >
            {dict.hero.disciplines.map((d, idx) => (
              <React.Fragment key={d}>
                {idx > 0 && <span className="opacity-40">/</span>}
                <span>{d}</span>
              </React.Fragment>
            ))}
          </p>

          {/* Display Headline */}
          <h1
            className="enter mt-4 max-w-[18ch] font-[family-name:var(--font-display)] text-[42px] font-extrabold leading-[1.03] tracking-[-0.025em] text-balance text-foreground sm:text-[clamp(48px,6.4vw,88px)]"
            style={{ "--d": "0.24s", "--rise": "16px" } as React.CSSProperties}
          >
            {dict.hero.headlineLead}{" "}
            <span className="bg-gradient-to-r from-[#3291ff] via-indigo-500 to-violet-500 bg-clip-text text-transparent dark:from-sky-400 dark:via-indigo-300 dark:to-fuchsia-300">
              {dict.hero.headlineAccent}
            </span>
          </h1>

          {/* Manifesto */}
          <p
            className="enter mt-6 max-w-[56ch] text-base leading-relaxed text-balance text-muted-foreground sm:text-[18px]"
            style={{ "--d": "0.34s", "--rise": "12px" } as React.CSSProperties}
          >
            {dict.hero.manifesto}
          </p>

          {/* Real WebGL2 GlassButton CTAs — uniform lg (48px) height, gap-3 (>=8px) */}
          <div
            className="enter mt-10 flex flex-wrap items-center justify-center gap-3"
            style={{ "--d": "0.44s", "--rise": "12px" } as React.CSSProperties}
          >
            <GlassButton
              asChild
              size="lg"
              material="tinted"
              className="bg-[#3291ff] text-white"
              icon={<ArrowDownRight />}
            >
              <a href="#projects">{dict.hero.ctaProjects}</a>
            </GlassButton>

            <GlassButton
              asChild
              size="lg"
              tint={0.25}
              icon={<Mail />}
              iconPosition="start"
            >
              <a href="#contact">{dict.hero.ctaContact}</a>
            </GlassButton>
          </div>

          {/* 3 Multidisciplinary Real WebGL2 GlassCard Showcases over vivid refracting backdrops */}
          <div
            className="enter mt-16 grid w-full max-w-5xl grid-cols-1 gap-5 text-left md:grid-cols-3"
            style={{ "--d": "0.54s", "--rise": "16px" } as React.CSSProperties}
          >
            {dict.hero.pillars.map((pillar, idx) => {
              const style = PILLAR_STYLES[idx] ?? PILLAR_STYLES[1];
              const Icon = style.Icon;

              return (
                <div
                  key={pillar.tag}
                  className="relative isolate overflow-hidden rounded-[28px] border border-border p-3"
                  style={{ background: style.bg }}
                >
                  {/* Geometric light shapes in plain DOM so WebGL2 GlassCard rim visibly bends them */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-8 -right-8 size-36 rounded-full"
                    style={{
                      background:
                        "radial-gradient(circle, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0) 70%)",
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-6 left-6 h-16 w-40 rounded-full"
                    style={{
                      background:
                        "linear-gradient(90deg, rgba(255,255,255,0.45), rgba(0,0,0,0.18))",
                    }}
                  />

                  <GlassCard
                    blur={3.5}
                    className="flex h-full min-h-[168px] w-full flex-col justify-between p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] opacity-70">
                        {pillar.tag}
                      </span>
                      <span className="flex size-8 items-center justify-center rounded-full bg-black/8 dark:bg-white/12">
                        <Icon className="size-4" />
                      </span>
                    </div>

                    <div className="mt-5">
                      <h2 className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight">
                        {pillar.title}
                      </h2>
                      <p className="mt-1 text-xs leading-relaxed opacity-75 sm:text-[13px]">
                        {pillar.desc}
                      </p>
                    </div>
                  </GlassCard>

                  {idx === 1 && (
                    <GlassBadge className="absolute top-2 right-2 bg-[#0b0b0c] text-white dark:bg-white dark:text-[#0b0b0c]">
                      2026
                    </GlassBadge>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
