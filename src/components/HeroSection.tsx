"use client";

import React from "react";
import { ArrowDownRight, AudioLines, Layers, Mail, Palette } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { GlassBadge, GlassButton, GlassCard } from "@/components/liquid-glass";

const PILLAR_STYLES = [
  {
    Icon: Palette,
    accent: "text-amber-600 dark:text-amber-400",
    badge: "Visual",
  },
  {
    Icon: Layers,
    accent: "text-brand",
    badge: "UI/UX",
  },
  {
    Icon: AudioLines,
    accent: "text-violet-600 dark:text-violet-400",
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
          {/* Status & Disciplines Strip */}
          <div
            className="enter inline-flex flex-wrap items-center justify-center gap-2 rounded-md border border-border bg-surface/90 px-3.5 py-1.5 text-xs font-medium text-muted-foreground"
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
            <span className="text-brand">{dict.hero.headlineAccent}</span>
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

          {/* 3 Multidisciplinary Real WebGL2 GlassCard Showcases over clean architectural backdrops */}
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
                  className="relative isolate overflow-hidden rounded-xl border border-border bg-stage p-2.5"
                >
                  {/* Crisp architectural lines in plain DOM for subtle GlassCard rim refraction */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-60"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, var(--rail) 1px, transparent 1px), linear-gradient(to bottom, var(--rail) 1px, transparent 1px)",
                      backgroundSize: "28px 28px",
                    }}
                  />

                  <GlassCard
                    blur={3.5}
                    className="flex h-full min-h-[168px] w-full flex-col justify-between rounded-lg p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] opacity-70">
                        {pillar.tag}
                      </span>
                      <span
                        className={`flex size-8 items-center justify-center rounded-md border border-border bg-background/70 ${style.accent}`}
                      >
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
