#!/usr/bin/env bash
set -euo pipefail

# Persist Rust toolchain, Cargo deps, target artifacts, Trunk & wasm-opt
# inside node_modules/.cache so Vercel reuses them across deployments.
CACHE_ROOT="$PWD/node_modules/.cache/rust"
export RUSTUP_HOME="$CACHE_ROOT/rustup"
export CARGO_HOME="$CACHE_ROOT/cargo"
export CARGO_TARGET_DIR="$CACHE_ROOT/target"
export XDG_CACHE_HOME="$CACHE_ROOT/xdg-cache"
export CARGO_INCREMENTAL=0
export PATH="$CARGO_HOME/bin:$PATH"

mkdir -p "$RUSTUP_HOME" "$CARGO_HOME/bin" "$CARGO_TARGET_DIR" "$XDG_CACHE_HOME"

if ! command -v rustup >/dev/null 2>&1; then
  echo "Installing rustup (minimal stable toolchain)..."
  curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs \
    | sh -s -- -y --no-modify-path --default-toolchain stable --profile minimal --target wasm32-unknown-unknown
elif ! rustc --version >/dev/null 2>&1; then
  echo "Installing stable toolchain into cached RUSTUP_HOME..."
  rustup set profile minimal
  rustup toolchain install stable --target wasm32-unknown-unknown --no-self-update
  rustup default stable
else
  echo "Using cached rustc: $(rustc --version)"
  if ! rustup target list --installed | grep -qx "wasm32-unknown-unknown"; then
    rustup target add wasm32-unknown-unknown
  fi
fi

if ! command -v trunk >/dev/null 2>&1; then
  echo "Installing Trunk v0.22.2 (static Linux musl binary)..."
  curl -fsSL https://github.com/trunk-rs/trunk/releases/download/v0.22.2/trunk-x86_64-unknown-linux-musl.tar.gz \
    | tar -xz -C "$CARGO_HOME/bin"
  chmod +x "$CARGO_HOME/bin/trunk"
else
  echo "Using cached trunk: $(trunk --version)"
fi

# Cache a working wasm-opt on PATH (fallback cleanly on older GLIBC containers)
if ! command -v wasm-opt >/dev/null 2>&1 || ! wasm-opt --version >/dev/null 2>&1; then
  rm -f "$CARGO_HOME/bin/wasm-opt"
  for ver in version_131 version_119 version_116; do
    echo "Trying Binaryen ${ver} for wasm-opt..."
    tmp_dir="$(mktemp -d)"
    if curl -fsSL --max-time 60 "https://github.com/WebAssembly/binaryen/releases/download/${ver}/binaryen-${ver}-x86_64-linux.tar.gz" \
      | tar -xz -C "$tmp_dir" --wildcards '*/bin/wasm-opt' 2>/dev/null; then
      bin_path="$tmp_dir/binaryen-${ver}/bin/wasm-opt"
      if [ -x "$bin_path" ] && "$bin_path" --version >/dev/null 2>&1; then
        cp "$bin_path" "$CARGO_HOME/bin/wasm-opt"
        chmod +x "$CARGO_HOME/bin/wasm-opt"
        rm -rf "$tmp_dir"
        echo "Installed wasm-opt: $(wasm-opt --version)"
        break
      fi
    fi
    rm -rf "$tmp_dir"
  done
else
  echo "Using cached wasm-opt: $(wasm-opt --version)"
fi

echo "Building Leptos WASM release bundle..."
if command -v wasm-opt >/dev/null 2>&1 && wasm-opt --version >/dev/null 2>&1; then
  trunk build --release
else
  echo "Warning: native wasm-opt unavailable on this container; building without wasm-opt."
  sed -i 's/data-wasm-opt="z"/data-wasm-opt="0"/' index.html
  trunk build --release
fi

# Trim non-essential cache files so Vercel saves/restores the cache quickly
rm -rf "$RUSTUP_HOME/downloads" "$RUSTUP_HOME/tmp" "$CARGO_HOME/registry/cache"
