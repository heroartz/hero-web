import { drawAround, drawDom } from './dom-snapshot'
import {
  DESIGN_HEIGHT,
  PULL,
  SPRINGS,
  TEMPO_CSS,
  clamp,
  cohesionSoftness,
  getGlassEngine,
  lerp,
  mixRgb,
  rgbCss,
  smooth,
  stepSpring,
  surfaceColorOf,
  type GlassView,
  type Rgb,
  type Spring,
} from './engine'
import { sweepFrom, sweepPage, warmBand, type SweepLook } from './glass-sweep'

export type GlassMaterial = 'clear' | 'tinted'

export type GlassOptics = {
  tintColor?: string
  borderColor?: string
  borderAlpha?: number
  borderWidth?: number
  outlineColor?: string
  outlineAlpha?: number
  outlineWidth?: number
  frostMix?: number
  frostEdge?: number
  saturation?: number
  clearBlur?: number
  clearBlurEdge?: number
  refraction?: number
  bendMode?: 'edge' | 'radial' | 'bezel'
  bendDepth?: number
  bendCurve?: number
  dispersion?: number
  magnify?: number
  zoom?: number
  rimShine?: number
  light?: number
  rim?: number
  rimWidth?: number
  bevel?: number
  fresnel?: number
  inner?: number
  reflection?: number
  caustic?: number
  mirror?: number
  cursorLight?: boolean
  shadow?: number
  shadowSoftness?: number
  shadowOffset?: number
  shadowFlush?: boolean
  dark?: {
    tint?: number
    tintColor?: string
    borderColor?: string
    borderAlpha?: number
    outlineColor?: string
    outlineAlpha?: number
  }
}

export type LayerMountOptions = {
  material?: GlassMaterial
  preset?: 'button' | 'card'
  tint?: number
  blur?: number
  swell?: boolean
  pull?: boolean
  live?: boolean
}

export type BadgeMountOptions = {
  text: string
  dotColor?: string
  speed?: number
  tint?: number
}

const PRESS_SCALE = 1.08
const HOVER_SCALE = 1.04
const HOVER_GROW = 0.08
const MAX_GROW_PX = 6
const DROPLET_GAP = 0.25
const PULSE = 0.16
const NOD_AT = 0.15
const PULSE_KICK = { x: 24, y: 20 }
const PULSE_BEND = { amount: 0.5, in: 30, out: 5, even: 4, back: 12 }

const CARD_OPTICS: GlassOptics = {
  bendMode: 'radial',
  borderColor: '#000000',
  borderAlpha: 0,
  borderWidth: 0.95,
  outlineColor: '#000000',
  outlineAlpha: 0,
  outlineWidth: 0.1,
  frostMix: 1,
  frostEdge: 1,
  saturation: 1.5,
  refraction: 1,
  bendDepth: 0.7,
  bendCurve: 12,
  dispersion: 0,
  magnify: 0,
  light: 0,
  cursorLight: false,
  shadow: 0,
  dark: {
    tintColor: '#282828',
    tint: 0.62,
    borderColor: '#ffffff',
    borderAlpha: 0.45,
    outlineColor: '#000000',
    outlineAlpha: 0.17,
  },
}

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

