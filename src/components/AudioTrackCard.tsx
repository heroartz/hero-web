"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  AudioLines,
  ExternalLink,
  Info,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Volume2,
} from "lucide-react";
import type { AudioProject } from "@/types/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { audioEngine, type PlaybackSnapshot } from "@/lib/audioEngine";
import {
  GlassBadge,
  GlassButton,
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassCard,
} from "@/components/liquid-glass";
import { RangeSlider } from "@/components/liquid-glass/controls/RangeSlider";

interface AudioTrackCardProps {
  project: AudioProject;
  onInspect: (project: AudioProject) => void;
}

function formatSeconds(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const mins = Math.floor(safe / 60);
  const rem = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
}

function YouTubeProductionCard({ project, onInspect }: AudioTrackCardProps) {
  const { locale, dict, t } = useLanguage();
  const [playingEmbed, setPlayingEmbed] = useState(false);
  const youtube = project.youtube!;
  const isTr = locale === "tr";

  const embedSrc = `https://www.youtube-nocookie.com/embed/${youtube.videoId}?start=${youtube.startSeconds ?? 0}&autoplay=1&rel=0`;
  const thumbnailSrc = `https://i.ytimg.com/vi/${youtube.videoId}/maxresdefault.jpg`;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      onClick={() => onInspect(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onInspect(project);
        }
      }}
      className="group relative flex cursor-pointer flex-col overflow-hidden rounded-xl border border-border bg-surface p-3 transition-colors duration-200 hover:border-border-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {/* YouTube Audio / Video Production Stage */}
      <div
        className="relative h-56 w-full overflow-hidden rounded-lg border border-border bg-[#0c0d12]"
        onClick={(e) => {
          if (playingEmbed) e.stopPropagation();
        }}
      >
        {playingEmbed ? (
          <iframe
            src={embedSrc}
            title={t(project.title)}
            className="h-full w-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <>
            <img
              src={thumbnailSrc}
              alt={t(project.title)}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 ease-out will-change-transform group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/35"
            />

            {/* Category badge */}
            <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-md bg-black/60 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
              <AudioLines className="size-3" />
              <span>{dict.portfolio.filters.production}</span>
            </span>

            {/* Duration GlassBadge */}
            <GlassBadge className="absolute top-2.5 right-2.5 bg-[#3291ff] text-white">
              {youtube.durationFormatted}
            </GlassBadge>

            {/* Centered Play trigger */}
            <div
              className="absolute inset-0 flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                aria-label={isTr ? "Videoyu oynat" : "Play video"}
                onClick={() => setPlayingEmbed(true)}
                className="inline-flex size-14 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-black/55 text-white backdrop-blur-md transition-transform duration-200 hover:scale-105 hover:bg-black/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Play className="ml-0.5 size-6 fill-current" />
              </button>
            </div>

            {/* Credit pill bottom-left */}
            <span className="absolute bottom-3 left-3 hidden max-w-[55%] truncate rounded-md bg-black/60 px-2.5 py-1 font-mono text-[10px] font-medium text-white/90 backdrop-blur-md sm:inline-block">
              {youtube.channel} · Music by Hero
            </span>

            {/* Real WebGL2 GlassButton to inspect case study */}
            <div
              className="absolute right-3 bottom-3"
              onClick={(e) => e.stopPropagation()}
            >
              <GlassButton
                size="sm"
                tint={0.22}
                icon={<ArrowUpRight />}
                onClick={() => onInspect(project)}
              >
                {dict.portfolio.inspectCase}
              </GlassButton>
            </div>
          </>
        )}
      </div>

      {/* Plain Typographic Details */}
      <div className="flex flex-1 flex-col justify-between p-3.5 pt-4">
        <div>
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-[family-name:var(--font-display)] text-lg font-bold leading-snug tracking-tight text-foreground">
              {t(project.title)}
            </h3>
            <span className="shrink-0 font-mono text-xs text-muted-foreground">
              {project.year}
            </span>
          </div>
          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {t(project.summary)}
          </p>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {project.tools.slice(0, 3).map((tool) => (
              <span
                key={tool}
                className="rounded-md border border-border bg-muted px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground"
              >
                {tool}
              </span>
            ))}
          </div>

          <a
            href={youtube.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1 rounded-md border border-border bg-background px-2.5 py-0.5 font-mono text-[11px] font-medium text-foreground transition-colors hover:border-border-strong hover:text-brand"
          >
            <span>YouTube</span>
            <ExternalLink className="size-3" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

function SynthAudioTrackCard({ project, onInspect }: AudioTrackCardProps) {
  const { dict, t } = useLanguage();
  const [snap, setSnap] = useState<PlaybackSnapshot>(() =>
    audioEngine.getSnapshot()
  );

  const audio = project.audio!;

  useEffect(() => {
    return audioEngine.subscribe((next) => {
      setSnap((prev) =>
        next.trackId === audio.id || prev.trackId === audio.id ? next : prev
      );
    });
  }, [audio.id]);

  const isCurrentTrack = snap.trackId === audio.id;
  const isPlaying = isCurrentTrack && snap.isPlaying;
  const progress = isCurrentTrack ? snap.progress : 0;
  const currentTime = isCurrentTrack ? snap.currentTime : 0;
  const energy = isPlaying ? snap.energy : 0;

  const handleTogglePlay = () => {
    audioEngine.toggleTrack(audio.id, audio.synthPreset);
  };

  const handleSkip = (deltaSec: number) => {
    const nextSec = Math.min(
      audio.synthPreset.durationSeconds - 1,
      Math.max(0, currentTime + deltaSec)
    );
    audioEngine.seek(
      audio.id,
      audio.synthPreset,
      nextSec / audio.synthPreset.durationSeconds
    );
  };

  const handleWaveformClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    audioEngine.seek(audio.id, audio.synthPreset, ratio);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col justify-between overflow-hidden rounded-xl border border-border bg-surface p-3"
    >
      {/* Clean Architectural Sound Stage with a real WebGL2 GlassCard Mini Audio Player */}
      <div className="relative isolate overflow-hidden rounded-lg border border-border bg-stage p-2.5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-55"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--rail) 1px, transparent 1px), linear-gradient(to bottom, var(--rail) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        <GlassCard blur={4} className="w-full rounded-lg p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background/70 px-2 py-0.5 text-[11px] font-semibold">
              <AudioLines className="size-3" />
              <span>{t(audio.genre)}</span>
            </span>
            <span className="font-mono text-[11px] font-medium opacity-75 tabular-nums">
              {audio.bpm} BPM · {audio.musicalKey}
            </span>
          </div>

          <div
            role="slider"
            tabIndex={0}
            aria-label={t(audio.title)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress * 100)}
            onClick={handleWaveformClick}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") {
                e.preventDefault();
                audioEngine.seek(
                  audio.id,
                  audio.synthPreset,
                  Math.min(1, progress + 0.08)
                );
              } else if (e.key === "ArrowLeft") {
                e.preventDefault();
                audioEngine.seek(
                  audio.id,
                  audio.synthPreset,
                  Math.max(0, progress - 0.08)
                );
              } else if (e.key === " ") {
                e.preventDefault();
                handleTogglePlay();
              }
            }}
            className="mt-4 flex h-12 w-full cursor-pointer items-end gap-[3px] rounded-md px-0.5 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {audio.waveform.map((baseHeight, idx) => {
              const barRatio = idx / audio.waveform.length;
              const isPlayed = barRatio <= progress;
              const waveBoost = isPlaying
                ? Math.sin(idx * 0.65 + currentTime * 7.5) * (10 + energy * 24)
                : 0;
              const heightPct = Math.min(
                100,
                Math.max(16, baseHeight + waveBoost)
              );

              return (
                <span
                  key={idx}
                  className="h-full flex-1 origin-bottom rounded-xs transition-opacity duration-150 will-change-transform"
                  style={{
                    transform: `scaleY(${(heightPct / 100).toFixed(3)})`,
                    backgroundColor: isPlayed
                      ? audio.synthPreset.accentColor
                      : "currentColor",
                    opacity: isPlayed ? 1 : 0.24,
                  }}
                />
              );
            })}
          </div>

          <div className="mt-2.5 flex items-center justify-between gap-2 text-[11px] opacity-75">
            <span className="inline-flex items-center gap-1 truncate">
              <Volume2 className="size-3 shrink-0" />
              <span className="truncate">{t(audio.title)}</span>
            </span>
            <span className="shrink-0 font-mono tabular-nums">
              {formatSeconds(currentTime)} / {audio.durationFormatted}
            </span>
          </div>

          <div className="mt-2">
            <RangeSlider
              label=""
              size="sm"
              showValue={false}
              color={audio.synthPreset.accentColor}
              min={0}
              max={100}
              step={1}
              value={Math.round(progress * 100)}
              onChange={(val) =>
                audioEngine.seek(audio.id, audio.synthPreset, val / 100)
              }
            />
          </div>

          <div className="mt-3 flex items-center justify-between gap-2">
            <GlassButtonGroup aria-label={t(audio.title)} size="sm">
              <GlassButtonGroupItem
                aria-label="Back 10 seconds"
                onClick={() => handleSkip(-10)}
              >
                <RotateCcw />
              </GlassButtonGroupItem>
              <GlassButtonGroupItem
                aria-label={
                  isPlaying ? dict.portfolio.playing : dict.portfolio.paused
                }
                onClick={handleTogglePlay}
              >
                {isPlaying ? <Pause /> : <Play />}
              </GlassButtonGroupItem>
              <GlassButtonGroupItem
                aria-label="Forward 10 seconds"
                onClick={() => handleSkip(10)}
              >
                <RotateCw />
              </GlassButtonGroupItem>
            </GlassButtonGroup>

            <GlassButton
              size="sm"
              tint={0.25}
              icon={<Info />}
              iconPosition="start"
              onClick={() => onInspect(project)}
            >
              {dict.portfolio.details}
            </GlassButton>
          </div>
        </GlassCard>
      </div>

      <div className="flex flex-1 flex-col justify-between p-3.5 pt-4">
        <div>
          <h3 className="font-[family-name:var(--font-display)] text-lg font-bold leading-snug tracking-tight text-foreground">
            {t(project.title)}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {t(project.summary)}
          </p>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-border pt-3">
          {project.tools.slice(0, 3).map((tool) => (
            <span
              key={tool}
              className="rounded-md border border-border bg-muted px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export function AudioTrackCard({ project, onInspect }: AudioTrackCardProps) {
  if (project.youtube) {
    return <YouTubeProductionCard project={project} onInspect={onInspect} />;
  }
  if (project.audio) {
    return <SynthAudioTrackCard project={project} onInspect={onInspect} />;
  }
  return null;
}
