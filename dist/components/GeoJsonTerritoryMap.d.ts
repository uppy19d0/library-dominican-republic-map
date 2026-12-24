import { type CustomTerritory } from '../data/territory-geojson';
import type { MunicipalityData, MunicipalityDataValue } from '../types';
export interface GeoJsonTerritoryMapProps {
    /** Application-owned bounded FeatureCollection. It is validated before rendering. */
    source: unknown;
    data?: MunicipalityData;
    attribution: string;
    className?: string;
    messages?: Partial<{
        back: string;
        instruction: string;
        empty: string;
        label: string;
    }>;
    onTerritoryClick?: (event: {
        territory: CustomTerritory;
        data?: MunicipalityDataValue;
    }) => void;
}
export declare function GeoJsonTerritoryMap({ source, ...props }: GeoJsonTerritoryMapProps): import("react").JSX.Element;
