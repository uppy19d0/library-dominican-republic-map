/** A separate, application-owned layer; never merges custom geometry into official data. */
export interface CustomTerritory {
    id: string;
    name: string;
    level: 'province' | 'municipality';
    provinceId?: string;
    path: string;
    bounds: readonly [number, number, number, number];
}
export interface TerritoryDataset {
    territories: readonly CustomTerritory[];
}
/** Validate a bounded GeoJSON FeatureCollection of WGS84 Polygon/MultiPolygon features. */
export declare function parseTerritoryGeoJson(input: unknown): TerritoryDataset;
export declare function getTerritoryViewBox(territories: readonly CustomTerritory[]): string;
