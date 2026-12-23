import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts", "src/element.ts", "src/geodata.ts"],
  format: ["esm", "cjs"],
  // Declarations are emitted by `tsc -p tsconfig.dts.json` in the build script;
  // rollup-plugin-dts (tsup's `dts`) needs the TS compiler JS API, which the
  // pinned TypeScript 7 does not expose.
  dts: false,
  // Output is not minified; maps would only duplicate the bundled geometry.
  sourcemap: false,
  clean: true,
  external: ["react", "react-dom", "react-dom/client", "react/jsx-runtime"],
  treeshake: true,
  splitting: false,
  minify: false,
  target: "es2020",
});
