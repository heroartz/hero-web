"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  AudioLines,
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

export function AudioTrackCard({ project, onInspect }: AudioTrackCardProps) {
  const { dict, t } = useLanguage();
  const [snap, setSnap] = useState<PlaybackSnapshot>(() =>
    audioEngine.getSnapshot()
  );

  useEffect(() => {
    return audioEngine.subscribe(setSnap);
  }, []);

  const { audio } = project;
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
      className="flex flex-col justify-between overflow-hidden rounded-[28px] border border-border bg-surface p-3"
    >
      {/* Colorful DOM Sound Stage with a real WebGL2 GlassCard Mini Audio Player floating over it */}
      <div
        className="relative isolate overflow-hidden rounded-[22px] p-3.5"
        style={{
          background: `linear-gradient(135deg, ${audio.synthPreset.accentColor} 0%, ${audio.synthPreset.secondaryColor} 100%)`,
        }}
      >
        {/* High-contrast DOM shapes behind the WebGL2 GlassCard so its rim visibly bends them */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 -right-8 size-36 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0) 70%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 -left-8 size-40 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 72%)",
          }}
        />

        {/* Real WebGL2 Frosted GlassCard holding the mini player */}
        <GlassCard
          blur={4}
          live={isPlaying}
          className="w-full p-4"
        >
          {/* Top track metadata */}
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-black/8 px-2.5 py-0.5 text-[11px] font-semibold dark:bg-white/12">
              <AudioLines className="size-3" />
              <span>{t(audio.genre)}</span>
            </span>
            <span className="font-mono text-[11px] font-medium opacity-75 tabular-nums">
              {audio.bpm} BPM · {audio.musicalKey}
            </span>
          </div>

          {/* Interactive Click-to-Seek Waveform Visualization */}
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
            className="mt-4 flex h-12 w-full cursor-pointer items-end gap-[3px] rounded-xl px-0.5 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
                  className="flex-1 rounded-full transition-[height,opacity] duration-150"
                  style={{
                    height: `${heightPct}%`,
                    background: isPlayed
                      ? `linear-gradient(180deg, ${audio.synthPreset.secondaryColor}, ${audio.synthPreset.accentColor})`
                      : "currentColor",
                    opacity: isPlayed ? 1 : 0.24,
                  }}
                />
              );
            })}
          </div>

          {/* Time & Live WebGL2 RangeSlider scrubber */}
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

          {/* Transport Bar: Real WebGL2 GlassButtonGroup (single shared glass body, 32px row) */}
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

      {/* Plain Content Below the Glass Stage (per Building a Screen guidelines) */}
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
              className="rounded-full border border-border bg-muted px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
