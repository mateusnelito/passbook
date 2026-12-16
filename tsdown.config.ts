import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["src/index.ts"],

  platform: "node",
  target: "node26",
  format: "esm",

  outDir: "dist",
  clean: true,

  sourcemap: true,
  minify: false,
  treeshake: true,
});
