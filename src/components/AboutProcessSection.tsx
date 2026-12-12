"use client";

import React from "react";
import { Compass, MapPin } from "lucide-react";
import { METHODOLOGY_STEPS } from "@/data/projects";
import { useLanguage } from "@/context/LanguageContext";
import { GlassCard } from "@/components/liquid-glass";

export function AboutProcessSection() {
  const { dict, t } = useLanguage();

  return (
    <section id="about" className="scroll-mt-20 border-t border-rail">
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

        {/* Heading */}
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            {dict.about.eyebrow}
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-[-0.025em] text-foreground sm:text-4xl">
            {dict.about.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {dict.about.subtitle}
          </p>
        </div>

        {/* Biography Panel with Real WebGL2 GlassCard Monogram Feature */}
        <div className="mt-10 rounded-[28px] border border-border bg-surface p-6 sm:p-9">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            {/* Left Monogram Stage + Studio Info */}
            <div className="flex flex-col gap-3.5 lg:col-span-4">
              <div
                className="relative isolate flex h-48 w-full items-center justify-center overflow-hidden rounded-[22px] border border-border p-5"
                style={{
                  background:
                    "linear-gradient(135deg, #3291ff 0%, #6366f1 50%, #ec4899 100%)",
                }}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-8 -left-8 size-36 rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0) 70%)",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-6 -bottom-8 size-36 rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(251,191,36,0.75) 0%, rgba(251,191,36,0) 70%)",
                  }}
                />

                <GlassCard
                  blur={2}
                  tint={0.35}
                  className="flex size-28 items-center justify-center rounded-full"
                >
                  <span className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight">
                    {dict.brand.monogram}
                  </span>
                </GlassCard>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                <div className="flex items-center gap-3 rounded-2xl border border-border bg-muted/60 px-4 py-3">
                  <MapPin className="size-4 shrink-0 text-brand" />
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                      {dict.about.locationLabel}
                    </div>
                    <div className="text-xs font-semibold text-foreground">
                      {dict.about.locationValue}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-border bg-muted/60 px-4 py-3">
                  <Compass className="size-4 shrink-0 text-violet-500" />
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                      {dict.about.focusLabel}
                    </div>
                    <div className="text-xs font-semibold text-foreground">
                      {dict.about.focusValue}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Editorial Bio */}
            <div className="space-y-4 lg:col-span-8">
              <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold leading-snug tracking-tight text-foreground sm:text-3xl">
                {dict.about.bioHeading}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base sm:leading-relaxed">
                {dict.about.bioP1}
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base sm:leading-relaxed">
                {dict.about.bioP2}
              </p>
            </div>
          </div>
        </div>

        {/* Methodology Steps */}
        <div className="mt-10">
          <h3 className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-foreground sm:text-xl">
            {dict.about.workflowTitle}
          </h3>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {METHODOLOGY_STEPS.map((step) => (
              <div
                key={step.number}
                className="flex flex-col justify-between rounded-[24px] border border-border bg-surface p-5 transition-colors duration-200 hover:border-border-strong"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-stage font-mono text-xs font-bold text-foreground">
                      {step.number}
                    </span>
                    <div className="flex gap-1.5">
                      {step.disciplines.map((d) => (
                        <span
                          key={d}
                          className={`size-2 rounded-full ${
                            d === "ui-ux"
                              ? "bg-[#3291ff]"
                              : d === "graphic"
                                ? "bg-amber-500"
                                : "bg-violet-500"
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <h4 className="mt-4 font-[family-name:var(--font-display)] text-base font-bold tracking-tight text-foreground">
                    {t(step.title)}
                  </h4>
                  <p className="mt-0.5 text-xs font-medium text-brand">
                    {t(step.subtitle)}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {t(step.description)}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 pt-2">
                  {step.disciplines.map((d) => (
                    <span
                      key={d}
                      className="rounded-full border border-border bg-muted px-2.5 py-0.5 text-[10px] font-medium text-muted-foreground"
                    >
                      {d === "ui-ux"
                        ? "UI/UX"
                        : d === "graphic"
                          ? "Graphic"
                          : "Audio"}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
