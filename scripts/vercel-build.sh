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

# Ensure a working wasm-opt is available on PATH (fallback cleanly on older GLIBC containers)
if ! command -v wasm-opt >/dev/null 2>&1; then
  for ver in version_131 version_119 version_116; do
    echo "Trying Binaryen ${ver} for wasm-opt..."
    tmp_dir="$(mktemp -d)"
    if curl -fsSL "https://github.com/WebAssembly/binaryen/releases/download/${ver}/binaryen-${ver}-x86_64-linux.tar.gz" \
      | tar -xz -C "$tmp_dir" 2>/dev/null; then
      if "$tmp_dir/binaryen-${ver}/bin/wasm-opt" --version >/dev/null 2>&1; then
        mkdir -p "$HOME/.cargo/bin"
        cp "$tmp_dir/binaryen-${ver}/bin/wasm-opt" "$HOME/.cargo/bin/wasm-opt"
        chmod +x "$HOME/.cargo/bin/wasm-opt"
        rm -rf "$tmp_dir"
        echo "Installed wasm-opt: $(wasm-opt --version)"
        break
      fi
    fi
    rm -rf "$tmp_dir"
  done
fi

echo "Trunk version: $(trunk --version)"
echo "Building Leptos WASM release bundle..."
if command -v wasm-opt >/dev/null 2>&1 && wasm-opt --version >/dev/null 2>&1; then
  trunk build --release
else
  echo "Warning: native wasm-opt unavailable on this container; building without wasm-opt."
  sed -i 's/data-wasm-opt="z"/data-wasm-opt="0"/' index.html
  trunk build --release
fi
