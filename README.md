# hero-web

Personal portfolio of **Caner Kaya** (Graphic Designer, UI/UX Designer & Music Producer) — built with **Rust**, **Leptos**, **WebAssembly**, **Tailwind CSS v4**, and a custom **WebGL2 Liquid Glass** rendering layer.

![Rust](https://img.shields.io/badge/Rust-2021-0b0b0c?style=flat-square&logo=rust&logoColor=white)
![Leptos](https://img.shields.io/badge/Leptos-0.7%20CSR-3291ff?style=flat-square)
![WebAssembly](https://img.shields.io/badge/WASM-Trunk%200.22-654ff0?style=flat-square&logo=webassembly&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-06b6d4?style=flat-square&logo=tailwindcss&logoColor=white)

---

## Highlights

- **Rust + WebAssembly Frontend** — Client-side reactive UI powered by `leptos` (`csr`) and compiled to WASM with `trunk`.
- **WebGL2 Liquid Glass Engine** — Framework-agnostic WebGL2 shader runtime (`glass-runtime/`) mounted directly from Leptos via `wasm-bindgen`:
  - Refractive clear & tinted `GlassButton` with hover swell, press scale, and hold-to-drag gel pull
  - Travelling refractive `GlassLens` across segmented `GlassTabs`
  - Flowing-marquee `GlassBadge` drops and radial-bend frosted `GlassCard` surfaces
  - Gooey metaball droplet merge + blue WebGL2 Distortion Wave on the contact form submit button
  - Cosine-palette light-band sweep on Dark / Light theme switch
- **Portfolio & Case Study Sheet** — Full-viewport editorial case study modal with keyboard navigation (`Esc`, `←`, `→`), reading progress bar, live site preview (**Nodesty**), and inline YouTube playback (**What's New in Mineplex? — Music by Hero**).
- **Bilingual & Theme-Aware** — Instant `TR / EN` switching and persisted `Light / Dark` theme with system preference detection.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Application & UI | Rust (`edition = 2021`), [Leptos 0.7](https://leptos.dev/) (`csr`), `wasm-bindgen`, `web-sys` |
| Bundler & Dev Server | [Trunk](https://trunkrs.dev/) (`v0.22+`) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/cli`) |
| Optical Glass & Waves | Vanilla TypeScript + WebGL2 (`glass-runtime/`), bundled via `esbuild` |
| Deployment | Static `dist/` output on [Vercel](https://vercel.com/) (`vercel.json` + `scripts/vercel-build.sh`) |

---

## Project Structure

```text
hero-web/
├── Cargo.toml                 # Rust crate & WASM release profile
├── Trunk.toml                 # Trunk bundler config & pre_build asset hook
├── index.html                 # Trunk entry HTML, Google Fonts & theme init script
├── vercel.json                # Vercel static build configuration
├── styles/
│   └── main.css               # Tailwind v4 entry, design tokens, rails & animations
├── glass-runtime/
│   ├── index.ts               # Zero-React DOM bindings exposed to Rust/WASM
│   ├── engine.ts              # Shared WebGL2 Liquid Glass shader engine
│   ├── dom-snapshot.ts        # DOM-to-Canvas2D texture snapshotter for refraction
│   ├── glass-sweep.ts         # Page distortion wave & cosine light-band controller
│   ├── glass-wave-model.ts    # Wave timeline & kinematics
│   ├── glass-wave-renderer.ts # WebGL2 wave renderer
│   └── glass-gather.ts        # Page gather & ripple effect
├── public/
│   └── images/
│       └── nodesty-preview.png
├── scripts/
│   ├── build-assets.mjs       # Runs Tailwind v4 CLI + esbuild before Cargo/Trunk
│   └── vercel-build.sh        # Installs rustup, wasm32 target & musl Trunk on Vercel
└── src/
    ├── main.rs                # WASM entry point (mount_to_body)
    ├── app.rs                 # AppState (locale, theme, WebGL2 theme sweep)
    ├── data.rs                # Projects, skills, methodology, socials & TR/EN copy
    └── components/
        ├── glass.rs           # Leptos bindings for GlassLayer, GlassLens, GlassBadge & sweeps
        ├── navbar.rs          # Floating frosted navbar, TR/EN GlassTabs & theme switch
        ├── hero.rs            # Hero headline, CTAs & 3 discipline GlassCards
        ├── portfolio.rs       # Filterable project grid (Nodesty + Mineplex YouTube)
        ├── project_modal.rs   # Full-viewport editorial case study sheet
        ├── skills.rs          # Bento skills grid (Figma, Photoshop, FL Studio) & metrics
        ├── about.rs           # Studio bio, monogram & 4-step methodology
        ├── contact.rs         # Interactive inquiry form with gooey droplet & blue sweep
        ├── footer.rs          # Architectural footer
        └── icons.rs           # Inline SVG icon components
```

---

## Local Development

### Prerequisites

- **Rust** (`rustup`) with the `wasm32-unknown-unknown` target
- **Trunk** (`v0.22+`)
- **Node.js** (used only for Tailwind CSS v4 CLI & `esbuild` asset compilation)

```bash
# Add the WebAssembly target
rustup target add wasm32-unknown-unknown

# Install Trunk (or download a prebuilt release binary from trunk-rs/trunk)
cargo install --locked trunk

# Install CSS/JS build tools (Tailwind v4 CLI + esbuild)
npm install
```

### Run Dev Server

```bash
trunk serve
```

The app will be available at `http://127.0.0.1:3000` with live reload on Rust, CSS, and `glass-runtime` changes.

### Production Build

```bash
trunk build --release
```

Outputs a self-contained static bundle into `dist/`.

---

## Deployment (Vercel)

Deployment is configured out of the box via [`vercel.json`](vercel.json) and [`scripts/vercel-build.sh`](scripts/vercel-build.sh):

1. `npm install` installs `@tailwindcss/cli`, `tailwindcss`, and `esbuild`.
2. `scripts/vercel-build.sh` installs `rustup` + `wasm32-unknown-unknown` and downloads the static Linux `musl` Trunk binary.
3. `trunk build --release` runs `scripts/build-assets.mjs` and compiles the Leptos WASM app into `dist/`.

---

## License

All rights reserved © Caner Kaya.
The WebGL2 Liquid Glass engine modules under `glass-runtime/` preserve their respective MIT license notices.
