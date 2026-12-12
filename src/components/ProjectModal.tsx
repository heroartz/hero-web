"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ExternalLink,
  Pause,
  Play,
  Volume2,
  X,
} from "lucide-react";
import { PROJECTS } from "@/data/projects";
import type { AudioProject, PortfolioProject } from "@/types/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { audioEngine, type PlaybackSnapshot } from "@/lib/audioEngine";
import { ProjectArtwork } from "@/components/ProjectArtwork";

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onSelectProject?: (project: PortfolioProject) => void;
}

function formatSeconds(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const mins = Math.floor(safe / 60);
  const rem = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
}

function CaseStudyAudioBar({ project }: { project: AudioProject }) {
  const { dict, t } = useLanguage();
  const audio = project.audio!;
  const [snap, setSnap] = useState<PlaybackSnapshot>(() =>
    audioEngine.getSnapshot()
  );

  useEffect(() => {
    return audioEngine.subscribe((next) => {
      setSnap((prev) =>
        next.trackId === audio.id || prev.trackId === audio.id ? next : prev
      );
    });
  }, [audio.id]);

  const isCurrent = snap.trackId === audio.id;
  const isPlaying = isCurrent && snap.isPlaying;
  const progress = isCurrent ? snap.progress : 0;
  const currentTime = isCurrent ? snap.currentTime : 0;
  const energy = isPlaying ? snap.energy : 0;

  return (
    <div className="border-t border-rail bg-surface px-5 py-4 sm:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
        <button
          type="button"
          onClick={() => audioEngine.toggleTrack(audio.id, audio.synthPreset)}
          className="inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg bg-foreground px-4 text-xs font-semibold text-background transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {isPlaying ? (
            <Pause className="size-3.5" />
          ) : (
            <Play className="size-3.5" />
          )}
          <span>{isPlaying ? dict.portfolio.playing : dict.portfolio.paused}</span>
        </button>

        {/* Seekable GPU-composited waveform */}
        <div
          role="slider"
          tabIndex={0}
          aria-label={t(audio.title)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const ratio = (e.clientX - rect.left) / rect.width;
            audioEngine.seek(audio.id, audio.synthPreset, ratio);
          }}
          className="flex h-10 flex-1 cursor-pointer items-end gap-[3px] py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {audio.waveform.map((baseHeight, idx) => {
            const barRatio = idx / audio.waveform.length;
            const isPlayed = barRatio <= progress;
            const waveBoost = isPlaying
              ? Math.sin(idx * 0.65 + currentTime * 7.5) * (10 + energy * 22)
              : 0;
            const heightPct = Math.min(100, Math.max(16, baseHeight + waveBoost));

            return (
              <span
                key={idx}
                className="h-full flex-1 origin-bottom rounded-xs transition-opacity duration-150 will-change-transform"
                style={{
                  transform: `scaleY(${(heightPct / 100).toFixed(3)})`,
                  backgroundColor: isPlayed
                    ? audio.synthPreset.accentColor
                    : "currentColor",
                  opacity: isPlayed ? 1 : 0.22,
                }}
              />
            );
          })}
        </div>

        <div className="flex shrink-0 items-center justify-between gap-4 font-mono text-[11px] text-muted-foreground tabular-nums sm:justify-end">
          <span className="inline-flex items-center gap-1.5">
            <Volume2 className="size-3.5" />
            <span>
              {audio.bpm} BPM · {audio.musicalKey}
            </span>
          </span>
          <span className="text-foreground">
            {formatSeconds(currentTime)} / {audio.durationFormatted}
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Full-viewport editorial Case Study Sheet built in the portfolio's exact
 * architectural rail-and-rivet language—spacious Swiss typography, hairline
 * dividers, interactive audio auditioning, keyboard navigation, and zero
 * cluttered nested boxes.
 */