function mountLayer(canvas: HTMLCanvasElement, opts: LayerMountOptions = {}): () => void {
  ensureGlassStyles()
  const host = canvas.parentElement
  const ctx = canvas.getContext('2d')
  const engine = getGlassEngine()
  if (!host || !ctx || !engine) return () => {}

  const isCard = opts.preset === 'card'
  const material: GlassMaterial = opts.material ?? 'clear'
  const clear = material === 'clear'
  const swell = opts.swell ?? !isCard
  const pull = opts.pull ?? !isCard
  const live = opts.live ?? false
  const tint = opts.tint ?? (isCard ? 0.85 : 0.4)
  const blur = opts.blur ?? (isCard ? 3 : 0)
  const optics: GlassOptics | undefined = isCard
    ? {
        ...CARD_OPTICS,
        dark: {
          ...CARD_OPTICS.dark,
          tint: opts.tint ?? CARD_OPTICS.dark!.tint,
        },
      }
    : undefined

  let w = 0
  let h = 0
  let corner: number | null = null
  let corners: [number, number, number, number] | null = null
  let color: [Rgb, Rgb] = [[0, 0, 0], [0, 0, 0]]
  let border: [Rgb, Rgb] | null = null
  let borderAlpha = 1
  let outline: { color: Rgb; alpha: number } | null = null
  let darkGlass = false
  let colorT = 1
  let sampled = false
  let surface: Rgb = [1, 1, 1]
  let pressed = false
  let hovered = false
  let ready = false
  let unpaintable = false

  const page = {
    canvas: document.createElement('canvas'),
    ctx: null as CanvasRenderingContext2D | null,
    key: '',
    size: '',
    lx: 0,
    ly: 0,
    sx: 0,
    sy: 0,
    fill: '',
    at: 0,
    stale: true,
    read: '',
  }

  const press: Spring = { x: 0, v: 0 }
  const growX: Spring = { x: 0, v: 0 }
  const growY: Spring = { x: 0, v: 0 }
  const scale: Spring = { x: 1, v: 0 }
  const drop: Spring = { x: 0, v: 0 }
  let hasDroplet = false
  let dropletMode: 'none' | 'apart' | 'merged' = (host.dataset.glassDroplet as 'none' | 'apart' | 'merged') || 'none'
  let lastPulse = host.dataset.glassPulse ?? ''
  let closing = 0
  let settle = 0
  let nod = 0
  let nodDue = false
  let bend = 0
  let bendFrom = 0
  let bent = ''
  const setBend = (next: string) => {
    if (bent === next) return
    bent = next
    if (next) host.style.setProperty('--glass-bend', next)
    else host.style.removeProperty('--glass-bend')
  }
  const playNod = () => {
    nodDue = false
    if (hovered) {
      growX.v += PULSE_KICK.x
      growY.v += PULSE_KICK.y
    } else nod = PULSE
  }
  let unstretched = ''
  let unstretchedAt = ''
  const maxScale = () => 1 + (2 * MAX_GROW_PX) / Math.max(w, 1)

  const view: GlassView = {
    canvas,
    ctx,
    dirty: true,
    visible: false,
    button: swell,
    pull: pull && swell,
    grow: 1,
    step: (dt, still) => {
      if (still) {
        press.x = growX.x = growY.x = press.v = growX.v = growY.v = 0
        drop.x = hasDroplet && dropletMode === 'apart' ? 1 : 0
        drop.v = 0
        closing = drop.x ? 0 : 1
        bendFrom = hovered ? 1 : 0
        settle = nod = bend = 0
        nodDue = false
        setBend('')
        scale.x = 1
        view.grow = 1
        if (colorT !== 1) view.dirty = true
        colorT = 1
        return false
      }
      const greeting = settle > 0
      settle = Math.max(0, settle - dt)
      const nodding = nod > 0
      nod = Math.max(0, nod - dt)
      const hov = hovered || greeting || nodding ? 1 : 0
      const down = pressed || (swell && view.held === true) || greeting
      const target = down ? Math.min(PRESS_SCALE, maxScale()) : hov ? Math.min(HOVER_SCALE, maxScale()) : 1
      const a = stepSpring(press, down ? 1 : 0, SPRINGS.press, dt)
      const b = stepSpring(growX, hov, SPRINGS.hoverX, dt)
      const c = stepSpring(growY, hov, SPRINGS.hoverY, dt)
      const d = stepSpring(scale, target, SPRINGS.press, dt)
      const apart = dropletMode === 'apart' && view.visible && !pressed
      const e = hasDroplet
        ? stepSpring(drop, apart ? 1 : 0, apart ? SPRINGS.dropletOut : SPRINGS.dropletIn, dt)
        : false
      closing = clamp(closing + (apart ? -1 : 1) * dt * 12)
      if (nodDue && (apart || drop.x < NOD_AT)) playNod()
      bend = clamp(bend + ((greeting ? 1 : 0) - bend) * Math.min(1, dt * (greeting ? PULSE_BEND.in : PULSE_BEND.out)))
      if (!greeting && bend < 0.004) bend = 0
      bendFrom = clamp(bendFrom + (hov - bendFrom) * Math.min(1, dt * (hov > bendFrom ? PULSE_BEND.even : PULSE_BEND.back)))
      const by = bend * PULSE_BEND.amount * 2 * HOVER_GROW
      setBend(
        bend
          ? `${(1 + (by * (growX.x - bendFrom) * h) / Math.max(w, 1)).toFixed(4)} ${(1 + by * (growY.x - bendFrom)).toFixed(4)}`
          : '',
      )
      view.grow = scale.x
      const fading = 1 - colorT > 0.004
      colorT = fading ? colorT + (1 - colorT) * Math.min(1, dt * 14) : 1
      return a || b || c || d || e || greeting || nodding || nodDue || bend > 0 || fading || (clear && live && view.visible)
    },
    lens: (refresh) => {
      if (refresh || !w) {
        w = host.offsetWidth
        h = host.offsetHeight
        const style = getComputedStyle(host)
        const pxOf = (rounding: string) =>
          rounding.endsWith('%') ? (Math.min(w, h) * parseFloat(rounding)) / 100 : parseFloat(rounding) || 0
        const px = pxOf(style.borderTopLeftRadius)
        corner = px >= Math.min(w, h) / 2 - 0.5 ? null : px
        const four: [number, number, number, number] = [
          px,
          pxOf(style.borderTopRightRadius),
          pxOf(style.borderBottomRightRadius),
          pxOf(style.borderBottomLeftRadius),
        ]
        corners = corner !== null && four.some((r) => Math.abs(r - px) > 0.01) ? four : null
        const hadDrop = hasDroplet
        dropletMode = (host.dataset.glassDroplet as 'none' | 'apart' | 'merged') || 'none'
        hasDroplet = dropletMode !== 'none' && [...host.children].some((c) => c.hasAttribute('data-glass-drop'))
        if (hasDroplet !== hadDrop) engine.wake()
        const s = engine.resolveColor(surfaceColorOf(host.parentElement))
        surface = [s[0], s[1], s[2]]

        if (clear) {
          const o = optics
          const luminance = 0.2126 * surface[0] + 0.7152 * surface[1] + 0.0722 * surface[2]
          const custom =
            o?.tintColor ||
            getComputedStyle(host).getPropertyValue('--glass-tint').trim() ||
            (luminance > 0.5 ? '' : (o?.dark?.tintColor ?? ''))
          const t = custom ? engine.resolveColor(custom) : null
          const tc: Rgb = t ? [t[0], t[1], t[2]] : luminance > 0.5 ? [1, 1, 1] : [0, 0, 0]
          const tone = 0.2126 * tc[0] + 0.7152 * tc[1] + 0.0722 * tc[2] > 0.5 ? 'light' : 'dark'
          if (host.dataset.glassTone !== tone) host.dataset.glassTone = tone
          darkGlass = tone === 'dark'
          color = [tc, tc]
          const line = darkGlass ? { ...o, ...o?.dark } : o
          const bc = line?.borderColor && (line.borderAlpha ?? 0) > 0 ? engine.resolveColor(line.borderColor) : null
          border = bc ? [[bc[0], bc[1], bc[2]], [bc[0], bc[1], bc[2]]] : null
          borderAlpha = bc ? clamp((line?.borderAlpha ?? 0) * bc[3]) : 1
          const oc = (line?.outlineAlpha ?? 0) > 0 ? engine.resolveColor(line?.outlineColor || '#000000') : null
          outline = oc ? { color: [oc[0], oc[1], oc[2]], alpha: clamp((line?.outlineAlpha ?? 0) * oc[3]) } : null
          colorT = 1
          sampled = true
        } else {
          const had = 'glassReady' in host.dataset
          const transition = host.style.transition
          host.style.transition = 'none'
          if (had) delete host.dataset.glassReady
          const st = getComputedStyle(host)
          const fill = engine.resolveColor(st.backgroundColor)
          const bw = st.borderTopStyle === 'solid' ? parseFloat(st.borderTopWidth) || 0 : 0
          const bc = engine.resolveColor(st.borderTopColor)
          const cannot = st.backgroundImage !== 'none' || (st.borderTopStyle !== 'solid' && st.borderTopStyle !== 'none')
          if (had) {
            host.dataset.glassReady = ''
            void getComputedStyle(host).backgroundColor
          }
          host.style.transition = transition
          const next = mixRgb(surface, [fill[0], fill[1], fill[2]], fill[3])
          const nextBorder: Rgb | null = bw > 0 && bc[3] > 0.02 ? mixRgb(next, [bc[0], bc[1], bc[2]], bc[3]) : null
          unpaintable = cannot || (fill[3] < 0.02 && !nextBorder)
          const now = sampled ? mixRgb(color[0], color[1], colorT) : next
          const nowBorder = sampled && border ? mixRgb(border[0], border[1], colorT) : (nextBorder ?? next)
          const changed = sampled && (now.some((v, i) => Math.abs(v - next[i]) > 0.004) || !!border !== !!nextBorder)
          color = [now, next]
          border = nextBorder ? [nowBorder, nextBorder] : null
          colorT = changed ? 0 : 1
          sampled = true
          if (changed) engine.wake()
        }
      }
      if (w < 2 || h < 2) return null
      if (unpaintable) {
        if (ready) {
          ready = false
          delete host.dataset.glassReady
        }
        return null
      }

      const p = clamp(press.x, -0.12, 1.15)
      const s = Math.max(0.5, scale.x)
      const k = lerp(1, Math.min(PRESS_SCALE, maxScale()), p) / s
      const grow = (h * HOVER_GROW) / s
      const t = hasDroplet ? clamp(drop.x, 0, 1.06) : 0
      const dropPull = h * (1 + DROPLET_GAP) * t
      const hy = (h / 2) * k + grow * growY.x
      const dropX = (w / 2 - h / 2) * k + grow * lerp(growX.x - growY.x, growX.x * 0.5, smooth(0, 0.15, t))
      const reach = Math.max((w / 2) * k + grow * growX.x, t > 0.001 ? dropX + hy : 0)
      const px = view.pulled?.sx ?? 1
      const py = view.pulled?.sy ?? 1
      const most = px === 1 && py === 1 ? 0 : Math.max(w, h) <= PULL.smallUntil ? PULL.smallStretchMax : PULL.stretchMax
      const melt = swell ? Math.ceil(cohesionSoftness(h) / 4) + 3 : 0
      const o = optics
      const cast = (o?.shadow ?? 1) > 0
      const padX = Math.max(8, Math.ceil(reach * (1 + most) - w / 2 + 2), melt)
      const padTop = Math.max(10, Math.ceil(hy * (1 + most) - h / 2 + 2), melt)
      const padBottom = !cast ? padTop : Math.round(h * 0.88 + 4)

      const origin = `${padX + w / 2}px ${padTop + h / 2}px`
      const undo = px === 1 && py === 1 ? '' : `${(1 / px).toFixed(6)} ${(1 / py).toFixed(6)}`
      if (undo !== unstretched || (undo && origin !== unstretchedAt)) {
        canvas.style.transformOrigin = unstretchedAt = origin
        canvas.style.scale = unstretched = undo
      }

      const rect = host.getBoundingClientRect()
      const pc = clamp(press.x)
      const unit = h / DESIGN_HEIGHT
      const bevel = lerp(DESIGN_HEIGHT * 0.42, 62, pc)
      const radius = corner === null ? 999 : corner * (hy / (h / 2))
      const each = corners ? (corners.map((r) => r * (hy / (h / 2))) as [number, number, number, number]) : undefined
      const strength = Math.max(clamp(o?.light ?? 1, 0, 3), 1e-4)
      const bridge = h * 0.34 * py * smooth(0, 0.15, t) * (1 - smooth(0.8, 1, t))
      const dip = Math.hypot(hy * py, (dropPull * k * px) / 2) - hy * py

      return {
        left: -padX - host.clientLeft,
        top: -padTop - host.clientTop,
        width: w + 2 * padX,
        height: h + padTop + padBottom,
        unit,
        cx: padX + w / 2,
        cy: padTop + h / 2,
        hx: ((w / 2 - dropPull / 2) * k + grow * growX.x) * px,
        hy: hy * py,
        radius,
        corners: each,
        bodyX: (-dropPull / 2) * k * px,
        droplet:
          t > 0.001
            ? {
                x: dropX * px,
                r: hy * py,
                k: lerp(bridge, Math.min(bridge, 4 * dip), closing),
              }
            : undefined,
        bevel: (corner === null ? bevel : Math.min(bevel, (radius / unit) * 1.2)) * Math.max(0.05, o?.bevel ?? 1),
        band: corner === null || hasDroplet ? undefined : bevel * 0.35 * Math.max(0.05, o?.bendDepth ?? 1),
        shadow: (0.12 * lerp(0.55, 1, pc) * Math.max(0, o?.shadow ?? 1)) / strength,
        shadowSoftness: 34 * lerp(0.6, 1, pc) * Math.max(0.05, o?.shadowSoftness ?? 1),
        shadowOffset: 22 * lerp(0.5, 1, pc) * Math.max(0, o?.shadowOffset ?? 1),
        strength,
        tune: o && {
          rim: o.rim,
          rimWidth: o.rimWidth,
          fresnel: o.fresnel,
          inner: o.inner,
          reflection: o.reflection,
          caustic: o.caustic,
          mirror: o.mirror,
          bendCurve: o.bendCurve,
          bendDepth: o.bendDepth,
          saturation: o.saturation,
          frostEdge: o.frostEdge,
        },
        color: mixRgb(color[0], color[1], colorT),
        border: border ? mixRgb(border[0], border[1], colorT) : undefined,
        borderAlpha: clear ? borderAlpha : undefined,
        borderWidth: clear ? o?.borderWidth : undefined,
        outline: clear && outline ? { ...outline, width: Math.max(0, o?.outlineWidth ?? 1) } : undefined,
        surface,
        edgeClear: 0.2,
        cursorLight: o?.cursorLight ?? true,
        pointerLight: true,
        reflection: !clear
          ? undefined
          : {
              height: h,
              live,
              paint: (around, reachPx) => {
                const r = host.getBoundingClientRect()
                const box = {
                  left: r.left + (r.width - w) / 2 - padX,
                  top: r.top + (r.height - h) / 2 - padTop,
                  width: w + 2 * padX,
                  height: h + padTop + padBottom,
                }
                drawAround(around, document.body, box, reachPx, {
                  skip: (el) => el === host || el.hasAttribute('data-glass-skip'),
                  onStale: dirty,
                })
              },
            },
        refraction: clear
          ? {
              paint: (back) => {
                back.translate(padX, padTop)
                const fill = rgbCss(surface)
                const recoloured = fill !== page.fill
                page.fill = fill
                back.fillStyle = fill
                back.fillRect(-padX, -padTop, w + 2 * padX, h + padTop + padBottom)
                const r = host.getBoundingClientRect()
                const lx = r.left + (r.width - w) / 2
                const ly = r.top + (r.height - h) / 2
                const target = back.canvas
                const key = `${target.width}:${target.height}:${Math.round(lx * 2)}:${Math.round(ly * 2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`
                const now = performance.now()
                if (!page.ctx) page.ctx = page.canvas.getContext('2d')
                const region = { left: lx - padX, top: ly - padTop, right: lx + w + padX, bottom: ly + h + padBottom }
                const again =
                  !!page.ctx &&
                  (page.stale || recoloured || key !== page.key || now - page.at > (live ? 16 : 220))
                if (page.ctx && again) {
                  page.stale = false
                  page.key = key
                  page.at = now
                  page.size = `${target.width}:${target.height}`
                  if (page.canvas.width !== target.width || page.canvas.height !== target.height) {
                    page.canvas.width = target.width
                    page.canvas.height = target.height
                  }
                  const at = back.getTransform()
                  const pc2 = page.ctx
                  pc2.setTransform(1, 0, 0, 1, 0, 0)
                  pc2.clearRect(0, 0, page.canvas.width, page.canvas.height)
                  pc2.setTransform(at.a, at.b, at.c, at.d, at.e, at.f)
                  drawDom(pc2, document.body, {
                    origin: { left: lx, top: ly },
                    region,
                    pinnedIn: region,
                    skip: (el) => el === host || el.hasAttribute('data-glass-skip') || !!view.near?.includes(el),
                    onStale: () => {
                      page.stale = true
                      view.dirty = true
                      engine.wake()
                    },
                  })
                }
                back.save()
                back.setTransform(1, 0, 0, 1, 0, 0)
                back.drawImage(page.canvas, 0, 0)
                back.restore()
                const read = `${target.width}:${target.height}`
                const shifted = read !== page.read
                page.read = read
                return again || recoloured || shifted
              },
              refract: lerp(44, 37, pc) * Math.max(0, o?.refraction ?? 1),
              magnify: Math.max(0, o?.magnify ?? 0),
              dispersion: Math.max(0, o?.dispersion ?? 0.12),
              blurCenter: Math.max(0, o?.clearBlur ?? 0.35),
              blurEdge: Math.max(0, o?.clearBlurEdge ?? 2.2),
              frost: clamp(darkGlass ? (o?.dark?.tint ?? tint) : tint),
              blur,
              blurMix: o?.frostMix,
              radial: o?.bendMode === 'radial' ? 0.065 * Math.max(0, o?.refraction ?? 1) : undefined,
            }
          : undefined,
        screenX: rect.left + rect.width / 2,
        screenY: rect.top + rect.height / 2,
        scale: rect.width / Math.max(w * px, 1e-3),
      }
    },
    drawn: () => {
      if (ready) return
      ready = true
      host.dataset.glassReady = ''
    },
    lost: () => {
      delete host.dataset.glassReady
      view.grow = 1
    },
  }

  const isDisabled = () => host.matches(":disabled, [aria-disabled='true']")
  const dirty = () => {
    view.dirty = true
    page.stale = true
    engine.wake()
  }
  const onDown = () => {
    if (!swell || isDisabled()) return
    pressed = true
    engine.wake()
  }
  const onUp = () => {
    pressed = false
    engine.wake()
  }
  const onEnter = (e: PointerEvent) => {
    if (!swell || e.pointerType !== 'mouse' || isDisabled()) return
    hovered = true
    dirty()
  }
  const onLeave = () => {
    pressed = false
    hovered = false
    dirty()
  }
  host.addEventListener('pointerdown', onDown)
  host.addEventListener('pointerup', onUp)
  host.addEventListener('pointercancel', onUp)
  host.addEventListener('pointerenter', onEnter)
  host.addEventListener('pointerleave', onLeave)

  const io = new IntersectionObserver(([entry]) => {
    view.visible = entry.isIntersecting
    dirty()
  })
  io.observe(host)
  const ro = new ResizeObserver(dirty)
  ro.observe(host)
  const mo = new MutationObserver(() => {
    const nextDrop = (host.dataset.glassDroplet as 'none' | 'apart' | 'merged') || 'none'
    if (nextDrop !== dropletMode) {
      dropletMode = nextDrop
      if (swell && !host.matches(':disabled')) {
        if (hasDroplet && dropletMode === 'merged' && drop.x >= NOD_AT) nodDue = true
        else playNod()
      }
    }
    const nextPulse = host.dataset.glassPulse ?? ''
    if (nextPulse && nextPulse !== lastPulse) {
      lastPulse = nextPulse
      if (swell && !host.matches(':disabled')) {
        if (hovered) {
          growX.v += PULSE_KICK.x
          growY.v += PULSE_KICK.y
        }
        settle = 1.14
        engine.light(view)
      }
    }
    dirty()
  })
  mo.observe(host, {
    childList: true,
    attributes: true,
    attributeFilter: [
      'class',
      'disabled',
      'aria-pressed',
      'aria-checked',
      'aria-selected',
      'data-glass-droplet',
      'data-glass-pulse',
    ],
  })
  const themeMo = new MutationObserver(dirty)
  themeMo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] })

  const onScroll = () => {
    if (!clear) return
    view.repaint = true
    engine.wake()
  }
  if (clear) addEventListener('scroll', onScroll, { passive: true, capture: true })

  engine.add(view)

  return () => {
    engine.remove(view)
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    io.disconnect()
    ro.disconnect()
    mo.disconnect()
    themeMo.disconnect()
    removeEventListener('scroll', onScroll, { capture: true })
    host.removeEventListener('pointerdown', onDown)
    host.removeEventListener('pointerup', onUp)
    host.removeEventListener('pointercancel', onUp)
    host.removeEventListener('pointerenter', onEnter)
    host.removeEventListener('pointerleave', onLeave)
    delete host.dataset.glassReady
    delete host.dataset.glassTone
    canvas.style.scale = ''
  }
}

