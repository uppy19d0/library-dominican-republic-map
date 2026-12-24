import type { ProvinceData, ProvinceDataValue, ProvinceId } from "../types";
export declare const DEFAULT_ZOOM_CONFIG: {
    readonly minScale: 1;
    readonly maxScale: 8;
    readonly step: 0.35;
    readonly doubleTapFactor: 1.8;
};
export declare const DEFAULT_COLOR_SCALE: readonly ["#dbeafe", "#93c5fd", "#3b82f6", "#1d4ed8", "#1e3a8a"];
export declare function clamp(value: number, min: number, max: number): number;
export declare function isProvinceId(value: string): value is ProvinceId;
export declare function getNumericValues(data?: ProvinceData): number[];
export declare function getDataDomain(data: ProvinceData | undefined, valueMin?: number, valueMax?: number): {
    min: number;
    max: number;
} | null;
export declare function interpolateColor(value: number, min: number, max: number, scale: readonly string[]): string;
export declare function resolveProvinceFill(options: {
    data?: ProvinceDataValue;
    domain: {
        min: number;
        max: number;
    } | null;
    colorScale: readonly string[];
    defaultFill: string;
    hovered: boolean;
    selected: boolean;
    disabled: boolean;
    hoverFill: string;
    selectedFill: string;
    disabledFill: string;
}): string;
export declare function toggleSelection(current: ProvinceId[], id: ProvinceId, mode: "none" | "single" | "multiple"): ProvinceId[];
