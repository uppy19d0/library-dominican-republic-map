import type { ProvinceId } from '../types';
export interface MunicipalityBoundary {
    id: string;
    provinceId: ProvinceId;
    name: string;
    path: string;
    bounds: readonly [number, number, number, number];
}
/** Display geometry is a dated cartographic snapshot, not current legal boundaries. */
export declare const MUNICIPALITY_BOUNDARY_SOURCE: Readonly<{
    name: string;
    license: string;
    url: "https://www.geoboundaries.org/api/current/gbOpen/DOM/ADM2/";
    year: 2020;
}>;
export declare function getProvinceBoundaries(provinceId: ProvinceId): readonly MunicipalityBoundary[];
export declare function getProvinceBoundaryAttribution(provinceId: ProvinceId): string;
export declare function getMissingProvinceBoundaries(provinceId: ProvinceId): import("dominican-republic-geodata").Municipality[];
/** Fit actual polygons with padding; negative coordinates and islands are retained. */
export declare function getMunicipalityViewBox(items: readonly MunicipalityBoundary[]): string;
