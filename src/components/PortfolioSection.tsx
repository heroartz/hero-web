"use client";

import React, { useMemo, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Layers, Palette } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import type {
  FilterCategory,
  PortfolioProject,
  VisualProject,
} from "@/types/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { GlassBadge, GlassButton, GlassTabs } from "@/components/liquid-glass";
import { ProjectArtwork } from "@/components/ProjectArtwork";
import { AudioTrackCard } from "@/components/AudioTrackCard";
import { ProjectModal } from "@/components/ProjectModal";

const NARROW_QUERY = "(max-width: 639px)";
const watchNarrow = (cb: () => void) => {
  const mql = window.matchMedia(NARROW_QUERY);
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
};

function VisualProjectCard({
  project,
  onSelect,
}: {
  project: VisualProject;
  onSelect: (project: PortfolioProject) => void;
}) {
  const { dict, t } = useLanguage();
  const isUiUx = project.category === "ui-ux";

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      onClick={() => onSelect(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(project);
        }
      }}
      className="group relative flex cursor-pointer flex-col overflow-hidden rounded-xl border border-border bg-surface p-3 transition-colors duration-200 hover:border-border-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {/* Rich Artwork Stage + Real WebGL2 GlassButton & GlassBadge bending the art behind */}
      <div className="relative h-56 w-full overflow-hidden rounded-lg border border-border">
        <div className="h-full w-full transition-transform duration-500 ease-out will-change-transform group-hover:scale-[1.03]">
          <ProjectArtwork variant={project.artworkVariant} />
        </div>

        {/* Category badge */}
        <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-md bg-black/60 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
          {isUiUx ? (
            <Layers className="size-3" />
          ) : (
            <Palette className="size-3" />
          )}
          <span>
            {isUiUx
              ? dict.portfolio.filters["ui-ux"]
              : dict.portfolio.filters.graphic}
          </span>
        </span>

        {/* Flowing WebGL2 GlassBadge on featured items (short single word per kit rule) */}
        {project.featured && (
          <GlassBadge className="absolute top-2.5 right-2.5 bg-[#3291ff] text-white">
            {project.year}
          </GlassBadge>
        )}

        {/* Real WebGL2 clear GlassButton floating directly over artwork so it refracts it */}
        <div
          className="absolute right-3 bottom-3"
          onClick={(e) => e.stopPropagation()}
        >
          <GlassButton
            size="sm"
            tint={0.22}
            icon={<ArrowUpRight />}
            onClick={() => onSelect(project)}
          >
            {dict.portfolio.inspectCase}
          </GlassButton>
        </div>
      </div>

      {/* Plain Typographic Details */}
      <div className="flex flex-1 flex-col justify-between p-3.5 pt-4">
        <div>
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-[family-name:var(--font-display)] text-lg font-bold leading-snug tracking-tight text-foreground">
              {t(project.title)}
            </h3>
            {!project.featured && (
              <span className="shrink-0 font-mono text-xs text-muted-foreground">
                {project.year}
              </span>
            )}
          </div>
          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {t(project.summary)}
          </p>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {project.tools.slice(0, 4).map((tool) => (
              <span
                key={tool}
                className="rounded-md border border-border bg-muted px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground"
              >
                {tool}
              </span>
            ))}
          </div>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1 rounded-md border border-border bg-background px-2.5 py-0.5 font-mono text-[11px] font-medium text-foreground transition-colors hover:border-border-strong hover:text-brand"
            >
              <span>{project.liveUrl.replace(/^https?:\/\//, "")}</span>
              <ExternalLink className="size-3" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function PortfolioSection() {
  const { dict } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("all");
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);

  const isNarrow = useSyncExternalStore(
    watchNarrow,
    () => window.matchMedia(NARROW_QUERY).matches,
    () => false
  );

  const tabOptions = useMemo(() => {
    const present = new Set(PROJECTS.map((p) => p.category));
    const allOptions = [
      { value: "all" as const, label: dict.portfolio.filters.all },
      { value: "ui-ux" as const, label: dict.portfolio.filters["ui-ux"] },
      { value: "graphic" as const, label: dict.portfolio.filters.graphic },
      {
        value: "production" as const,
        label: dict.portfolio.filters.production,
      },
    ];
    return allOptions.filter(
      (opt) => opt.value === "all" || present.has(opt.value)
    );
  }, [dict.portfolio.filters]);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="projects" className="scroll-mt-20 border-t border-rail">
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

        {/* Header + Real WebGL2 Travelling-Lens GlassTabs */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              {dict.portfolio.eyebrow}
            </span>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-[-0.025em] text-foreground sm:text-4xl">
              {dict.portfolio.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {dict.portfolio.subtitle}
            </p>
          </div>

          <div className="no-scrollbar max-w-full overflow-x-auto py-1.5 -my-1.5 sm:overflow-visible">
            <GlassTabs
              aria-label={dict.portfolio.title}
              size={isNarrow ? "sm" : "lg"}
              value={activeFilter}
              onValueChange={(next) => {
                if (
                  next === "all" ||
                  next === "ui-ux" ||
                  next === "graphic" ||
                  next === "production"
                ) {
                  setActiveFilter(next);
                }
              }}
              options={tabOptions}
            />
          </div>
        </div>

        {/* Project Grid */}
        <motion.div
          layout
          className={`mt-10 grid grid-cols-1 gap-5 ${
            filteredProjects.length <= 2
              ? "md:grid-cols-2"
              : "md:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) =>
              project.kind === "audio" ? (
                <AudioTrackCard
                  key={project.id}
                  project={project}
                  onInspect={setSelectedProject}
                />
              ) : (
                <VisualProjectCard
                  key={project.id}
                  project={project}
                  onSelect={setSelectedProject}
                />
              )
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Full-Viewport Editorial Case Study Sheet */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
      />
    </section>
  );
}
