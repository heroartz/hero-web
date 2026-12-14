import { initReveals, observeReveals } from './scroll-reveal'

export type GlassMaterial = 'clear' | 'tinted'

export type LayerMountOptions = {
  material?: GlassMaterial
  tint?: number
  blur?: number
  swell?: boolean
  pull?: boolean
  live?: boolean
}

const TEMPO_CSS = `[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`

const GLASS_CSS = `
${TEMPO_CSS}
@layer components{:where([data-glass-host]){position:relative;isolation:isolate}}
[data-glass-host],[data-glass-anchor]{-webkit-tap-highlight-color:transparent}
[data-glass-host][data-glass-ready]{background:transparent!important;border-color:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
@keyframes glass-marquee{to{transform:translateX(-50%)}}
[data-glass-marquee]{animation:glass-marquee var(--glass-marquee-duration,5s) linear infinite}
@keyframes glass-in{from{opacity:0;filter:blur(3px);transform:translateY(4px)}}
[data-glass-in]{animation:glass-in var(--glass-swap-time,.38s) var(--glass-swap-ease,cubic-bezier(.2,.8,.2,1)) both}
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-draw{from{stroke-dashoffset:25}}
[data-glass-draw]{stroke-dasharray:25;animation:glass-draw .42s cubic-bezier(.65,0,.35,1) .12s both}
@keyframes glass-spin{to{transform:rotate(1turn)}}
[data-glass-spin]{animation:glass-spin .8s linear infinite}
[data-glass-ready] [data-glass-fallback]{visibility:hidden}
[data-glass-ready] [data-glass-fallback] [data-glass-marquee]{animation:none}
@keyframes glass-fade{from{opacity:0}}
@media (prefers-reduced-motion:reduce){[data-glass-marquee],[data-glass-draw]{animation:none}[data-glass-in],[data-glass-letter]{animation:glass-fade .15s ease-out both}}
`

function ensureGlassStyles() {
  if (typeof document === 'undefined') return
  if (document.getElementById('liquid-glass-runtime-css')) return
  const style = document.createElement('style')
  style.id = 'liquid-glass-runtime-css'
  style.textContent = GLASS_CSS
  document.head.appendChild(style)
}

// --- Interaction-hydrated WebGL2 Liquid Glass core (zero initial TBT / 0 KB until first user interaction) ---
type GlassCore = typeof import('./glass-core')
type PendingMount = {
  mount: (core: GlassCore) => () => void
  cleanup: (() => void) | null
  cancelled: boolean
}

let coreMod: GlassCore | null = null
let corePromise: Promise<GlassCore> | null = null
const pending = new Set<PendingMount>()
let armed = false

function flushPending(core: GlassCore) {
  for (const item of pending) {
    pending.delete(item)
    if (item.cancelled) continue
    item.cleanup = item.mount(core)
  }
}

function loadCore(): Promise<GlassCore> {
  if (coreMod) return Promise.resolve(coreMod)
  if (!corePromise) {
    corePromise = import('./glass-core').then((mod) => {
      coreMod = mod
      flushPending(mod)
      return mod
    })
  }
  return corePromise
}

function armHydration() {
  if (armed || coreMod || typeof window === 'undefined') return
  armed = true
  const events = ['pointermove', 'pointerdown', 'touchstart', 'keydown', 'scroll'] as const
  const onFirstInput = () => {
    for (const ev of events) window.removeEventListener(ev, onFirstInput, true)
    loadCore().catch(() => {})
  }
  for (const ev of events) {
    window.addEventListener(ev, onFirstInput, { passive: true, capture: true })
  }
}

function queueOrMount(mount: (core: GlassCore) => () => void): () => void {
  ensureGlassStyles()
  if (coreMod) return mount(coreMod)
  const entry: PendingMount = { mount, cleanup: null, cancelled: false }
  pending.add(entry)
  armHydration()
  return () => {
    entry.cancelled = true
    pending.delete(entry)
    entry.cleanup?.()
    entry.cleanup = null
  }
}

function mountLayer(canvas: HTMLCanvasElement, opts: LayerMountOptions = {}): () => void {
  return queueOrMount((core) => core.mountLayer(canvas, opts))
}

function mountLens(canvas: HTMLCanvasElement): () => void {
  return queueOrMount((core) => core.mountLens(canvas))
}

// --- Lazy-loaded WebGL2 Sweep / Distortion Wave chunk (loaded only on hover/focus intent or click) ---
type SweepRuntime = typeof import('./sweep-runtime')
let sweepMod: SweepRuntime | null = null
let sweepPromise: Promise<SweepRuntime> | null = null

function loadSweep(): Promise<SweepRuntime> {
  if (sweepMod) return Promise.resolve(sweepMod)
  if (!sweepPromise) {
    sweepPromise = import('./sweep-runtime').then((m) => {
      sweepMod = m
      return m
    })
  }
  return sweepPromise
}

function sweepTheme(control: HTMLElement | null, nextTheme: 'dark' | 'light', onApply: () => void): boolean {
  if (!control) return false
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  if (sweepMod) {
    return sweepMod.sweepTheme(control, nextTheme, onApply)
  }
  loadSweep()
    .then((mod) => {
      if (!mod.sweepTheme(control, nextTheme, onApply)) onApply()
    })
    .catch(() => onApply())
  return true
}

function sweepAction(control: HTMLElement | null, delayMs: number, onChange: () => void): boolean {
  if (sweepMod) {
    return sweepMod.sweepAction(control, delayMs, onChange)
  }
  const started = performance.now()
  loadSweep()
    .then((mod) => {
      const remaining = Math.max(0, delayMs - (performance.now() - started))
      mod.sweepAction(control, remaining, onChange)
    })
    .catch(() => window.setTimeout(onChange, delayMs))
  return true
}

let warmed = false
function warmSweep() {
  if (warmed) return
  warmed = true
  loadSweep()
    .then((mod) => mod.warmBand())
    .catch(() => {})
}

ensureGlassStyles()
initReveals()

;(window as unknown as Record<string, unknown>).__liquidGlass = {
  mountLayer,
  mountLens,
  sweepTheme,
  sweepAction,
  warmSweep,
  observeReveals,
}
