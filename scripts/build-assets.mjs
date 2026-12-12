import { execFileSync } from "node:child_process";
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

// 2. Bundle the zero-React WebGL2 Liquid Glass runtime
await esbuild.build({
  entryPoints: ["glass-runtime/index.ts"],
  bundle: true,
  minify: true,
  format: "iife",
  target: ["es2020"],
  outfile: "public/glass-runtime.js",
});
