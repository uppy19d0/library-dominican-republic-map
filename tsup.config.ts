import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts", "src/element.ts", "src/geodata.ts"],
  format: ["esm", "cjs"],
  dts: true,
  // Output is not minified; maps would only duplicate the bundled geometry.
  sourcemap: false,
  clean: true,
  external: ["react", "react-dom", "react-dom/client", "react/jsx-runtime"],
  treeshake: true,
  splitting: false,
  minify: false,
  target: "es2020",
});
