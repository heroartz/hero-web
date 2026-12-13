import { execFileSync } from "node:child_process";
import fs from "node:fs";
import esbuild from "esbuild";

// 1. Compile Tailwind CSS v4 from styles/main.css + src/**/*.rs
execFileSync(
  process.execPath,
  [
    "./node_modules/@tailwindcss/cli/dist/index.mjs",
    "-i",
    "styles/main.css",
    "-o",
    "styles/output.css",
    "--minify",
  ],
  { stdio: "inherit" }
);

// 2. Clean previous glass runtime output so hashed chunks never accumulate
fs.rmSync("public/glass", { recursive: true, force: true });
fs.rmSync("public/glass-runtime.js", { force: true });

// 3. Bundle & code-split the zero-React WebGL2 Liquid Glass runtime
//    - public/glass/index.js: core GlassLayer + GlassLens (initial paint)
//    - public/glass/sweep-runtime-*.js: lazy WebGL2 sweep & distortion wave chunk
await esbuild.build({
  entryPoints: ["glass-runtime/index.ts"],
  bundle: true,
  minify: true,
  splitting: true,
  treeShaking: true,
  format: "esm",
  target: ["es2020"],
  outdir: "public/glass",
  chunkNames: "[name]-[hash]",
});