// --- GlassLens for GlassTabs (verbatim travelling WebGL2 lens) ---
const OPTION_UNITS = 80
const OPTICS = (OPTION_UNITS * 1.35) / 120
const TRAVEL_W = 0.12
const TRAVEL_H = 0.35
const HOLD = 100
const GRACE = 80
const HOVER_SPEED = 3.5
const HOVER_ACCEL = 1.6

type LensBox = { x: number; y: number; w: number; h: number; r: number | null }

function cornerOf(el: Element, w: number, h: number) {
  const v = getComputedStyle(el).borderTopLeftRadius
  return v.endsWith('%') ? (Math.min(w, h) * parseFloat(v)) / 100 : parseFloat(v) || 0
}

const svgCache = new WeakMap<Element, Map<string, HTMLImageElement>>()
function drawSvg(ctx: CanvasRenderingContext2D, el: SVGSVGElement, color: string, x: number, y: number, w: number, h: number, redraw: () => void) {
  let byColor = svgCache.get(el)
  if (!byColor) svgCache.set(el, (byColor = new Map()))
  let img = byColor.get(color)
  if (!img) {
    const clone = el.cloneNode(true) as SVGSVGElement
    clone.removeAttribute('class')
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
    clone.setAttribute('width', String(w))
    clone.setAttribute('height', String(h))
    clone.style.color = color
    img = new Image()
    img.onload = redraw
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(clone))}`
    byColor.set(color, img)
  }
  if (img.complete && img.naturalWidth) ctx.drawImage(img, x, y, w, h)
}

const visibleCss = (c: string) => !!c && c !== 'transparent' && !/rgba\(.*,\s*0\)$/.test(c) && !/\/\s*0\)$/.test(c)

function paintOptions(
  back: CanvasRenderingContext2D,
  front: CanvasRenderingContext2D,
  root: HTMLElement,
  selectedColor: string,
  through: (own: string) => string,
  redraw: () => void,
) {
  const o = root.getBoundingClientRect()
  const walk = (el: Element) => {
    if (el instanceof HTMLCanvasElement || el.hasAttribute('data-glass-highlight')) return
    const st = getComputedStyle(el)
    if (st.display === 'none' || st.visibility === 'hidden') return
    const r = el.getBoundingClientRect()
    const x = r.left - o.left
    const y = r.top - o.top
    if (el instanceof SVGSVGElement) {
      if (r.width < 1 || r.height < 1) return
      drawSvg(back, el, through(st.color), x, y, r.width, r.height, redraw)
      drawSvg(front, el, selectedColor, x, y, r.width, r.height, redraw)
      return
    }
    if (st.display !== 'contents' && r.width > 1 && r.height > 1) {
      const radius = Math.min(parseFloat(st.borderTopLeftRadius) || 0, r.width / 2, r.height / 2)
      if (visibleCss(st.backgroundColor)) {
        back.beginPath()
        back.roundRect(x, y, r.width, r.height, radius)
        back.fillStyle = st.backgroundColor
        back.fill()
      }
    }
    for (const n of el.childNodes) {
      if (n instanceof Element) walk(n)
      else if (n.nodeType === Node.TEXT_NODE && n.textContent?.trim()) {
        const range = document.createRange()
        range.selectNodeContents(n)
        const m = range.getBoundingClientRect()
        if (m.width < 1) continue
        const text = n.textContent.trim()
        for (const [ctx, color] of [
          [back, through(st.color)],
          [front, selectedColor],
        ] as const) {
          ctx.font = `${st.fontStyle} ${st.fontWeight} ${st.fontSize} ${st.fontFamily}`
          ctx.textAlign = 'left'
          ctx.textBaseline = 'alphabetic'
          const mt = ctx.measureText(text)
          ctx.fillStyle = color
          ctx.fillText(
            text,
            m.left - o.left,
            m.top - o.top + (m.height - mt.fontBoundingBoxAscent - mt.fontBoundingBoxDescent) / 2 + mt.fontBoundingBoxAscent,
          )
        }
      }
    }
  }
  walk(root)
}

function mountLens(canvas: HTMLCanvasElement): () => void {
  ensureGlassStyles()
  const root = canvas.parentElement
  const ctx = canvas.getContext('2d')
  const engine = getGlassEngine()
  if (!root || !ctx || !engine) return () => {}

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
  let target: LensBox | null = null
  let active = false
  let pressed = false
  let finger = -1
  let byKey = false
  let dragX: number | null = null
  let apart = false
  let leaving = false
  let holdTimer = 0
  let graceTimer = 0
  let fade: Animation | null = null
  let color: Rgb = [1, 1, 1]
  let surface: Rgb = [1, 1, 1]
  let selectedColor = 'white'
  let track: Rgb = [1, 1, 1]

  const luminance = (c: readonly number[]) => {
    const [r, g, b] = c.map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
  }
  const reads = (css: string) => {
    const c = engine.resolveColor(css)
    const a = luminance([0, 1, 2].map((i) => lerp(track[i], c[i], c[3])))
    const b = luminance(track)
    return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
  }
  const through = (own: string) => (reads(selectedColor) >= reads(own) ? selectedColor : own)

  const mx: Spring = { x: 0, v: 0 }
  const my: Spring = { x: 0, v: 0 }
  const mw: Spring = { x: 0, v: 0 }
  const mh: Spring = { x: 0, v: 0 }
  const mr: Spring = { x: 0, v: 0 }
  const press: Spring = { x: 0, v: 0 }
  const bud: Spring = { x: 1, v: 0 }

  const place = (b: LensBox) => {
    mx.x = b.x
    my.x = b.y
    mw.x = b.w
    mh.x = b.h
    mr.x = b.r ?? Math.min(b.w, b.h) / 2
    mx.v = my.v = mw.v = mh.v = mr.v = 0
  }

  const options = () =>
    [...root.querySelectorAll<HTMLElement>('[role="radio"], [role="tab"]')].map((el) => {
      const a = root.getBoundingClientRect()
      const b = el.getBoundingClientRect()
      return { el, x: b.left - a.left + b.width / 2, y: b.top - a.top + b.height / 2, w: b.width, h: b.height }
    })

  const nearest = (x: number, y: number, list = options()) => {
    let best: ReturnType<typeof options>[number] | null = null
    let d = Infinity
    for (const o of list) {
      const dd = Math.abs(o.x - x) + Math.abs(o.y - y) * 4
      if (dd < d) {
        d = dd
        best = o
      }
    }
    return best
  }

  const stop = () => {
    active = false
    press.x = press.v = 0
    apart = leaving = false
    bud.x = 1
    bud.v = 0
    fade?.cancel()
    fade = null
    if (target) place(target)
    delete root.dataset.glassMoving
    delete root.dataset.glassTraveling
    view.dirty = true
  }

  let wasTraveling = false
  const start = () => {
    if (active || !target) return
    place(target)
    active = true
  }

  const view: GlassView = {
    canvas,
    ctx,
    dirty: false,
    visible: false,
    step: (dt, still) => {
      if (!active || !target) return false
      if (still) {
        stop()
        return false
      }
      let goal: LensBox = target
      const dragging = dragX !== null
      if (dragging) {
        const all = options()
        const px = dragX ?? mx.x
        const near = nearest(px, my.x, all)
        if (near && all.length) {
          const xs = all.map((o) => o.x)
          goal = { x: clamp(px, Math.min(...xs), Math.max(...xs)), y: near.y, w: near.w, h: near.h, r: target.r }
        }
      } else if (apart) {
        goal = { x: mx.x, y: my.x, w: mw.x, h: mh.x, r: target.r }
      }
      const spring = dragging ? SPRINGS.drag : SPRINGS.slide
      const a = stepSpring(mx, goal.x, spring, dt)
      const b = stepSpring(my, goal.y, spring, dt)
      const c = stepSpring(mw, goal.w, spring, dt)
      const d = stepSpring(mh, goal.h, spring, dt)
      const f = goal.r !== null && stepSpring(mr, goal.r, spring, dt)
      const traveling = !dragging && Math.hypot(mx.x - goal.x, my.x - goal.y) > target.w * 0.06
      if (wasTraveling && !traveling && !pressed && !apart && !leaving) engine.light(view, { brief: true })
      wasTraveling = traveling
      const open = pressed || traveling || apart
      if (!open || leaving) delete root.dataset.glassTraveling
      else if ('glassMoving' in root.dataset) root.dataset.glassTraveling = ''
      const e = stepSpring(press, open ? 1 : 0, SPRINGS.press, dt)
      const g = stepSpring(bud, leaving ? 0 : 1, SPRINGS.press, dt)
      if (leaving && bud.x < 0.02) {
        stop()
        return false
      }
      const moving = a || b || c || d || e || f || g
      if (!moving && !pressed && !apart && !engine.lit(view)) stop()
      return moving
    },
    lens: () => {
      if (!active || !target) return null
      const s = clamp(bud.x, 0, 1.15)
      if (s < 0.02) return null
      const p = clamp(press.x, -0.12, 1.15)
      const pc = clamp(press.x)
      const frost = 1 - pc
      const padX = 16
      const tall = Math.max(target.h, mh.x)
      const padTop = Math.round(tall * 0.3 + 6)
      const padBottom = Math.round(tall * 1.1 + 8)
      const box = root.getBoundingClientRect()
      const unit = (mh.x / OPTION_UNITS) * s
      const swell = 1 + TRAVEL_H * p
      const hx = (mw.x / 2) * (1 + TRAVEL_W * p) * s
      const hy = (mh.x / 2) * swell * s
      const bevel = lerp(OPTION_UNITS * 0.42, 62 * OPTICS, pc)
      const pill = target.r === null
      const radius = pill ? 999 : Math.min(mr.x * swell * s, hx, hy)
      return {
        left: -padX,
        top: -padTop,
        width: root.offsetWidth + 2 * padX,
        height: root.offsetHeight + padTop + padBottom,
        unit,
        cx: padX + mx.x,
        cy: padTop + my.x,
        hx,
        hy,
        radius,
        bodyX: 0,
        bevel: pill ? bevel : Math.min(bevel, (radius / unit) * 1.2),
        band: pill ? undefined : bevel * 0.35,
        shadow: 0.12 * lerp(0.55, 1, pc),
        shadowSoftness: 34 * OPTICS * lerp(0.6, 1, pc),
        shadowOffset: 22 * OPTICS * lerp(0.5, 1, pc),
        strength: pc,
        color,
        surface,
        edgeClear: 0,
        refraction: {
          paint: (back, front) => {
            back.translate(padX, padTop)
            front.translate(padX, padTop)
            paintOptions(back, front, root, selectedColor, through, () => {
              view.dirty = true
              engine.wake()
            })
          },
          refract: lerp(6, 37, pc) * OPTICS * lerp(0.06, 1, pc),
          magnify: 0.12 * pc,
          dispersion: 0.12 * pc,
          blurCenter: lerp(0.35, 4, frost),
          blurEdge: lerp(2.2, 4, frost),
          frost,
        },
        cursorLight: true,
        pointerLight: true,
        reflection: {
          height: tall,
          paint: (around, reach) => {
            drawAround(
              around,
              document.body,
              { left: box.left - padX, top: box.top - padTop, width: root.offsetWidth + 2 * padX, height: root.offsetHeight + padTop + padBottom },
              reach,
              {
                skip: (el) => el === canvas || el.hasAttribute('data-glass-skip'),
                onStale: () => {
                  view.dirty = true
                  engine.wake()
                },
              },
            )
          },
        },
        screenX: box.left + mx.x,
        screenY: box.top + my.x,
      }
    },
    drawn: () => {
      if (!active || 'glassMoving' in root.dataset) return
      root.dataset.glassMoving = ''
      root.dataset.glassTraveling = ''
    },
    lost: () => {
      clearTimeout(holdTimer)
      clearTimeout(graceTimer)
      pressed = false
      finger = -1
      dragX = null
      stop()
    },
  }

  const measure = (): LensBox | null => {
    const hl = root.querySelector<HTMLElement>('[data-glass-highlight]')
    const el = hl?.parentElement
    if (!hl || !el) return null
    const a = root.getBoundingClientRect()
    const b = el.getBoundingClientRect()
    if (b.width < 2 || b.height < 2) return null
    const c = engine.resolveColor(getComputedStyle(hl).backgroundColor)
    color = [c[0], c[1], c[2]]
    const s = engine.resolveColor(surfaceColorOf(root.parentElement))
    surface = [s[0], s[1], s[2]]
    const t = engine.resolveColor(getComputedStyle(root).backgroundColor)
    track = [lerp(s[0], t[0], t[3]), lerp(s[1], t[1], t[3]), lerp(s[2], t[2], t[3])]
    const st = getComputedStyle(el)
    if (!active) selectedColor = st.color
    const r = cornerOf(hl, b.width, b.height)
    return { x: b.left - a.left + b.width / 2, y: b.top - a.top + b.height / 2, w: b.width, h: b.height, r: r >= Math.min(b.width, b.height) / 2 - 0.5 ? null : r }
  }

  const sync = (slide: boolean) => {
    const keepColor = selectedColor
    const old = target
    const next = measure()
    const same =
      !!next &&
      !!old &&
      Math.abs(next.x - old.x) < 0.5 &&
      Math.abs(next.y - old.y) < 0.5 &&
      Math.abs(next.w - old.w) < 0.5 &&
      Math.abs(next.h - old.h) < 0.5
    if (same) return
    if (apart) {
      apart = leaving = false
      clearTimeout(graceTimer)
      fade?.cancel()
      fade = null
    }
    if (!slide || byKey || !next || !old || !view.visible || reduced.matches) {
      target = next
      if (active && !pressed) stop()
      return
    }
    selectedColor = keepColor
    start()
    target = next
    engine.wake()
  }

  sync(false)

  let downX = 0
  let downY = 0
  let moved = false
  const localX = (e: PointerEvent) => e.clientX - root.getBoundingClientRect().left
  const localY = (e: PointerEvent) => e.clientY - root.getBoundingClientRect().top

  const appear = () => {
    holdTimer = 0
    if (!pressed || active || !target || !view.visible) return
    const all = options()
    if (!all.length) return
    const x = dragX ?? downX
    const near = nearest(x, downY, all)
    if (!near) return
    const xs = all.map((o) => o.x)
    place({ x: clamp(x, Math.min(...xs), Math.max(...xs)), y: near.y, w: near.w, h: near.h, r: target.r })
    bud.x = bud.v = 0
    press.x = 1
    press.v = 0
    apart = active = true
    dragX = x
    const hl = root.querySelector('[data-glass-highlight]')
    fade = hl?.animate([{ opacity: getComputedStyle(hl).opacity }, { opacity: 0 }], { duration: 140, easing: 'ease-out', fill: 'both' }) ?? null
    engine.wake()
  }

  const leave = () => {
    graceTimer = 0
    if (!apart || pressed) return
    leaving = true
    fade?.reverse()
    engine.wake()
  }

  const onMove = (e: PointerEvent) => {
    if (e.pointerId !== finger) return
    const x = localX(e)
    if (!moved && Math.abs(x - downX) < 4) return
    moved = true
    dragX = x
    if (holdTimer) {
      clearTimeout(holdTimer)
      appear()
    }
    engine.wake()
  }

  const onUp = (e: PointerEvent) => {
    if (e.pointerId !== finger) return
    finger = -1
    removeEventListener('pointermove', onMove)
    removeEventListener('pointerup', onUp)
    removeEventListener('pointercancel', onUp)
    clearTimeout(holdTimer)
    holdTimer = 0
    pressed = false
    if (moved && dragX !== null && e.type === 'pointerup') {
      const near = nearest(dragX, my.x)
      if (near && !near.el.querySelector('[data-glass-highlight]')) {
        near.el.click()
      } else apart = false
    }
    if (apart) {
      if (e.type === 'pointercancel') leave()
      else graceTimer = window.setTimeout(leave, GRACE)
    }
    dragX = null
    engine.wake()
  }

  const onDown = (e: PointerEvent) => {
    byKey = false
    if (e.button !== 0 || finger !== -1 || reduced.matches || !target || !view.visible) return
    const option = e.target instanceof Element ? e.target.closest('[role="radio"], [role="tab"]') : null
    if (!option) return
    clearTimeout(holdTimer)
    clearTimeout(graceTimer)
    if (leaving) stop()
    pressed = true
    finger = e.pointerId
    moved = false
    downX = localX(e)
    downY = localY(e)
    const other = !active && !option.querySelector('[data-glass-highlight]')
    if (other) holdTimer = window.setTimeout(appear, HOLD)
    else start()
    addEventListener('pointermove', onMove)
    addEventListener('pointerup', onUp)
    addEventListener('pointercancel', onUp)
    engine.wake()
  }
  const onKey = () => {
    byKey = true
  }

  root.addEventListener('pointerdown', onDown)
  root.addEventListener('keydown', onKey, { capture: true })

  // Watch DOM changes inside the tablist so Leptos moving `[data-glass-highlight]` automatically slides the lens!
  const mo = new MutationObserver(() => {
    requestAnimationFrame(() => sync(true))
  })
  mo.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['aria-selected', 'aria-checked'] })

  const io = new IntersectionObserver(([entry]) => {
    view.visible = entry.isIntersecting
    if (entry.isIntersecting && !active) sync(false)
  })
  io.observe(root)
  const ro = new ResizeObserver(() => {
    if (!active) sync(false)
  })
  ro.observe(root)

  engine.add(view)

  return () => {
    engine.remove(view)
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    io.disconnect()
    ro.disconnect()
    mo.disconnect()
    root.removeEventListener('pointerdown', onDown)
    root.removeEventListener('keydown', onKey, { capture: true })
    removeEventListener('pointermove', onMove)
    removeEventListener('pointerup', onUp)
    removeEventListener('pointercancel', onUp)
    clearTimeout(holdTimer)
    clearTimeout(graceTimer)
    fade?.cancel()
    delete root.dataset.glassMoving
    delete root.dataset.glassTraveling
  }
}

// --- GlassBadge (verbatim flowing marquee glass drop) ---
function mountBadge(canvas: HTMLCanvasElement, opts: BadgeMountOptions): () => void {
  ensureGlassStyles()
  const host = canvas.parentElement
  const ctx = canvas.getContext('2d')
  const engine = getGlassEngine()
  if (!host || !ctx || !engine) return () => {}

  const text = opts.text
  const speed = opts.speed ?? 0.4
  const tint = opts.tint ?? 0.82
  const dotColor = opts.dotColor

  let w = 0
  let h = 0
  let surface: Rgb = [1, 1, 1]
  let paint = '#3291ff'
  let ink = 'white'
  let dot = 'white'
  let font = '600 12px sans-serif'
  let offset = 0
  let still = false
  let rate = 1
  let hovered = false
  const snap = { small: document.createElement('canvas'), stale: true, at: 0 }

  const measure = () => {
    w = host.offsetWidth
    h = host.offsetHeight
    const s = engine.resolveColor(surfaceColorOf(host.parentElement))
    surface = [s[0], s[1], s[2]]
    const had = 'glassReady' in host.dataset
    if (had) delete host.dataset.glassReady
    const st = getComputedStyle(host)
    const p = engine.resolveColor(st.backgroundColor)
    if (had) host.dataset.glassReady = ''
    paint = rgbCss([p[0], p[1], p[2]])
    ink = st.color
    dot = dotColor ?? st.color
    font = `${st.fontWeight} ${st.fontSize} ${st.fontFamily}`
    snap.stale = true
  }

  const view: GlassView = {
    canvas,
    ctx,
    dirty: true,
    visible: false,
    step: (dt, reduced) => {
      still = reduced
      if (reduced || !view.visible) return false
      rate += ((hovered ? HOVER_SPEED : 1) - rate) * Math.min(1, dt * HOVER_ACCEL)
      offset += dt * speed * rate
      return true
    },
    lens: (refresh) => {
      if (refresh || !w) measure()
      if (w < 2 || h < 2) return null
      const padX = 6
      const padTop = 8
      const padBottom = Math.round(h * 0.9 + 6)
      const box = host.getBoundingClientRect()
      return {
        left: -padX,
        top: -padTop,
        width: w + 2 * padX,
        height: h + padTop + padBottom,
        unit: h / OPTION_UNITS,
        cx: padX + w / 2,
        cy: padTop + h / 2,
        hx: w / 2,
        hy: h / 2,
        radius: 999,
        bodyX: 0,
        bevel: OPTION_UNITS * 0.42,
        shadow: 0.1,
        shadowSoftness: 30 * OPTICS,
        shadowOffset: 12 * OPTICS,
        strength: 1,
        color: surface,
        surface,
        edgeClear: 0,
        refraction: {
          paint: (back) => {
            const dpr = back.getTransform().a
            back.translate(padX, padTop)
            const now = performance.now()
            const W = back.canvas.width
            const H = back.canvas.height
            if (snap.stale || now - snap.at > 500) {
              snap.stale = false
              snap.at = now
              const sw = Math.max(1, Math.round(W / 4))
              const sh = Math.max(1, Math.round(H / 4))
              snap.small.width = sw
              snap.small.height = sh
              const sc = snap.small.getContext('2d')
              if (sc) {
                sc.setTransform(dpr / 4, 0, 0, dpr / 4, (padX * dpr) / 4, (padTop * dpr) / 4)
                sc.fillStyle = rgbCss(surface)
                sc.fillRect(-padX, -padTop, W, H)
                const root = host.offsetParent ?? document.body
                drawDom(sc, root, {
                  origin: { left: box.left, top: box.top },
                  region: { left: box.left - padX, top: box.top - padTop, right: box.right + padX, bottom: box.bottom + padBottom },
                  skip: (el) => el === host,
                  onStale: () => {
                    snap.stale = true
                    view.dirty = true
                    engine.wake()
                  },
                })
              }
            }
            back.save()
            back.setTransform(1, 0, 0, 1, 0, 0)
            back.imageSmoothingQuality = 'high'
            back.drawImage(snap.small, 0, 0, W, H)
            back.restore()
            back.globalAlpha = tint
            back.fillStyle = paint
            back.fillRect(-padX, -padTop, w + 2 * padX, h + padTop + padBottom)
            back.globalAlpha = 1
            back.font = font
            back.textBaseline = 'middle'
            back.fillStyle = ink
            const mid = h / 2 + 0.5
            if (still) {
              back.textAlign = 'center'
              back.fillText(text, w / 2, mid)
              return
            }
            const tw = back.measureText(text).width + 12
            back.textAlign = 'left'
            for (let x = -((offset % 1) * tw) - tw; x < w + tw; x += tw) {
              back.fillStyle = ink
              back.fillText(text, x + 6, mid)
              back.fillStyle = dot
              back.fillRect(x - 2, h / 2 - 1.5, 4, 4)
            }
          },
          refract: 22 * OPTICS,
          magnify: 0.1,
          dispersion: 0.12,
          blurCenter: 0,
          blurEdge: 2.2,
          frost: 0,
        },
        cursorLight: true,
        pointerLight: true,
        screenX: box.left + w / 2,
        screenY: box.top + h / 2,
      }
    },
    drawn: () => {
      host.dataset.glassReady = ''
    },
    lost: () => {
      delete host.dataset.glassReady
    },
  }

  const dirty = () => {
    view.dirty = true
    engine.wake()
  }
  const io = new IntersectionObserver(([entry]) => {
    view.visible = entry.isIntersecting
    dirty()
  })
  io.observe(host)
  const ro = new ResizeObserver(dirty)
  ro.observe(host)
  const parent = host.offsetParent
  if (parent) ro.observe(parent)
  const enter = (e: Event) => {
    if ((e as PointerEvent).pointerType === 'mouse') hovered = true
  }
  const leave = () => {
    hovered = false
  }
  parent?.addEventListener('pointerenter', enter)
  parent?.addEventListener('pointerleave', leave)
  engine.add(view)

  return () => {
    engine.remove(view)
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    io.disconnect()
    ro.disconnect()
    parent?.removeEventListener('pointerenter', enter)
    parent?.removeEventListener('pointerleave', leave)
    delete host.dataset.glassReady
  }
}

// --- Exact Theme Sweep Band from ThemeContext.tsx ---
const THEME_SWEEP_TURN = {
  look: 'band' as SweepLook,
  gather: 620,
  hold: 1,
  strike: 1,
  snap: 440,
  release: 220,
  run: 2700,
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

function sweepTheme(control: HTMLElement | null, nextTheme: 'dark' | 'light', onApply: () => void): boolean {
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

function sweepAction(control: HTMLElement | null, delayMs: number, onChange: () => void): boolean {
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

ensureGlassStyles()

setTimeout(() => {
  if (typeof window.requestIdleCallback === 'function') {
    window.requestIdleCallback(() => warmBand(), { timeout: 2000 })
  } else {
    warmBand()
  }
}, 2400)

;(window as unknown as Record<string, unknown>).__liquidGlass = {
  mountLayer,
  mountLens,
  mountBadge,
  sweepTheme,
  sweepAction,
}
