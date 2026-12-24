import { type PointerEvent as ReactPointerEvent } from "react";
import type { ZoomConfig, ZoomState } from "../types";
interface UseMapGesturesOptions {
    enabled: boolean;
    config: ZoomConfig;
    zoom?: ZoomState;
    onZoomChange?: (zoom: ZoomState) => void;
}
interface Point {
    x: number;
    y: number;
}
/**
 * Keep the scaled map covering its container, so it can never be dragged out
 * of view. At scale 1 the only valid offset is the origin.
 */
export declare function clampPan(zoom: ZoomState, width: number, height: number): ZoomState;
export declare function useMapGestures({ enabled, config, zoom: controlledZoom, onZoomChange, }: UseMapGesturesOptions): {
    containerRef: import("react").RefObject<HTMLDivElement | null>;
    zoom: ZoomState;
    zoomBy: (factor: number, center?: Point) => void;
    resetZoom: () => void;
    gestureHandlers: {
        onPointerDown: (event: ReactPointerEvent) => void;
        onPointerMove: (event: ReactPointerEvent) => void;
        onPointerUp: (event: ReactPointerEvent) => void;
        onPointerCancel: (event: ReactPointerEvent) => void;
    };
};
export declare function mergeZoomConfig(partial?: Partial<ZoomConfig>): ZoomConfig;
export {};
