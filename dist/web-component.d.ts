import { type CustomTerritory } from './data/territory-geojson';
import type { DominicanRepublicMapProps, MapMarker, MapPopupTarget, ProvinceEvent, ProvinceId, ZoomState, MunicipalityEvent, MunicipalityData, MunicipalityDataValue } from "./types";
type ElementProps = Partial<Omit<DominicanRepublicMapProps, "onMunicipalityClick" | "onFocusedProvinceChange" | "onProvinceClick" | "onProvinceDoubleClick" | "onProvinceEnter" | "onProvinceLeave" | "onSelectionChange" | "onMarkerClick" | "onZoomChange" | "onMapClick" | "onPopupOpen" | "onPopupClose">>;
type CustomLayerProps = {
    territorySource?: unknown;
    territoryData?: MunicipalityData;
    territoryAttribution?: string;
};
export type DominicanRepublicMapElementProps = ElementProps & CustomLayerProps;
export interface DominicanRepublicMapElementEventMap {
    territoryclick: CustomEvent<{
        territory: CustomTerritory;
        data?: MunicipalityDataValue;
    }>;
    territoryerror: CustomEvent<{
        message: string;
    }>;
    provinceviewchange: CustomEvent<{
        provinceId: ProvinceId | null;
    }>;
    municipalityclick: CustomEvent<Omit<MunicipalityEvent, "nativeEvent">>;
    provinceclick: CustomEvent<Omit<ProvinceEvent, "nativeEvent">>;
    provincedoubleclick: CustomEvent<Omit<ProvinceEvent, "nativeEvent">>;
    provinceenter: CustomEvent<Omit<ProvinceEvent, "nativeEvent">>;
    provinceleave: CustomEvent<Omit<ProvinceEvent, "nativeEvent">>;
    selectionchange: CustomEvent<{
        selected: ProvinceId[];
    }>;
    markerclick: CustomEvent<{
        marker: MapMarker;
    }>;
    zoomchange: CustomEvent<ZoomState>;
    mapclick: CustomEvent<{
        x: number;
        y: number;
    }>;
    popupopen: CustomEvent<MapPopupTarget>;
    popupclose: CustomEvent<void>;
}
declare const HTMLElementBase: typeof HTMLElement;
export declare class DominicanRepublicMapElement extends HTMLElementBase {
    static get observedAttributes(): string[];
    private root;
    private props;
    connectedCallback(): void;
    disconnectedCallback(): void;
    attributeChangedCallback(): void;
    set mapProps(value: DominicanRepublicMapElementProps);
    get mapProps(): DominicanRepublicMapElementProps;
    private parseAttributes;
    private render;
}
export declare function registerDominicanRepublicMapElement(tagName?: string): typeof DominicanRepublicMapElement;
declare global {
    interface HTMLElementTagNameMap {
        "dr-map": DominicanRepublicMapElement;
    }
}
export {};
