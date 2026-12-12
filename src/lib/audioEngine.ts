"use client";

import type { SynthTrackPreset } from "@/types/portfolio";

export interface PlaybackSnapshot {
  trackId: string | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  progress: number;
  energy: number;
}

type PlaybackListener = (snapshot: PlaybackSnapshot) => void;

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

/**
 * Real-time Web Audio synthesizer & step sequencer so each Producer portfolio card
 * plays an original, pleasant harmonic composition with seekable progress and
 * live energy telemetry — zero external MP3 dependencies.
 */
class PortfolioAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private freqData: Uint8Array<ArrayBuffer> | null = null;

  private activeTrackId: string | null = null;
  private activePreset: SynthTrackPreset | null = null;
  private isPlaying = false;
  private currentTime = 0;
  private lastTickMs = 0;
  private stepTimer: number | null = null;
  private rafId: number | null = null;
  private stepIndex = 0;

  private listeners = new Set<PlaybackListener>();

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;

      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.32;

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 64;
      this.analyser.smoothingTimeConstant = 0.78;
      this.freqData = new Uint8Array(new ArrayBuffer(this.analyser.frequencyBinCount));

      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    }

    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public subscribe(listener: PlaybackListener): () => void {
    this.listeners.add(listener);
    listener(this.getSnapshot());
    return () => {
      this.listeners.delete(listener);
    };
  }

  public getSnapshot(): PlaybackSnapshot {
    const duration = this.activePreset?.durationSeconds ?? 1;
    let energy = 0;

    if (this.isPlaying && this.analyser && this.freqData) {
      this.analyser.getByteFrequencyData(this.freqData);
      let sum = 0;
      const count = Math.min(18, this.freqData.length);
      for (let i = 0; i < count; i += 1) {
        sum += this.freqData[i] ?? 0;
      }
      energy = count > 0 ? sum / (count * 255) : 0;
    }

    return {
      trackId: this.activeTrackId,
      isPlaying: this.isPlaying,
      currentTime: this.currentTime,
      duration,
      progress: Math.min(1, Math.max(0, this.currentTime / duration)),
      energy,
    };
  }

  private emit(): void {
    const snap = this.getSnapshot();
    this.listeners.forEach((fn) => fn(snap));
  }

  public toggleTrack(trackId: string, preset: SynthTrackPreset): void {
    if (this.activeTrackId === trackId && this.isPlaying) {
      this.pause();
      return;
    }

    if (this.activeTrackId !== trackId) {
      this.stopLoops();
      this.activeTrackId = trackId;
      this.activePreset = preset;
      this.currentTime = 0;
      this.stepIndex = 0;
    }

    this.play();
  }

  public seek(trackId: string, preset: SynthTrackPreset, ratio: number): void {
    const clamped = Math.min(0.995, Math.max(0, ratio));
    if (this.activeTrackId !== trackId) {
      this.stopLoops();
      this.activeTrackId = trackId;
      this.activePreset = preset;
      this.currentTime = clamped * preset.durationSeconds;
      this.stepIndex = Math.floor((this.currentTime * preset.bpm) / 30);
      this.play();
      return;
    }

    this.currentTime = clamped * preset.durationSeconds;
    this.stepIndex = Math.floor((this.currentTime * preset.bpm) / 30);
    this.lastTickMs = performance.now();
    this.emit();
  }

  public pause(): void {
    this.isPlaying = false;
    this.stopLoops();
    this.emit();
  }

  private stopLoops(): void {
    if (this.stepTimer !== null) {
      window.clearInterval(this.stepTimer);
      this.stepTimer = null;
    }
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  private play(): void {
    const ctx = this.ensureContext();
    const preset = this.activePreset;
    if (!ctx || !preset) return;

    this.stopLoops();
    this.isPlaying = true;
    this.lastTickMs = performance.now();

    // Eighth-note step interval in milliseconds
    const stepMs = (60 / preset.bpm / 2) * 1000;
    this.triggerStep(ctx, preset, this.stepIndex);
    this.stepIndex += 1;

    this.stepTimer = window.setInterval(() => {
      if (!this.isPlaying || !this.ctx || !this.activePreset) return;
      this.triggerStep(this.ctx, this.activePreset, this.stepIndex);
      this.stepIndex += 1;
    }, stepMs);

    const tick = (now: number) => {
      if (!this.isPlaying || !this.activePreset) return;
      const dt = (now - this.lastTickMs) / 1000;
      this.lastTickMs = now;
      this.currentTime += dt;

      if (this.currentTime >= this.activePreset.durationSeconds) {
        this.currentTime = 0;
        this.stepIndex = 0;
      }

      this.emit();
      this.rafId = window.requestAnimationFrame(tick);
    };

    this.rafId = window.requestAnimationFrame(tick);
    this.emit();
  }

  private triggerStep(
    ctx: AudioContext,
    preset: SynthTrackPreset,
    step: number
  ): void {
    if (!this.masterGain) return;
    const now = ctx.currentTime;
    const chordIdx = Math.floor(step / 8) % preset.chordProgression.length;
    const chord = preset.chordProgression[chordIdx] ?? [48, 55, 60, 64];
    const stepInBar = step % 8;
    const stepDur = 60 / preset.bpm / 2;

    // 1. Warm chord pad on beat 1 of each bar
    if (stepInBar === 0) {
      chord.forEach((midi, idx) => {
        this.playVoice(
          ctx,
          midiToFreq(midi),
          preset.style === "lofi" ? "triangle" : "sine",
          now,
          stepDur * 7.8,
          preset.style === "electronic" ? 0.065 : 0.085,
          preset.style === "lofi" ? 950 : 1800,
          (idx - 2) * 3.5
        );
      });
    }

    // 2. Style-specific melodic / rhythmic layer
    if (preset.style === "ambient") {
      // Crystalline high arpeggio droplets
      if (stepInBar === 0 || stepInBar === 2 || stepInBar === 5 || stepInBar === 7) {
        const note = chord[(step + 1) % chord.length] ?? 60;
        this.playVoice(
          ctx,
          midiToFreq(note + 12),
          "sine",
          now,
          stepDur * 3.4,
          0.075,
          3600,
          4
        );
      }
      // Deep sub pulse on beat 1 & 5
      if (stepInBar === 0 || stepInBar === 4) {
        const root = chord[0] ?? preset.rootMidi;
        this.playVoice(ctx, midiToFreq(root - 12), "sine", now, stepDur * 3.6, 0.14, 240, 0);
      }
    } else if (preset.style === "electronic") {
      // Plucky arpeggio + sub bass + crisp soft hat
      const arpNote = chord[step % chord.length] ?? 60;
      this.playVoice(
        ctx,
        midiToFreq(arpNote + (stepInBar % 4 === 3 ? 12 : 0)),
        "triangle",
        now,
        stepDur * 0.85,
        0.09,
        2800,
        0
      );

      if (stepInBar % 2 === 0) {
        this.playKick(ctx, now, 0.16);
      }
      if (stepInBar % 2 === 1) {
        this.playHat(ctx, now, 0.032);
      }
    } else {
      // Lo-Fi: gentle electric piano voicings + dusty laid-back groove
      if (stepInBar === 3 || stepInBar === 6) {
        const melodyNote = chord[(stepInBar + 2) % chord.length] ?? 64;
        this.playVoice(
          ctx,
          midiToFreq(melodyNote + 12),
          "triangle",
          now + 0.012,
          stepDur * 2.2,
          0.065,
          1400,
          -5
        );
      }
      if (stepInBar === 0 || stepInBar === 5) {
        this.playKick(ctx, now, 0.12);
      }
      if (stepInBar === 2 || stepInBar === 6) {
        this.playHat(ctx, now + 0.01, 0.022);
      }
    }
  }

  private playVoice(
    ctx: AudioContext,
    freq: number,
    type: OscillatorType,
    startTime: number,
    duration: number,
    peakGain: number,
    cutoffHz: number,
    detuneCents: number
  ): void {
    if (!this.masterGain) return;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    osc.detune.setValueAtTime(detuneCents, startTime);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(cutoffHz, startTime);
    filter.Q.setValueAtTime(1.2, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(peakGain, startTime + Math.min(0.06, duration * 0.2));
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.04);
  }

  private playKick(ctx: AudioContext, startTime: number, level: number): void {
    if (!this.masterGain) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(118, startTime);
    osc.frequency.exponentialRampToValueAtTime(42, startTime + 0.14);

    gain.gain.setValueAtTime(level, startTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.2);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(startTime);
    osc.stop(startTime + 0.22);
  }

  private playHat(ctx: AudioContext, startTime: number, level: number): void {
    if (!this.masterGain) return;
    const bufferSize = Math.floor(ctx.sampleRate * 0.045);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "highpass";
    filter.frequency.setValueAtTime(6800, startTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(level, startTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.045);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start(startTime);
  }
}

export const audioEngine = new PortfolioAudioEngine();
