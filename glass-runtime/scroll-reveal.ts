// Scroll-triggered reveal animations — zero-dependency, GPU-composited, progressive enhancement.
// Content stays visible by default unless `html.reveal-ready` is set, so failed scripts never hide the page.

const REVEAL_SELECTOR = '[data-reveal]'
let io: IntersectionObserver | null = null
let reducedMq: MediaQueryList | null = null

function prefersReduced(): boolean {
  if (typeof window === 'undefined') return true
  if (!reducedMq) reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)')
  return reducedMq.matches
}

function revealElement(el: Element) {
  if (el.getAttribute('data-reveal') === 'visible') return
  el.setAttribute('data-reveal', 'visible')
  io?.unobserve(el)
}

function ensureObserver(): IntersectionObserver | null {
  if (io || typeof IntersectionObserver === 'undefined') return io
  io = new IntersectionObserver(
    (entries) => {
      const vh = window.innerHeight || 900
      for (const entry of entries) {
        if (!entry.isIntersecting && entry.boundingClientRect.top >= vh) continue
        revealElement(entry.target)
      }
    },
    {
      rootMargin: '0px 0px -2% 0px',
      threshold: 0.01,
    },
  )
  return io
}

export function observeReveals(root: ParentNode = document): void {
  if (typeof document === 'undefined') return
  const nodes = root.querySelectorAll(REVEAL_SELECTOR)
  if (!nodes.length) return

  if (prefersReduced() || typeof IntersectionObserver === 'undefined') {
    document.documentElement.classList.remove('reveal-ready')
    for (const el of nodes) revealElement(el)
    return
  }

  document.documentElement.classList.add('reveal-ready')
  const observer = ensureObserver()
  const vh = window.innerHeight || 900

  // Batch all geometry reads in a single pass before mutating attributes to avoid layout thrashing.
  const above: Element[] = []
  const inView: Element[] = []
  const pending: Element[] = []
  for (const el of nodes) {
    if (el.getAttribute('data-reveal') === 'visible') continue
    const rect = el.getBoundingClientRect()
    if (rect.bottom <= 0) {
      above.push(el)
    } else if (rect.top < vh * 0.94) {
      inView.push(el)
    } else {
      pending.push(el)
    }
  }

  for (const el of above) revealElement(el)
  if (inView.length) {
    // During an active View Transition or initial #app-shell -> WASM handoff, reveal on-screen
    // elements immediately so there is zero opacity-0 flicker. Below-fold items still animate on scroll.
    const rootEl = document.documentElement
    if (rootEl.hasAttribute('data-route-transition') || rootEl.hasAttribute('data-shell-swapped')) {
      for (const el of inView) revealElement(el)
      if (rootEl.hasAttribute('data-shell-swapped')) {
        requestAnimationFrame(() => rootEl.removeAttribute('data-shell-swapped'))
      }
    } else {
      requestAnimationFrame(() => {
        for (const el of inView) revealElement(el)
      })
    }
  }

  if (observer) {
    for (const el of pending) observer.observe(el)
  } else {
    for (const el of pending) revealElement(el)
  }
}

export function initReveals(): void {
  if (typeof window === 'undefined') return
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
  reducedMq = mq
  mq.addEventListener?.('change', () => {
    if (mq.matches) {
      document.documentElement.classList.remove('reveal-ready')
      for (const el of document.querySelectorAll(REVEAL_SELECTOR)) revealElement(el)
    }
  })
  // Never keep a keyboard-focused control inside an unrevealed block.
  document.addEventListener(
    'focusin',
    (e) => {
      const host = e.target instanceof Element ? e.target.closest(REVEAL_SELECTOR) : null
      if (host) revealElement(host)
    },
    { passive: true },
  )
}
