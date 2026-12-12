#!/usr/bin/env bash
set -euo pipefail

export PATH="$HOME/.cargo/bin:$PATH"

if ! command -v rustup >/dev/null 2>&1; then
  echo "Installing rustup..."
  curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh -s -- -y --default-toolchain stable --profile minimal
  export PATH="$HOME/.cargo/bin:$PATH"
fi

rustup target add wasm32-unknown-unknown

if ! command -v trunk >/dev/null 2>&1; then
  echo "Installing Trunk v0.22.2 (static Linux musl binary)..."
  mkdir -p "$HOME/.cargo/bin"
  curl -fsSL https://github.com/trunk-rs/trunk/releases/download/v0.22.2/trunk-x86_64-unknown-linux-musl.tar.gz \
    | tar -xz -C "$HOME/.cargo/bin"
  chmod +x "$HOME/.cargo/bin/trunk"
fi

echo "Trunk version: $(trunk --version)"
echo "Building Leptos WASM release bundle..."
trunk build --release
