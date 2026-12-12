"use client";

import React, { useEffect, useRef, useState } from "react";
import { THEME_PALETTES, THEME_SWEEP_TURN } from "@/context/ThemeContext";
import type { ThemeMode } from "@/types/portfolio";

const VERTEX_SHADER = `
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`;

/**
 * Exact cosine-palette parabolic light band shader matching `glass-sweep.ts`
 * (the same shader used by the light/dark theme transition in ThemeContext).
 */
const FRAGMENT_SHADER = `
precision mediump float;
uniform vec2  uRes;
uniform float uTime;
uniform float uProgress;
uniform float uAlpha;
uniform float uTight;
uniform vec2  uTravel;
uniform vec2  uOrigin;
uniform float uDusk;
uniform float uHue;
uniform float uBrightness;
uniform float uSwell;
uniform float uCurve;
uniform float uCenter;
uniform vec3  uPalA;
uniform vec3  uPalB;
uniform vec3  uPalC;
uniform vec3  uPalD;

#define PI 3.14159265359

vec3 pal(float t) {
  return uPalA + uPalB * cos(2.0 * PI * (uPalC * t + uPalD));
}

vec4 dusked(vec4 c) {
  if (uDusk <= 0.0) return c;
  vec2 at = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float near = exp(-distance(at, uOrigin) / (0.45 * min(uRes.x, uRes.y)));
  return vec4(c.rgb, c.a + (1.0 - c.a) * uDusk * (1.0 - near));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 s = vec2(uv.x, 1.0 - uv.y);

  float pos = uTravel.x + uProgress * (uTravel.y - uTravel.x);
  float cross = s.x;
  float axis = s.y;
  float shape = uRes.y / max(uRes.x, 1.0);

  // Parabolic crest whose ends trail the middle
  float c = (cross - uCenter) / 0.5;
  float cc = clamp(c, -1.0, 1.0);
  float d = axis - pos + uCurve * cc * cc;
  float bend = 2.0 * uCurve * cc / 0.5 * (1.0 - smoothstep(1.0, 1.5, abs(c))) * shape;
  d /= sqrt(1.0 + bend * bend);

  float band = exp(-d * d * uTight);

  // 3D crest slope for Fresnel & specular highlight
  float slope = -2.0 * d * uTight * band;
  vec3 N = normalize(vec3(0.0, -slope * 0.18, 1.0));

  // Short wake behind the crest + mid-screen atmospheric halo
  float behind = max(-d, 0.0);
  float trail = smoothstep(0.0, 0.08, behind) * (1.0 - smoothstep(0.12, 0.65, behind)) * 0.10;
  float halo = exp(-d * d * 2.5) * 0.05 * 4.0 * uProgress * (1.0 - uProgress);
  float intensity = clamp(max(band, trail) + halo * (1.0 - band), 0.0, 1.0);

  // Skip expensive cosine palette & specular math on transparent pixels (~75% of screen)
  if (intensity < 0.0005) {
    gl_FragColor = dusked(vec4(0.0));
    return;
  }

  float ripple = sin(cross * 12.0 + uv.y * 3.0 + uTime * 0.40) * 0.015;
  float t = N.y * 0.08 + uv.y * 0.90 + cross * 0.16 + ripple + uHue + uTime * 0.04;
  float near = 0.18;
  vec3 col = (pal(t) * 0.50 + pal(t - near) * 0.25 + pal(t + near) * 0.25) * uBrightness;

  const vec3 H = vec3(0.1655378, 0.2601309, 0.9512776);
  float fresnel = pow(1.0 - clamp(N.z, 0.0, 1.0), 3.0);
  float spec = pow(clamp(dot(N, H), 0.0, 1.0), 80.0);

  float entry = mix(0.2, 1.0, 4.0 * uProgress * (1.0 - uProgress));
  float bodyA = intensity * uAlpha * entry;
  float high = band * uAlpha * entry * uSwell;
  vec3 emit = (col * fresnel * 0.55 + vec3(spec) * 1.1) * high;

  gl_FragColor = dusked(vec4(col * bodyA + emit, min(bodyA + (fresnel * 0.4 + spec * 0.9) * high, 1.0)));
}
`;

const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const ease = (t: number) => t * t * (3 - 2 * t);

/**
 * Generates the exact parabolic soft-dissolve alpha veil from `glass-sweep.ts`
 * so the loading curtain melts away in pixel-exact lockstep behind the WebGL light band.
 */
