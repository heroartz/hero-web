"use client";

import React, { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { AudioLines, Layers, Palette, Sparkles } from "lucide-react";
import { SKILL_GROUPS } from "@/data/projects";
import { useLanguage } from "@/context/LanguageContext";
import { GlassCard, GlassCounter, GlassTabs } from "@/components/liquid-glass";

const EQ_BARS = [42, 78, 56, 92, 64, 84, 48, 74, 60, 88, 52, 70] as const;

const METRIC_SCOPES = {
  all: { years: 8, shipped: 45, disciplines: 3 },
  "ui-ux": { years: 6, shipped: 21, disciplines: 1 },
  graphic: { years: 8, shipped: 16, disciplines: 1 },
  production: { years: 7, shipped: 14, disciplines: 1 },
} as const;

type MetricScope = keyof typeof METRIC_SCOPES;

export function BentoSkillsSection() {
  const { dict, t } = useLanguage();
  const [scope, setScope] = useState<MetricScope>("all");
  const eqRef = useRef<HTMLDivElement>(null);
  const eqInView = useInView(eqRef, { margin: "120px" });

  const uiUx = SKILL_GROUPS[0]!;
  const graphic = SKILL_GROUPS[1]!;
  const production = SKILL_GROUPS[2]!;
  const activeMetrics = METRIC_SCOPES[scope];

  return (
    <section id="skills" className="scroll-mt-20 border-t border-rail">
      <div className="relative mx-auto w-[calc(100%-1.5rem)] max-w-[1320px] border-x border-rail px-5 py-20 sm:w-[calc(100%-3rem)] sm:px-10 sm:py-24">
        <i
          aria-hidden="true"
          className="rivet"
          style={{ left: "-0.5px", top: "-0.5px", translate: "-50% -50%" }}
        />
        <i
          aria-hidden="true"
          className="rivet"
          style={{ right: "-0.5px", top: "-0.5px", translate: "50% -50%" }}
        />

        {/* Section Heading */}
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            {dict.skills.eyebrow}
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-[-0.025em] text-foreground sm:text-4xl">
            {dict.skills.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {dict.skills.subtitle}
          </p>
        </div>

        {/* Asymmetric Architectural Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Card 1: UI/UX & Digital Product (7 cols) */}
          <div className="flex flex-col justify-between rounded-xl border border-border bg-surface p-6 sm:p-7 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-muted px-2.5 py-1 text-xs font-medium text-foreground">
                    <Layers className="size-3.5 text-[#3291ff]" />
                    <span>{t(uiUx.subtitle)}</span>
                  </span>
                  <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-foreground">
                    {t(uiUx.title)}
                  </h3>
                </div>
                <span className="font-mono text-xs font-semibold text-muted-foreground">
                  01 / UI·UX
                </span>
              </div>

              <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-muted-foreground">
                {t(uiUx.description)}
              </p>

              <div
                className={`mt-6 grid grid-cols-1 gap-3 ${
                  uiUx.tools.length > 1 ? "sm:grid-cols-2" : ""
                }`}
              >
                {uiUx.tools.map((tool) => (
                  <div
                    key={tool.name}
                    className="rounded-lg border border-border bg-muted/50 p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-foreground">
                        {tool.name}
                      </span>
                      <span className="font-mono text-xs font-semibold text-brand tabular-nums">
                        {tool.level}%
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {t(tool.note)}
                    </p>
                    <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-xs bg-black/8 dark:bg-white/10">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: tool.level / 100 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full w-full origin-left rounded-xs bg-brand will-change-transform"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2 pt-2">
              {uiUx.highlights.map((h) => (
                <span
                  key={h.en}
                  className="rounded-md border border-border bg-stage px-2.5 py-1 text-xs font-medium text-muted-foreground"
                >
                  {t(h)}
                </span>
              ))}
            </div>
          </div>

          {/* Card 2: Graphic & 3D Direction (5 cols) */}
          <div className="flex flex-col justify-between rounded-xl border border-border bg-surface p-6 sm:p-7 lg:col-span-5">
            <div>
              <div className="flex items-start justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-muted px-2.5 py-1 text-xs font-medium text-foreground">
                  <Palette className="size-3.5 text-amber-500" />
                  <span>{t(graphic.subtitle)}</span>
                </span>
                <span className="font-mono text-xs font-semibold text-muted-foreground">
                  02 / VISUAL
                </span>
              </div>

              <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-foreground">
                {t(graphic.title)}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                {t(graphic.description)}
              </p>

              <div className="mt-5 space-y-3">
                {graphic.tools.map((tool) => (
                  <div
                    key={tool.name}
                    className="rounded-lg border border-border bg-muted/50 p-3.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-foreground">
                        {tool.name}
                      </span>
                      <span className="font-mono text-xs font-semibold text-amber-600 dark:text-amber-400 tabular-nums">
                        {tool.level}%
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {t(tool.note)}
                    </p>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-xs bg-black/8 dark:bg-white/10">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: tool.level / 100 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full w-full origin-left rounded-xs bg-amber-500 will-change-transform"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2 pt-2">
              {graphic.highlights.map((h) => (
                <span
                  key={h.en}
                  className="rounded-md border border-border bg-stage px-2.5 py-1 text-xs font-medium text-muted-foreground"
                >
                  {t(h)}
                </span>
              ))}
            </div>
          </div>

          {/* Card 3: Audio & Media Production (6 cols) */}
          <div className="flex flex-col justify-between rounded-xl border border-border bg-surface p-6 sm:p-7 lg:col-span-6">
            <div>
              <div className="flex items-start justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-muted px-2.5 py-1 text-xs font-medium text-foreground">
                  <AudioLines className="size-3.5 text-violet-500" />
                  <span>{t(production.subtitle)}</span>
                </span>
                <span className="font-mono text-xs font-semibold text-muted-foreground">
                  03 / AUDIO
                </span>
              </div>

              <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-foreground">
                {t(production.title)}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                {t(production.description)}
              </p>

              {/* Animated Studio EQ Strip */}
              <div className="mt-5 flex items-center justify-between gap-4 rounded-lg border border-border bg-stage px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-xs bg-violet-500" />
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {dict.skills.liveSynthLabel}
                  </span>
                </div>
                <div
                  ref={eqRef}
                  aria-hidden="true"
                  className="flex h-7 items-end gap-1"
                >
                  {EQ_BARS.map((height, idx) => (
                    <motion.span
                      key={idx}
                      animate={
                        eqInView
                          ? {
                              scaleY: [
                                Math.max(22, height - 28) / 100,
                                height / 100,
                                Math.max(20, height - 35) / 100,
                              ],
                            }
                          : { scaleY: height / 100 }
                      }
                      transition={
                        eqInView
                          ? {
                              duration: 1.4 + (idx % 4) * 0.25,
                              repeat: Infinity,
                              ease: "easeInOut",
                              delay: idx * 0.08,
                            }
                          : { duration: 0 }
                      }
                      className="h-full w-1 origin-bottom rounded-xs bg-violet-500/85 will-change-transform"
                    />
                  ))}
                </div>
              </div>

              <div className="mt-4 space-y-3">
                {production.tools.map((tool) => (
                  <div
                    key={tool.name}
                    className="rounded-lg border border-border bg-muted/50 p-3.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-foreground">
                        {tool.name}
                      </span>
                      <span className="font-mono text-xs font-semibold text-violet-600 dark:text-violet-400 tabular-nums">
                        {tool.level}%
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {t(tool.note)}
                    </p>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-xs bg-black/8 dark:bg-white/10">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: tool.level / 100 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full w-full origin-left rounded-xs bg-violet-500 will-change-transform"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2 pt-2">
              {production.highlights.map((h) => (
                <span
                  key={h.en}
                  className="rounded-md border border-border bg-stage px-2.5 py-1 text-xs font-medium text-muted-foreground"
                >
                  {t(h)}
                </span>
              ))}
            </div>
          </div>

          {/* Card 4: Multidisciplinary Synergy — Real WebGL2 GlassCard + GlassCounter drum over clean architectural stage (6 cols) */}
          <div className="relative isolate flex flex-col justify-between overflow-hidden rounded-xl border border-border bg-stage p-3 sm:p-4 lg:col-span-6">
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
              blur={4}
              className="flex h-full w-full flex-col justify-between rounded-lg p-6 sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background/70 px-2.5 py-1 text-xs font-semibold">
                    <Sparkles className="size-3.5 text-brand" />
                    <span>360° Creative Pipeline</span>
                  </span>

                  <GlassTabs
                    aria-label="Discipline metrics"
                    size="sm"
                    value={scope}
                    onValueChange={(v) => {
                      if (
                        v === "all" ||
                        v === "ui-ux" ||
                        v === "graphic" ||
                        v === "production"
                      ) {
                        setScope(v);
                      }
                    }}
                    options={[
                      { value: "all", label: dict.portfolio.filters.all },
                      { value: "ui-ux", label: "UI/UX" },
                      { value: "graphic", label: "Visual" },
                      { value: "production", label: "Audio" },
                    ]}
                  />
                </div>

                <h3 className="mt-5 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight sm:text-3xl">
                  {dict.skills.synergyTitle}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed opacity-80 sm:text-base">
                  {dict.skills.synergyBody}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {[
                    "Figma · UI/UX",
                    "Figma & Photoshop · Visual",
                    "FL Studio · Audio",
                  ].map((flow) => (
                    <span
                      key={flow}
                      className="rounded-md border border-black/10 bg-black/[0.04] px-2.5 py-1 font-mono text-xs font-medium dark:border-white/15 dark:bg-white/[0.08]"
                    >
                      {flow}
                    </span>
                  ))}
                </div>
              </div>

              {/* Real GlassCounter rolling drum digits from liquid-glass kit */}
              <div className="mt-8 grid grid-cols-3 gap-3 border-t border-black/10 pt-6 dark:border-white/15">
                <div className="rounded-lg bg-black/[0.04] px-3 py-3.5 text-center dark:bg-white/[0.08]">
                  <div className="font-[family-name:var(--font-display)] text-2xl font-extrabold tabular-nums sm:text-3xl">
                    <GlassCounter value={activeMetrics.years} />+
                  </div>
                  <div className="mt-1 text-[11px] font-medium opacity-75">
                    {dict.skills.synergyStats[0]?.label}
                  </div>
                </div>

                <div className="rounded-lg bg-black/[0.04] px-3 py-3.5 text-center dark:bg-white/[0.08]">
                  <div className="font-[family-name:var(--font-display)] text-2xl font-extrabold tabular-nums sm:text-3xl">
                    <GlassCounter value={activeMetrics.shipped} />+
                  </div>
                  <div className="mt-1 text-[11px] font-medium opacity-75">
                    {dict.skills.synergyStats[1]?.label}
                  </div>
                </div>

                <div className="rounded-lg bg-black/[0.04] px-3 py-3.5 text-center dark:bg-white/[0.08]">
                  <div className="font-[family-name:var(--font-display)] text-2xl font-extrabold tabular-nums sm:text-3xl">
                    <GlassCounter value={activeMetrics.disciplines} />
                  </div>
                  <div className="mt-1 text-[11px] font-medium opacity-75">
                    {dict.skills.synergyStats[2]?.label}
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}
