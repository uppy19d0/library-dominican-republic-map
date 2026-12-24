import type { Province, ProvinceId } from "../types";
export declare const MAP_NAME: string;
export declare const MAP_NAME_ES: string;
export declare const MAP_VIEW_BOX: string;
export declare const MAP_WIDTH: number;
export declare const MAP_HEIGHT: number;
export declare const PROVINCES: Province[];
export declare const PROVINCE_BY_ID: Record<ProvinceId, Province>;
export declare const PROVINCE_IDS: ProvinceId[];
export declare const REGIONS: string[];
/** Own-property lookup for ids that come from callers (attributes, JSON). */
export declare function lookupProvince(id: unknown): Province | undefined;
export declare function getProvince(id: ProvinceId): Province;
export declare function getProvincesByRegion(region: string): Province[];
export declare function normalizeProvinceSearch(value: string): string;
export declare function findProvinceByName(name: string): Province | undefined;
