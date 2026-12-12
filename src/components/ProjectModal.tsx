"use client";

import React from "react";
import { CheckCircle2, Layers, Sparkles, Wrench } from "lucide-react";
import type { PortfolioProject } from "@/types/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogTitle,
} from "@/components/liquid-glass/glass-dialog";
import { ProjectArtwork } from "@/components/ProjectArtwork";

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

/**
 * Powered by Liquid Glass UI's real WebGL2 GlassDialog:
 * the page dims behind a frosted glass pane that bends the backdrop along its rim.
 */
export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { dict, t } = useLanguage();

  return (
    <GlassDialog
      open={project !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <GlassDialogContent className="w-[min(46rem,calc(100%-1.5rem))] max-h-[86dvh] overflow-y-auto rounded-[34px] p-6 sm:p-7">
        {project && (
          <>
            <div>
              <GlassDialogTitle className="font-[family-name:var(--font-display)] text-xl font-extrabold tracking-tight sm:text-2xl">
                {t(project.title)}
              </GlassDialogTitle>
              <GlassDialogDescription className="mt-1 text-sm opacity-75">
                {t(project.subtitle)}
              </GlassDialogDescription>
            </div>

            <div className="mt-2 space-y-5">
              {/* Visual Artwork Preview */}
              <div className="relative h-48 w-full overflow-hidden rounded-2xl border border-black/10 dark:border-white/15 sm:h-56">
                <ProjectArtwork variant={project.artworkVariant} />
                {project.kind === "audio" && (
                  <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/20 bg-black/55 px-3.5 py-2.5 text-white backdrop-blur-md">
                    <div>
                      <p className="text-xs font-semibold">
                        {t(project.audio.title)}
                      </p>
                      <p className="text-[11px] text-white/75">
                        {t(project.audio.credits)}
                      </p>
                    </div>
                    <span className="rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-[11px]">
                      {project.audio.bpm} BPM · {project.audio.musicalKey} ·{" "}
                      {project.audio.durationFormatted}
                    </span>
                  </div>
                )}
              </div>

              {/* Metadata Row */}
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                <div className="rounded-2xl border border-black/8 bg-black/[0.03] p-3 dark:border-white/10 dark:bg-white/[0.05]">
                  <div className="text-[10px] font-semibold uppercase tracking-wider opacity-60">
                    {dict.portfolio.modal.client}
                  </div>
                  <div className="mt-0.5 text-sm font-semibold">
                    {t(project.client)}
                  </div>
                </div>
                <div className="rounded-2xl border border-black/8 bg-black/[0.03] p-3 dark:border-white/10 dark:bg-white/[0.05]">
                  <div className="text-[10px] font-semibold uppercase tracking-wider opacity-60">
                    {dict.portfolio.modal.role}
                  </div>
                  <div className="mt-0.5 text-sm font-semibold">
                    {t(project.role)}
                  </div>
                </div>
                <div className="rounded-2xl border border-black/8 bg-black/[0.03] p-3 dark:border-white/10 dark:bg-white/[0.05]">
                  <div className="text-[10px] font-semibold uppercase tracking-wider opacity-60">
                    {dict.portfolio.modal.year}
                  </div>
                  <div className="mt-0.5 font-mono text-sm font-semibold">
                    {project.year}
                  </div>
                </div>
              </div>

              {/* Impact Metrics */}
              <div className="grid grid-cols-3 gap-2.5">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.value + metric.label.en}
                    className="rounded-2xl border border-black/8 bg-black/[0.03] px-3 py-2.5 text-center dark:border-white/10 dark:bg-white/[0.05]"
                  >
                    <div className="font-[family-name:var(--font-display)] text-lg font-extrabold sm:text-xl">
                      {metric.value}
                    </div>
                    <div className="mt-0.5 text-[11px] opacity-70">
                      {t(metric.label)}
                    </div>
                  </div>
                ))}
              </div>

              {/* Challenge & Approach */}
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                <div className="rounded-2xl border border-black/8 bg-black/[0.03] p-4 dark:border-white/10 dark:bg-white/[0.05]">
                  <h4 className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider opacity-65">
                    <Layers className="size-3.5 text-[#3291ff]" />
                    {dict.portfolio.modal.challenge}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed opacity-85">
                    {t(project.challenge)}
                  </p>
                </div>

                <div className="rounded-2xl border border-black/8 bg-black/[0.03] p-4 dark:border-white/10 dark:bg-white/[0.05]">
                  <h4 className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider opacity-65">
                    <Sparkles className="size-3.5 text-violet-500 dark:text-violet-400" />
                    {dict.portfolio.modal.solution}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed opacity-85">
                    {t(project.solution)}
                  </p>
                </div>
              </div>

              {/* Process Steps */}
              <div>
                <h4 className="text-[11px] font-bold uppercase tracking-wider opacity-65">
                  {dict.portfolio.modal.process}
                </h4>
                <div className="mt-2.5 space-y-2">
                  {project.processSteps.map((step, index) => (
                    <div
                      key={step.title.en}
                      className="flex items-start gap-3 rounded-2xl border border-black/8 bg-black/[0.03] p-3.5 dark:border-white/10 dark:bg-white/[0.05]"
                    >
                      <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-black/10 font-mono text-[11px] font-bold dark:bg-white/15">
                        0{index + 1}
                      </span>
                      <div>
                        <h5 className="text-sm font-semibold">
                          {t(step.title)}
                        </h5>
                        <p className="mt-0.5 text-xs leading-relaxed opacity-75 sm:text-sm">
                          {t(step.description)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Deliverables & Tools */}
              <div className="grid grid-cols-1 gap-4 border-t border-black/10 pt-4 dark:border-white/12 md:grid-cols-2">
                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-wider opacity-65">
                    {dict.portfolio.modal.deliverables}
                  </h4>
                  <ul className="mt-2.5 space-y-1.5">
                    {project.deliverables.map((item) => (
                      <li
                        key={item.en}
                        className="flex items-center gap-2 text-xs sm:text-sm opacity-85"
                      >
                        <CheckCircle2 className="size-4 shrink-0 text-emerald-500" />
                        <span>{t(item)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider opacity-65">
                    <Wrench className="size-3.5" />
                    {dict.portfolio.modal.tools}
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full border border-black/10 bg-black/[0.04] px-2.5 py-1 text-xs font-medium dark:border-white/15 dark:bg-white/[0.08]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <GlassDialogFooter className="mt-4">
              <GlassDialogClose variant="solid">
                {dict.portfolio.modal.close}
              </GlassDialogClose>
            </GlassDialogFooter>
          </>
        )}
      </GlassDialogContent>
    </GlassDialog>
  );
}