export function ProjectModal({
  project,
  onClose,
  onSelectProject,
}: ProjectModalProps) {
  const { locale, dict, t } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const { index, prevProject, nextProject } = useMemo(() => {
    if (!project) {
      return { index: -1, prevProject: null, nextProject: null };
    }
    const idx = PROJECTS.findIndex((p) => p.id === project.id);
    if (idx === -1) {
      return { index: 0, prevProject: null, nextProject: null };
    }
    const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length] ?? null;
    const next = PROJECTS[(idx + 1) % PROJECTS.length] ?? null;
    return { index: idx, prevProject: prev, nextProject: next };
  }, [project]);

  // Lock body scroll while case study sheet is open
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [project]);

  // Reset scroll position and reading progress when switching projects
  useEffect(() => {
    if (!project) return;
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: 0, behavior: "instant" });
    }
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = "scaleX(0)";
    }
  }, [project]);

  // Keyboard navigation: ESC to close, Left/Right arrows to browse projects
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowRight" && nextProject && onSelectProject) {
        e.preventDefault();
        onSelectProject(nextProject);
      } else if (e.key === "ArrowLeft" && prevProject && onSelectProject) {
        e.preventDefault();
        onSelectProject(prevProject);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, prevProject, nextProject, onClose, onSelectProject]);

  // GPU-composited reading progress indicator inside the scroll container
  useEffect(() => {
    const el = scrollRef.current;
    if (!project || !el) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const max = el.scrollHeight - el.clientHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, el.scrollTop / max)) : 0;
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(update);
    };

    update();
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [project]);

  if (!mounted) return null;

  const categoryLabel = project
    ? project.category === "ui-ux"
      ? dict.portfolio.filters["ui-ux"]
      : project.category === "graphic"
        ? dict.portfolio.filters.graphic
        : dict.portfolio.filters.production
    : "";

  const isTr = locale === "tr";

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          key="case-study-overlay"
          data-glass-skip=""
          role="dialog"
          aria-modal="true"
          aria-label={t(project.title)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[120] flex flex-col bg-background text-foreground"
        >
          {/* Sticky Editorial Top Utility Bar */}
          <header className="relative z-20 shrink-0 border-b border-rail bg-background/90 backdrop-blur-xl">
            <div className="mx-auto flex h-14 w-[calc(100%-1.5rem)] max-w-[1180px] items-center justify-between gap-4 border-x border-rail px-4 sm:w-[calc(100%-3rem)] sm:px-8">
              <div className="flex min-w-0 items-center gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-border bg-surface px-2.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-border-strong hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <ArrowLeft className="size-3.5" />
                  <span>{isTr ? "Projeler" : "Projects"}</span>
                </button>

                <span className="hidden h-4 w-px bg-border sm:inline-block" />

                <span className="hidden truncate font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground sm:inline">
                  {String(index + 1).padStart(2, "0")} /{" "}
                  {String(PROJECTS.length).padStart(2, "0")} · {categoryLabel}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                {onSelectProject && prevProject && nextProject && (
                  <div className="hidden items-center gap-1 sm:flex">
                    <button
                      type="button"
                      onClick={() => onSelectProject(prevProject)}
                      title={t(prevProject.title)}
                      aria-label={isTr ? "Önceki proje" : "Previous project"}
                      className="inline-flex size-8 cursor-pointer items-center justify-center rounded-md border border-border bg-surface text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
                    >
                      <ArrowLeft className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectProject(nextProject)}
                      title={t(nextProject.title)}
                      aria-label={isTr ? "Sonraki proje" : "Next project"}
                      className="inline-flex size-8 cursor-pointer items-center justify-center rounded-md border border-border bg-surface text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
                    >
                      <ArrowRight className="size-3.5" />
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label={dict.portfolio.modal.close}
                  className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md border border-border bg-surface px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="hidden font-mono text-[10px] tracking-wider sm:inline">
                    ESC
                  </span>
                  <X className="size-3.5" />
                </button>
              </div>
            </div>

            {/* GPU-composited scroll reading bar */}
            <div
              ref={progressBarRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-brand will-change-transform"
              style={{ transform: "scaleX(0)" }}
            />
          </header>

          {/* Scrollable Editorial Case Study Body */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto overscroll-contain"
          >
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto w-[calc(100%-1.5rem)] max-w-[1180px] border-x border-rail sm:w-[calc(100%-3rem)]"
            >
              {/* Hero Editorial Header */}
              <div className="relative px-5 pt-10 pb-10 sm:px-12 sm:pt-14 sm:pb-12">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-brand">
                  <span>{categoryLabel}</span>
                  <span className="text-muted-foreground/50">/</span>
                  <span className="text-muted-foreground">{project.year}</span>
                </div>

                <h1 className="mt-4 max-w-[22ch] font-[family-name:var(--font-display)] text-2xl font-extrabold leading-[1.1] tracking-[-0.03em] text-balance text-foreground sm:text-4xl lg:text-[46px]">
                  {t(project.title)}
                </h1>

                <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
                  {t(project.summary)}
                </p>

                {/* Minimal Editorial Tags + External Link */}
                <div className="mt-6 flex flex-wrap items-center gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag.en}
                      className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
                    >
                      #{t(tag)}
                    </span>
                  ))}

                  {project.kind === "visual" && project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-foreground bg-foreground px-3 py-1 text-xs font-semibold text-background transition-opacity hover:opacity-90"
                    >
                      <span>
                        {isTr ? "Siteyi Ziyaret Et" : "Visit Live Site"}
                      </span>
                      <ExternalLink className="size-3.5" />
                    </a>
                  )}

                  {project.kind === "audio" && project.youtube && (
                    <a
                      href={project.youtube.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-foreground bg-foreground px-3 py-1 text-xs font-semibold text-background transition-opacity hover:opacity-90"
                    >
                      <span>
                        {isTr ? "YouTube'da İzle" : "Watch on YouTube"}
                      </span>
                      <ExternalLink className="size-3.5" />
                    </a>
                  )}
                </div>
              </div>

              {/* Architectural Metadata Spec Bar — hairline divided, no stacked boxes */}
              <div className="relative grid grid-cols-1 divide-y border-y border-rail divide-rail sm:grid-cols-3 sm:divide-x sm:divide-y-0">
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

                <div className="px-5 py-4 sm:px-12 sm:py-5">
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    {dict.portfolio.modal.client}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-foreground">
                    {t(project.client)}
                  </div>
                </div>

                <div className="px-5 py-4 sm:px-8 sm:py-5">
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    {dict.portfolio.modal.role}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-foreground">
                    {t(project.role)}
                  </div>
                </div>

                <div className="px-5 py-4 sm:px-8 sm:py-5">
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    {dict.portfolio.modal.year}
                  </div>
                  <div className="mt-1 font-mono text-sm font-semibold text-foreground">
                    {project.year}
                  </div>
                </div>
              </div>

              {/* Wide Cinema Showcase Stage */}
              <div className="relative border-b border-rail bg-stage">
                <div className="flex items-center justify-between border-b border-rail px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground sm:px-12">
                  <span>
                    FIG. {String(index + 1).padStart(2, "0")} — {t(project.subtitle)}
                  </span>
                  <span className="hidden sm:inline">{project.slug}</span>
                </div>

                {project.kind === "audio" && project.youtube ? (
                  <>
                    <div className="relative aspect-video w-full overflow-hidden bg-black">
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${project.youtube.videoId}?start=${project.youtube.startSeconds ?? 0}&rel=0`}
                        title={t(project.title)}
                        className="h-full w-full border-0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                      />
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-rail bg-surface px-5 py-3.5 text-xs sm:px-12">
                      <span className="font-mono text-[11px] text-muted-foreground">
                        {t(project.youtube.creditRole)}
                      </span>
                      <a
                        href={project.youtube.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-foreground transition-colors hover:text-brand"
                      >
                        <span>
                          {isTr ? "YouTube'da Aç" : "Open on YouTube"}
                        </span>
                        <ExternalLink className="size-3.5" />
                      </a>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="relative h-[260px] w-full overflow-hidden sm:h-[380px]">
                      <ProjectArtwork variant={project.artworkVariant} />
                    </div>

                    {project.kind === "audio" && project.audio && (
                      <CaseStudyAudioBar project={project} />
                    )}

                    {project.kind === "visual" && project.liveUrl && (
                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-rail bg-surface px-5 py-3.5 text-xs sm:px-12">
                        <span className="font-mono text-[11px] text-muted-foreground">
                          {project.liveUrl}
                        </span>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-foreground transition-colors hover:text-brand"
                        >
                          <span>
                            {isTr ? "Canlı Siteyi Aç" : "Open Live Site"}
                          </span>
                          <ExternalLink className="size-3.5" />
                        </a>
                      </div>
                    )}
                  </>
                )}
              </div>

              {/* Swiss Editorial Impact Metrics — Large Display Typography, Zero Nested Boxes */}
              <div className="relative grid grid-cols-1 divide-y border-b border-rail divide-rail sm:grid-cols-3 sm:divide-x sm:divide-y-0">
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

                {project.metrics.map((metric, mIdx) => (
                  <div
                    key={metric.value + metric.label.en}
                    className="px-5 py-7 sm:px-12 sm:py-9"
                  >
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground/70">
                      0{mIdx + 1} / {isTr ? "ETKİ" : "IMPACT"}
                    </div>
                    <div className="mt-2 font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-foreground tabular-nums sm:text-4xl">
                      {metric.value}
                    </div>
                    <div className="mt-1.5 text-xs font-medium text-muted-foreground sm:text-sm">
                      {t(metric.label)}
                    </div>
                  </div>
                ))}
              </div>

              {/* Editorial Narrative: Challenge & Approach (Clean 2-Column Split) */}
              <div className="grid grid-cols-1 divide-y border-b border-rail divide-rail md:grid-cols-2 md:divide-x md:divide-y-0">
                <section className="px-5 py-9 sm:px-12 sm:py-12">
                  <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-brand">
                    01 · {dict.portfolio.modal.challenge}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-foreground/90 sm:text-base sm:leading-[1.75]">
                    {t(project.challenge)}
                  </p>
                </section>

                <section className="px-5 py-9 sm:px-12 sm:py-12">
                  <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-brand">
                    02 · {dict.portfolio.modal.solution}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-foreground/90 sm:text-base sm:leading-[1.75]">
                    {t(project.solution)}
                  </p>
                </section>
              </div>

              {/* Architectural Process Rows (No Stacked Cards) */}
              <section className="border-b border-rail">
                <div className="border-b border-rail px-5 py-5 sm:px-12 sm:py-6">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    03 · {dict.portfolio.modal.process}
                  </span>
                </div>

                <div className="divide-y divide-rail">
                  {project.processSteps.map((step, sIdx) => (
                    <div
                      key={step.title.en}
                      className="grid grid-cols-1 gap-3 px-5 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:px-12 sm:py-7"
                    >
                      <div className="font-mono text-xs font-semibold text-muted-foreground/70 sm:col-span-2">
                        STEP 0{sIdx + 1}
                      </div>
                      <h3 className="font-[family-name:var(--font-display)] text-base font-bold tracking-tight text-foreground sm:col-span-4">
                        {t(step.title)}
                      </h3>
                      <p className="text-sm leading-relaxed text-muted-foreground sm:col-span-6">
                        {t(step.description)}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Deliverables & Tooling Spec */}
              <div className="grid grid-cols-1 divide-y border-b border-rail divide-rail md:grid-cols-12 md:divide-x md:divide-y-0">
                <section className="px-5 py-9 sm:px-12 sm:py-11 md:col-span-7">
                  <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    {dict.portfolio.modal.deliverables}
                  </h3>
                  <ul className="mt-5 divide-y divide-rail border-t border-rail">
                    {project.deliverables.map((item) => (
                      <li
                        key={item.en}
                        className="flex items-center gap-3 py-3.5 text-sm text-foreground"
                      >
                        <Check className="size-4 shrink-0 text-brand" />
                        <span>{t(item)}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="px-5 py-9 sm:px-10 sm:py-11 md:col-span-5">
                  <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    {dict.portfolio.modal.tools}
                  </h3>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md border border-border bg-surface px-3 py-1.5 font-mono text-xs font-medium text-foreground"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </section>
              </div>

              {/* Next Project Editorial Footer Banner */}
              {onSelectProject && nextProject && (
                <button
                  type="button"
                  onClick={() => onSelectProject(nextProject)}
                  className="group flex w-full cursor-pointer items-center justify-between gap-6 px-5 py-10 text-left transition-colors hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:px-12 sm:py-14"
                >
                  <div className="min-w-0">
                    <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                      {isTr ? "Sonraki Proje" : "Next Case Study"} ·{" "}
                      {nextProject.year}
                    </div>
                    <div className="mt-2 truncate font-[family-name:var(--font-display)] text-xl font-extrabold tracking-tight text-foreground transition-colors group-hover:text-brand sm:text-3xl">
                      {t(nextProject.title)}
                    </div>
                  </div>

                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-foreground transition-transform duration-200 group-hover:translate-x-1 group-hover:border-border-strong sm:size-12">
                    <ArrowUpRight className="size-5" />
                  </span>
                </button>
              )}
            </motion.article>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
