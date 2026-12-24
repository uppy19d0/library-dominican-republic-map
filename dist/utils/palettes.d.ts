import type { ProvinceData } from "../types";
/** Built-in sequential color scales (low → high), selectable by name. */
export declare const MAP_PALETTES: {
    readonly blue: readonly ["#dbeafe", "#93c5fd", "#3b82f6", "#1d4ed8", "#1e3a8a"];
    readonly teal: readonly ["#ccfbf1", "#5eead4", "#14b8a6", "#0f766e", "#134e4a"];
    readonly green: readonly ["#dcfce7", "#86efac", "#22c55e", "#15803d", "#14532d"];
    readonly amber: readonly ["#fef3c7", "#fcd34d", "#f59e0b", "#b45309", "#78350f"];
    readonly rose: readonly ["#ffe4e6", "#fda4af", "#f43f5e", "#be123c", "#881337"];
    readonly purple: readonly ["#f3e8ff", "#d8b4fe", "#a855f7", "#7e22ce", "#581c87"];
    readonly indigo: readonly ["#e0e7ff", "#a5b4fc", "#6366f1", "#4338ca", "#312e81"];
    readonly slate: readonly ["#f1f5f9", "#cbd5e1", "#94a3b8", "#475569", "#1e293b"];
};
export type PaletteName = keyof typeof MAP_PALETTES;
/** Resolve a palette name (or a custom scale) to a color scale. */
export declare function resolvePalette(palette: PaletteName | readonly string[] | undefined): readonly string[] | undefined;
/**
 * Build per-province color data from a region → color map. Regions use the
 * `region` field of {@link PROVINCES} (e.g. "Cibao Norte", "Ozama"). Provinces
 * whose region is not in the map are left untouched.
 *
 * ```ts
 * data={colorByRegion({ "Cibao Norte": "#2563eb", "Ozama": "#f59e0b" })}
 * ```
 */
export declare function colorByRegion(regionColors: Record<string, string>): ProvinceData;