function createParabolicVeil({
  zone,
  height,
  lag,
  center,
}: {
  zone: number;
  height: number;
  lag: number;
  center: number;
}): { url: string; length: number; crest: number; preload: HTMLImageElement } | null {
  const coarse = 4;
  const across = 96;
  const crest = lag + zone;
  const rows = Math.ceil((crest + zone + 1.5 * height) / coarse);
  const length = rows * coarse;
  const canvas = document.createElement("canvas");
  canvas.width = across;
  canvas.height = rows;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const img = ctx.createImageData(across, rows);
  for (let i = 0; i < across; i++) {
    const cc = clamp(((i + 0.5) / across - center) / 0.5, -1, 1);
    const front = crest - lag * cc * cc;
    for (let j = 0; j < rows; j++) {
      const t = clamp(((j + 0.5) * coarse - front + zone) / (2 * zone));
      const a = Math.round(255 * t * t * (3 - 2 * t));
      img.data[(j * across + i) * 4 + 3] = a;
    }
  }
  ctx.putImageData(img, 0, 0);
  const url = canvas.toDataURL("image/png");
  // Pre-decode so applying mask-image on the first sweep frame never flickers
  const preload = new Image();
  preload.src = url;
  preload.decode?.().catch(() => {});
  return { url, length, crest, preload };
}

interface BandGl {
  gl: WebGLRenderingContext;
  uniforms: Record<string, WebGLUniformLocation | null>;
  program: WebGLProgram;
  buffer: WebGLBuffer | null;
}

function initBandWebGL(canvas: HTMLCanvasElement): BandGl | null {
  const gl = canvas.getContext("webgl", {
    alpha: true,
    antialias: false,
    premultipliedAlpha: true,
    depth: false,
    stencil: false,
    powerPreference: "high-performance",
  });
  if (!gl || gl.isContextLost()) return null;

  const compile = (type: number, src: string) => {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  };

  const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
  const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
  const program = gl.createProgram();
  if (!vs || !fs || !program) return null;

  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }

  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
    gl.STATIC_DRAW
  );

  const attr = gl.getAttribLocation(program, "a");
  gl.enableVertexAttribArray(attr);
  gl.vertexAttribPointer(attr, 2, gl.FLOAT, false, 0, 0);

  const names = [
    "uRes",
    "uTime",
    "uProgress",
    "uAlpha",
    "uTight",
    "uTravel",
    "uOrigin",
    "uDusk",
    "uHue",
    "uBrightness",
    "uSwell",
    "uCurve",
    "uCenter",
    "uPalA",
    "uPalB",
    "uPalC",
    "uPalD",
  ];
  const uniforms: Record<string, WebGLUniformLocation | null> = {};
  for (const name of names) {
    uniforms[name] = gl.getUniformLocation(program, name);
  }

  return { gl, uniforms, program, buffer };
}

function waitForPageReady(maxWaitMs: number): Promise<void> {
  const readyTasks: Promise<unknown>[] = [];

  if (document.readyState !== "complete") {
    readyTasks.push(
      new Promise<void>((resolve) => {
        const onLoad = () => {
          window.removeEventListener("load", onLoad);
          resolve();
        };
        window.addEventListener("load", onLoad, { once: true });
      })
    );
  }

  if (document.fonts && document.fonts.ready) {
    readyTasks.push(document.fonts.ready.catch(() => {}));
  }

  if (readyTasks.length === 0) return Promise.resolve();

  return Promise.race([
    Promise.all(readyTasks).then(() => {}),
    new Promise<void>((resolve) => window.setTimeout(resolve, maxWaitMs)),
  ]);
}

const LOADER_GATHER_MS = THEME_SWEEP_TURN.gather; // 620ms — matches theme switch anticipation
const LOADER_RUN_MS = 2150; // Crisp initial-load sweep using the same (1 - (1 - k)^2.4) travel curve
const LOADER_PEEK = 0.045; // Band glows softly along top edge while curtain stays 100% opaque
const MAX_READY_WAIT_MS = 1400; // Never stall on slow third-party resources

