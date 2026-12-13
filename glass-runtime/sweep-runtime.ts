import { sweepFrom, sweepPage, warmBand, type SweepLook } from './glass-sweep'

// --- Exact Theme Sweep Band from ThemeContext.tsx ---
const THEME_SWEEP_TURN = {
  look: 'band' as SweepLook,
  gather: 560,
  hold: 1,
  strike: 1,
  snap: 400,
  release: 240,
  run: 3000,
  ramp: 140,
  rippleRun: 900,
  tight: 28,
  curve: 0.12,
  alpha: 1.1,
  brightness: 1.15,
  dim: 1.15,
  swell: 0.15,
  tones: 0,
  soft: 1.2,
  dusk: 0.09,
}

const THEME_PALETTES = {
  dark: {
    a: [0.6845, 0.4668, 0.5485] as [number, number, number],
    b: [0.3523, 0.3275, 0.4449] as [number, number, number],
    c: [0.5, 0.5, 0.5] as [number, number, number],
    d: [0.8777, 0.2144, 0.525] as [number, number, number],
  },
  light: {
    a: [0.2145, 0.5587, 0.8347] as [number, number, number],
    b: [0.258, 0.2285, 0.173] as [number, number, number],
    c: [0.5, 0.5, 0.5] as [number, number, number],
    d: [0.3511, 0.9302, 0.6401] as [number, number, number],
  },
}

export function sweepTheme(control: HTMLElement | null, nextTheme: 'dark' | 'light', onApply: () => void): boolean {
  if (!control) return false
  const { at, keep, above } = sweepFrom(control, 'center')
  return sweepPage({
    at,
    keep,
    above,
    from: 'top',
    colors: null,
    tune: {
      ...THEME_SWEEP_TURN,
      palette: THEME_PALETTES[nextTheme],
    },
    work: Promise.resolve(),
    change: onApply,
  })
}

const SEND_SWEEP_BLUE = ['#0b3fb8', '#0a6cff', '#5aa9ff', '#d6e9ff']

export function sweepAction(control: HTMLElement | null, delayMs: number, onChange: () => void): boolean {
  const work = new Promise<void>((resolve) => window.setTimeout(resolve, delayMs))
  if (!control) {
    work.then(onChange)
    return false
  }
  const from = sweepFrom(control, 'center')
  const played = sweepPage({
    ...from,
    colors: SEND_SWEEP_BLUE,
    work,
    change: onChange,
  })
  if (!played) {
    work.then(onChange)
  }
  return played
}

export { warmBand }
