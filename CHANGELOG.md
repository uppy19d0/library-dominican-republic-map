# Changelog

## 1.5.1

- Add the demo GIF to the README (shown on npm).

## 1.5.0

- New `theme` prop (`"light" | "dark"`) on the React component and a `theme`
  attribute on the web component. The palette lives entirely in CSS variables
  with a dark preset; province, marker and municipality default fills/strokes
  are theme-aware, so dark mode is readable out of the box. Developer colors
  (`colors`, `defaultFill`, per-province `data[id].fill`, `colorScale`) always
  win; usability and layout are unchanged.
- Named palettes: `MAP_PALETTES` (blue, teal, green, amber, rose, purple,
  indigo, slate) selectable via the new `palette` prop / attribute.
- `colorByRegion(regionColors)` builds per-province fills from a region → color
  map, using the `region` field of `PROVINCES`.
- The zoom controls are grouped into one pill with hairline dividers.
- Build: declarations are generated with `tsc` (the pinned TypeScript 7 is not
  compatible with rollup-plugin-dts), so the package builds and publishes again.
- Zoom buttons now zoom around the visible center instead of the top-left corner.
- Panning is limited so the map can no longer be dragged out of view.
- Keyboard tooltips and popups follow the province while zoomed and in custom-height containers.
- `findProvinceByName("Santo Domingo")` returns the province (DO-32) instead of the Distrito Nacional.
- `onPopupClose` fires once per close (it fired twice under React StrictMode).
- Malformed Web Component attributes are reported and ignored instead of crashing the map; attribute values are no longer written to the console.
- Unknown `focusedProvince` / marker `provinceId` values never resolve to inherited object properties.
- Security: examples require Vite 6.4.6 or later (CVE-2026-140097) and the React example no longer exposes its dev server to the network. CI audits example dependencies.
- Smaller npm package: source maps, demo files and images are no longer published.
- Remove the duplicated standalone demo and an unused screenshot.
- The Flutter package moved to its own repository; React Native gets a separate package too. `src/data/provinces.json` remains the source of their geometry.

## 1.4.2

- Preserve Web Component auto-registration when a bundler tree-shakes an element-only import.

- Make municipal drill-down opt-in in the Interactive Preview, with parameters, application values and release guidance.
- Serve the preview runtime from the locked build rather than remote `@latest` imports.

- Document package runtime permissions, supply-chain verification and scanner limitations.
- Gate CI/publication on reviewed artifact contents and add regression checks for packaging risks.
- Keep reviewed dependency update automation and preserve existing runtime APIs.


## 1.4.1

- Fix Matanzas selection in Peravia by adding its licensed historical display polygon.
- Replace Peravia display geometry with a consistent attributed HDX supplement; exclude Matanzas from Baní to avoid overlapping selections.
- Pin the source archive and verify topology, containment and coverage during generation.

## 1.4.0

- Add municipality application data, event payloads, controlled province navigation and localized detail messages.
- Redesign municipal selection with responsive map/list layouts, values and selection summaries.
- Add a separate bounded GeoJSON territory layer for custom provinces and municipalities, React and Web Components.
- Validate parent IDs, feature/position limits, supported geometry and finite coordinates; retain explicit source attribution.
- Preserve default national behavior and prevent hidden province popups from reappearing after drill-down.

## 1.3.0

- Add opt-in React/Web Component province drill-down with fitted municipal polygons, keyboard selection, events and a back button.
- Include attributed CC BY 4.0 geometry representing 2020: 154 joined polygons, with four missing boundaries explicitly disclosed.
- Include release workflow hardening, dependency signature verification and explicit bootstrap dispatch for the first staged release.