export function SiteLoader() {
  const [done, setDone] = useState(false);
  const [curtainGone, setCurtainGone] = useState(false);

  const curtainRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    const clearLoadingFlag = () => {
      root.removeAttribute("data-site-loading");
    };

    // Respect reduced motion immediately
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      clearLoadingFlag();
      setDone(true);
      return;
    }

    const curtain = curtainRef.current;
    const canvas = canvasRef.current;
    if (!curtain || !canvas) {
      clearLoadingFlag();
      setDone(true);
      return;
    }

    // Re-assert loading flag so React StrictMode double-mount keeps hero .enter paused until sweep
    root.setAttribute("data-site-loading", "true");

    // Resolve active theme synchronously set by THEME_INIT_SCRIPT in <head>
    const activeTheme: ThemeMode =
      root.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const palette = THEME_PALETTES[activeTheme];
    const tight = THEME_SWEEP_TURN.tight;
    const curve = THEME_SWEEP_TURN.curve;
    const soft = THEME_SWEEP_TURN.soft;
    const alphaMax = THEME_SWEEP_TURN.alpha;
    const brightness =
      activeTheme === "dark"
        ? THEME_SWEEP_TURN.dim
        : THEME_SWEEP_TURN.brightness;
    const swell = THEME_SWEEP_TURN.swell;
    const dusk = THEME_SWEEP_TURN.dusk;
    const center = 0.5;

    const tail = Math.max(0.2, Math.sqrt(4.6 / tight));
    const travel = { start: -0.2, end: 1 + tail + curve };

    const bandGl = initBandWebGL(canvas);

    // Graceful CSS fallback when WebGL is unavailable
    if (!bandGl) {
      let fallbackTimer: number | null = null;
      let finishTimer: number | null = null;
      let cancelled = false;

      Promise.all([
        waitForPageReady(MAX_READY_WAIT_MS),
        new Promise<void>((r) => {
          fallbackTimer = window.setTimeout(r, 420);
        }),
      ]).then(() => {
        if (cancelled) return;
        clearLoadingFlag();
        if (curtainRef.current) {
          curtainRef.current.style.transition =
            "opacity 560ms cubic-bezier(0.22, 1, 0.36, 1)";
          curtainRef.current.style.opacity = "0";
          curtainRef.current.style.pointerEvents = "none";
        }
        finishTimer = window.setTimeout(() => {
          if (!cancelled) setDone(true);
        }, 600);
      });

      return () => {
        cancelled = true;
        if (fallbackTimer !== null) window.clearTimeout(fallbackTimer);
        if (finishTimer !== null) window.clearTimeout(finishTimer);
        clearLoadingFlag();
      };
    }

    const { gl, uniforms, program, buffer } = bandGl;
    const hue = Math.random() * 0.4;
    const born = performance.now();
    const supportsStdMask =
      typeof CSS !== "undefined" && CSS.supports("mask-image", "none");

    let W = window.innerWidth;
    let H = window.innerHeight;
    // Soft Gaussian aurora renders identically at <=1.5x while cutting fragment shading up to 44%
    let dpr = Math.min(1.5, window.devicePixelRatio || 1);
    let zone = (soft * 0.5 * H) / Math.sqrt(tight);
    let gone = (1 + curve + zone / H - travel.start) / (travel.end - travel.start);
    let veil = createParabolicVeil({ zone, height: H, lag: curve * H, center });

    const syncSize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      dpr = Math.min(1.5, window.devicePixelRatio || 1);
      zone = (soft * 0.5 * H) / Math.sqrt(tight);
      gone =
        (1 + curve + zone / Math.max(H, 1) - travel.start) /
        (travel.end - travel.start);

      canvas.width = Math.max(1, Math.round(W * dpr));
      canvas.height = Math.max(1, Math.round(H * dpr));
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      gl.viewport(0, 0, canvas.width, canvas.height);

      gl.uniform2f(uniforms.uRes, canvas.width, canvas.height);
      gl.uniform2f(uniforms.uOrigin, W * center * dpr, 0);

      veil = createParabolicVeil({ zone, height: H, lag: curve * H, center });
      if (veil && curtainRef.current && veilApplied) {
        const sizeStr = `${W}px ${veil.length}px`;
        const imgStr = `url("${veil.url}")`;
        if (supportsStdMask) {
          curtainRef.current.style.maskImage = imgStr;
          curtainRef.current.style.maskSize = sizeStr;
        } else {
          curtainRef.current.style.setProperty("-webkit-mask-image", imgStr);
          curtainRef.current.style.setProperty("-webkit-mask-size", sizeStr);
        }
      }
    };

    // Upload static shader uniforms matching ThemeContext
    gl.uniform1f(uniforms.uTight, tight);
    gl.uniform2f(uniforms.uTravel, travel.start, travel.end);
    gl.uniform1f(uniforms.uHue, hue);
    gl.uniform1f(uniforms.uBrightness, brightness);
    gl.uniform1f(uniforms.uSwell, swell);
    gl.uniform1f(uniforms.uCurve, curve);
    gl.uniform1f(uniforms.uCenter, center);
    gl.uniform3f(uniforms.uPalA, palette.a[0], palette.a[1], palette.a[2]);
    gl.uniform3f(uniforms.uPalB, palette.b[0], palette.b[1], palette.b[2]);
    gl.uniform3f(uniforms.uPalC, palette.c[0], palette.c[1], palette.c[2]);
    gl.uniform3f(uniforms.uPalD, palette.d[0], palette.d[1], palette.d[2]);
    gl.clearColor(0, 0, 0, 0);

    syncSize();
    window.addEventListener("resize", syncSize, { passive: true });

    let phase: "gather" | "run" = "gather";
    let runAt = 0;
    let rampFrom = 1;
    let gatherPeak = 1;
    let curStrength = 0;
    let curGather = 0;
    let veilApplied = false;
    let flagCleared = false;
    let curtainCleared = false;
    let cancelled = false;
    let rafId = 0;

    const applyVeilToCurtain = () => {
      if (veilApplied || !veil || !curtainRef.current) return;
      veilApplied = true;
      const el = curtainRef.current;
      const imgStr = `url("${veil.url}")`;
      const sizeStr = `${W}px ${veil.length}px`;
      if (supportsStdMask) {
        el.style.maskImage = imgStr;
        el.style.maskRepeat = "no-repeat";
        el.style.maskSize = sizeStr;
      } else {
        el.style.setProperty("-webkit-mask-image", imgStr);
        el.style.setProperty("-webkit-mask-repeat", "no-repeat");
        el.style.setProperty("-webkit-mask-size", sizeStr);
      }
    };

    const updateVeilPosition = (progress: number) => {
      if (!veil || !curtainRef.current) return;
      const a0 =
        (travel.start + (travel.end - travel.start) * progress) * H - veil.crest;
      const posStr = `0px ${a0.toFixed(1)}px`;
      if (supportsStdMask) {
        curtainRef.current.style.maskPosition = posStr;
      } else {
        curtainRef.current.style.setProperty("-webkit-mask-position", posStr);
      }
    };

    const finishEarly = () => {
      if (curtainCleared) return;
      curtainCleared = true;
      if (!flagCleared) {
        flagCleared = true;
        clearLoadingFlag();
      }
      setCurtainGone(true);
    };

    // Let user skip/interact immediately once the wave has started sweeping
    const onUserInput = () => {
      if (phase === "run") {
        finishEarly();
      }
    };
    window.addEventListener("pointerdown", onUserInput, { passive: true });
    window.addEventListener("wheel", onUserInput, { passive: true });
    window.addEventListener("keydown", onUserInput, { passive: true });

    // Start the sweep once both the minimum gather beat and fonts/document are ready
    Promise.all([
      waitForPageReady(MAX_READY_WAIT_MS),
      new Promise<void>((resolve) =>
        window.setTimeout(resolve, LOADER_GATHER_MS)
      ),
    ]).then(() => {
      if (cancelled) return;
      applyVeilToCurtain();
      updateVeilPosition(LOADER_PEEK);
      runAt = performance.now();
      rampFrom = Math.max(curStrength, 0.85);
      gatherPeak = Math.max(curGather, 1);
      phase = "run";
    });

    const tick = () => {
      if (cancelled) return;
      const now = performance.now();
      let progress = 0;
      let strength = 0;
      let gather = 0;

      if (phase === "gather") {
        const pull = clamp((now - born) / LOADER_GATHER_MS);
        const easedPull = ease(pull);
        gather = easedPull * pull;
        strength = easedPull;
        progress = LOADER_PEEK * easedPull;
        curStrength = strength;
        curGather = gather;

        // Subtle anticipation pull on the center monogram toward the gathering top band
        if (contentRef.current) {
          const lift = -6 * gather;
          const scale = 1 - 0.018 * gather;
          contentRef.current.style.transform = `translate3d(0, ${lift.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
        }
        if (progressBarRef.current) {
          const pct = Math.min(1, 0.14 + 0.86 * easedPull);
          progressBarRef.current.style.transform = `scaleX(${pct.toFixed(4)})`;
        }
      } else {
        const since = now - runAt;
        const k = clamp(since / LOADER_RUN_MS);

        // Exact glass-sweep.ts travel & fade curves
        progress = LOADER_PEEK + (1 - LOADER_PEEK) * (1 - (1 - k) ** 2.4);
        const ramp = rampFrom + (1 - rampFrom) * ease(clamp(since / 140));
        strength = (1 - k) ** 1.2 * ramp;
        gather =
          gatherPeak *
          Math.max(0, 1 - since / THEME_SWEEP_TURN.release) ** 2;

        // Release Hero .enter animations right as the wave sweeps into the viewport
        if (!flagCleared && since >= 90) {
          flagCleared = true;
          clearLoadingFlag();
        }

        if (!curtainCleared) {
          updateVeilPosition(progress);
          if (contentRef.current) {
            const drift = 12 * ease(clamp(since / 420));
            const fade = 1 - ease(clamp(since / 380));
            contentRef.current.style.transform = `translate3d(0, ${(-6 + drift).toFixed(2)}px, 0) scale(${(0.982 + 0.018 * ease(clamp(since / 260))).toFixed(4)})`;
            contentRef.current.style.opacity = fade.toFixed(3);
          }
          if (progress >= gone) {
            curtainCleared = true;
            setCurtainGone(true);
          }
        }

        if (k >= 1) {
          if (!flagCleared) {
            flagCleared = true;
            clearLoadingFlag();
          }
          setCurtainGone(true);
          setDone(true);
          return;
        }
      }

      gl.uniform1f(uniforms.uTime, (now - born) / 1000);
      gl.uniform1f(uniforms.uProgress, progress);
      gl.uniform1f(uniforms.uAlpha, clamp(strength * alphaMax, 0, 1.5));
      gl.uniform1f(uniforms.uDusk, clamp(dusk) * clamp(gather));
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", syncSize);
      window.removeEventListener("pointerdown", onUserInput);
      window.removeEventListener("wheel", onUserInput);
      window.removeEventListener("keydown", onUserInput);
      clearLoadingFlag();
      if (curtain) {
        curtain.style.maskImage = "";
        curtain.style.removeProperty("-webkit-mask-image");
        curtain.style.maskPosition = "";
        curtain.style.removeProperty("-webkit-mask-position");
        curtain.style.maskSize = "";
        curtain.style.removeProperty("-webkit-mask-size");
        curtain.style.maskRepeat = "";
        curtain.style.removeProperty("-webkit-mask-repeat");
      }
      if (contentRef.current) {
        contentRef.current.style.transform = "";
        contentRef.current.style.opacity = "";
      }
      try {
        if (buffer) gl.deleteBuffer(buffer);
        gl.deleteProgram(program);
      } catch {
        // ignore WebGL cleanup errors on unmount
      }
    };
  }, []);

  if (done) return null;

  return (
    <div
      data-site-loader=""
      data-glass-skip=""
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9990]"
    >
      {/* Opaque architectural curtain dissolved behind the parabolic light band */}
      {!curtainGone && (
        <div
          ref={curtainRef}
          data-glass-skip=""
          className="pointer-events-auto fixed inset-0 z-[9991] overflow-hidden bg-background"
          style={{ contain: "strict", willChange: "mask-position" }}
        >
          {/* Subtle architectural blueprint rails echoing HeroSection */}
          <div className="relative mx-auto flex h-full w-[calc(100%-1.5rem)] max-w-[1320px] items-center justify-center border-x border-rail sm:w-[calc(100%-3rem)]">
            {/* Center Brand Medallion */}
            <div
              ref={contentRef}
              className="relative flex flex-col items-center gap-5 will-change-transform"
            >
              <div className="relative flex size-16 items-center justify-center rounded-xl border border-border-strong bg-surface/90 shadow-[0_14px_38px_-14px_rgba(0,0,0,0.16)] dark:shadow-[0_18px_46px_-14px_rgba(0,0,0,0.7)]">
                {/* Architectural corner rivets */}
                <i
                  className="rivet"
                  style={{ top: "-3.5px", left: "-3.5px" }}
                />
                <i
                  className="rivet"
                  style={{ bottom: "-3.5px", right: "-3.5px" }}
                />
                <span className="font-[family-name:var(--font-display)] text-xl font-extrabold tracking-tight text-foreground">
                  CK
                </span>
              </div>

              <div className="flex flex-col items-center gap-2.5">
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-muted-foreground">
                  Caner Kaya
                </span>

                {/* Hairline loading rail */}
                <div className="h-[2px] w-28 overflow-hidden rounded-xs bg-border">
                  <div
                    ref={progressBarRef}
                    className="h-full w-full origin-left bg-foreground"
                    style={{ transform: "scaleX(0.14)" }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Glowing cosine-palette WebGL parabolic light band over the dissolve */}
      <canvas
        ref={canvasRef}
        data-glass-skip=""
        className="pointer-events-none fixed top-0 left-0 z-[9995] m-0 will-change-transform"
      />
    </div>
  );
}
