import { GeoJsonTerritoryMap } from './components/GeoJsonTerritoryMap';
import { parseTerritoryGeoJson, type CustomTerritory } from './data/territory-geojson';
import type { PaletteName } from './utils/palettes';
import { createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { DominicanRepublicMap } from "./components/DominicanRepublicMap";
import type {
  DominicanRepublicMapProps,
  MapMessages,
  MapColors,
  MapMarker,
  MapPopupTarget,
  ProvinceData,
  ProvinceEvent,
  ProvinceId,
  ZoomState,
  MunicipalityEvent,
  MunicipalityData,
  MunicipalityDataValue,
  MunicipalityMessages,
} from "./types";

type SizeAttribute = string | number | undefined;

type ElementProps = Partial<
  Omit<
    DominicanRepublicMapProps,
    | "onMunicipalityClick"
    | "onFocusedProvinceChange"
    | "onProvinceClick"
    | "onProvinceDoubleClick"
    | "onProvinceEnter"
    | "onProvinceLeave"
    | "onSelectionChange"
    | "onMarkerClick"
    | "onZoomChange"
    | "onMapClick"
    | "onPopupOpen"
    | "onPopupClose"
  >
>;

type CustomLayerProps = { territorySource?: unknown; territoryData?: MunicipalityData; territoryAttribution?: string };
export type DominicanRepublicMapElementProps = ElementProps & CustomLayerProps;

export interface DominicanRepublicMapElementEventMap {
  territoryclick: CustomEvent<{ territory: CustomTerritory; data?: MunicipalityDataValue }>;
  territoryerror: CustomEvent<{ message: string }>;
  provinceviewchange: CustomEvent<{ provinceId: ProvinceId | null }>;
  municipalityclick: CustomEvent<Omit<MunicipalityEvent, "nativeEvent">>;
  provinceclick: CustomEvent<Omit<ProvinceEvent, "nativeEvent">>;
  provincedoubleclick: CustomEvent<Omit<ProvinceEvent, "nativeEvent">>;
  provinceenter: CustomEvent<Omit<ProvinceEvent, "nativeEvent">>;
  provinceleave: CustomEvent<Omit<ProvinceEvent, "nativeEvent">>;
  selectionchange: CustomEvent<{ selected: ProvinceId[] }>;
  markerclick: CustomEvent<{ marker: MapMarker }>;
  zoomchange: CustomEvent<ZoomState>;
  mapclick: CustomEvent<{ x: number; y: number }>;
  popupopen: CustomEvent<MapPopupTarget>;
  popupclose: CustomEvent<void>;
}

const OBSERVED_ATTRIBUTES = [
  "aria-label",
  "theme",
  "palette",
  "width",
  "height",
  "selection-mode",
  "show-labels",
  "show-tooltip",
  "show-popup",
  "close-popup-on-map-click",
  "drill-down",
  "focused-province",
  "municipality-data",
  "municipality-messages",
  "territory-source",
  "territory-data",
  "territory-attribution",
  "enable-zoom",
  "show-zoom-controls",
  "animated",
  "default-fill",
  "default-stroke",
  "hover-fill",
  "selected-fill",
  "disabled-fill",
  "value-min",
  "value-max",
  "color-scale",
  "disabled-provinces",
  "selected-provinces",
  "default-selected-provinces",
  "data",
  "markers",
  "colors",
  "messages",
] as const;

const HTMLElementBase = (globalThis.HTMLElement ??
  class {}) as typeof HTMLElement;

function parseBoolean(
  value: string | null,
  fallback?: boolean,
): boolean | undefined {
  if (value == null) return fallback;
  if (value === "" || value === "true") return true;
  if (value === "false") return false;
  return fallback;
}

function parseNumber(value: string | null): number | undefined {
  if (value == null) return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
}

/**
 * Parse a JSON attribute and check its outer shape. A malformed attribute is
 * reported and ignored instead of crashing the whole map. Only the attribute
 * name is logged: values may hold application data.
 */
function parseJsonAttribute<T>(
  element: HTMLElement,
  name: string,
  shape: "array" | "object",
): T | undefined {
  const value = element.getAttribute(name);
  if (!value) return undefined;
  let parsed: unknown;
  try {
    parsed = JSON.parse(value);
  } catch {
    console.error(`[dr-map] Attribute "${name}" is not valid JSON.`);
    return undefined;
  }
  if (parsed === null) return undefined;
  const valid = shape === "array"
    ? Array.isArray(parsed)
    : typeof parsed === "object" && !Array.isArray(parsed);
  if (!valid) {
    console.error(`[dr-map] Attribute "${name}" must be a JSON ${shape}.`);
    return undefined;
  }
  return parsed as T;
}

function parseSize(value: string | null): SizeAttribute {
  if (value == null) return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : value;
}

function parseSelectionMode(
  value: string | null,
): ElementProps["selectionMode"] | undefined {
  if (value === "none" || value === "single" || value === "multiple") {
    return value;
  }
  return undefined;
}

function emitEvent<T>(target: HTMLElement, name: string, detail: T): void {
  target.dispatchEvent(
    new CustomEvent(name, {
      detail,
      bubbles: true,
      composed: true,
    }),
  );
}

export class DominicanRepublicMapElement extends HTMLElementBase {
  static get observedAttributes(): string[] {
    return [...OBSERVED_ATTRIBUTES];
  }

  private root: Root | null = null;
  private props: DominicanRepublicMapElementProps = {};

  connectedCallback(): void {
    if (!this.root) {
      this.root = createRoot(this);
    }
    this.render();
  }

  disconnectedCallback(): void {
    this.root?.unmount();
    this.root = null;
  }

  attributeChangedCallback(): void {
    this.render();
  }

  set mapProps(value: DominicanRepublicMapElementProps) {
    this.props = value;
    this.render();
  }

  get mapProps(): DominicanRepublicMapElementProps {
    return this.props;
  }

  private parseAttributes(): ElementProps {
    const colorScale = this.getAttribute("color-scale");
    const width = this.getAttribute("width");
    const height = this.getAttribute("height");

    return {
      "aria-label": this.getAttribute("aria-label") ?? undefined,
      theme: this.getAttribute("theme") === "dark" ? "dark" : undefined,
      palette: (this.getAttribute("palette") as PaletteName | null) ?? undefined,
      width: parseSize(width),
      height: parseSize(height),
      selectionMode: parseSelectionMode(this.getAttribute("selection-mode")),
      showLabels: parseBoolean(this.getAttribute("show-labels")),
      showTooltip: parseBoolean(this.getAttribute("show-tooltip")),
      showPopup: parseBoolean(this.getAttribute("show-popup")),
      closePopupOnMapClick: parseBoolean(
        this.getAttribute("close-popup-on-map-click"),
      ),
      drillDown: parseBoolean(this.getAttribute("drill-down")),
      focusedProvince: this.hasAttribute("focused-province") ? this.getAttribute("focused-province") as ProvinceId || null : undefined,
      municipalityData: parseJsonAttribute<MunicipalityData>(this, "municipality-data", "object"),
      municipalityMessages: parseJsonAttribute<Partial<MunicipalityMessages>>(this, "municipality-messages", "object"),
      enableZoom: parseBoolean(this.getAttribute("enable-zoom")),
      showZoomControls: parseBoolean(this.getAttribute("show-zoom-controls")),
      animated: parseBoolean(this.getAttribute("animated")),
      defaultFill: this.getAttribute("default-fill") ?? undefined,
      defaultStroke: this.getAttribute("default-stroke") ?? undefined,
      hoverFill: this.getAttribute("hover-fill") ?? undefined,
      selectedFill: this.getAttribute("selected-fill") ?? undefined,
      disabledFill: this.getAttribute("disabled-fill") ?? undefined,
      valueMin: parseNumber(this.getAttribute("value-min")),
      valueMax: parseNumber(this.getAttribute("value-max")),
      colorScale: colorScale
        ? colorScale.split(",").map((entry) => entry.trim())
        : undefined,
      disabledProvinces: parseJsonAttribute<ProvinceId[]>(this, "disabled-provinces", "array"),
      selectedProvinces: parseJsonAttribute<ProvinceId[]>(this, "selected-provinces", "array"),
      defaultSelectedProvinces: parseJsonAttribute<ProvinceId[]>(this, "default-selected-provinces", "array"),
      data: parseJsonAttribute<ProvinceData>(this, "data", "object"),
      markers: parseJsonAttribute<MapMarker[]>(this, "markers", "array"),
      colors: parseJsonAttribute<MapColors>(this, "colors", "object"),
      messages: parseJsonAttribute<Partial<MapMessages>>(this, "messages", "object"),
    };
  }

  private render(): void {
    if (!this.root || !this.isConnected) return;
    const parsed = this.parseAttributes();
    const combined = { ...parsed, ...this.props };
    const attributeSource = this.getAttribute('territory-source');
    if (combined.territorySource !== undefined || attributeSource !== null) {
      try {
        const source = combined.territorySource ?? JSON.parse(attributeSource ?? 'null');
        parseTerritoryGeoJson(source);
        const data = combined.territoryData ?? parseJsonAttribute<MunicipalityData>(this, "territory-data", "object");
        const attribution = combined.territoryAttribution ?? this.getAttribute('territory-attribution') ?? 'Application-owned geometry';
        this.root.render(createElement(GeoJsonTerritoryMap, { source, data, attribution,
          onTerritoryClick: event => emitEvent(this, 'territoryclick', event) }));
      } catch (error) {
        const message = error instanceof Error ? error.message : 'Invalid territory source';
        this.root.render(createElement('p', { role: 'alert' }, message));
        emitEvent(this, 'territoryerror', { message });
      }
      return;
    }

    this.root.render(
      createElement(DominicanRepublicMap, {
        ...combined,
        onProvinceClick: (event) =>
          emitEvent(this, "provinceclick", {
            province: event.province,
            data: event.data,
            municipalities: event.municipalities,
            mainMunicipality: event.mainMunicipality,
          }),
        onProvinceDoubleClick: (event) =>
          emitEvent(this, "provincedoubleclick", {
            province: event.province,
            data: event.data,
            municipalities: event.municipalities,
            mainMunicipality: event.mainMunicipality,
          }),
        onProvinceEnter: (event) =>
          emitEvent(this, "provinceenter", {
            province: event.province,
            data: event.data,
            municipalities: event.municipalities,
            mainMunicipality: event.mainMunicipality,
          }),
        onProvinceLeave: (event) =>
          emitEvent(this, "provinceleave", {
            province: event.province,
            data: event.data,
            municipalities: event.municipalities,
            mainMunicipality: event.mainMunicipality,
          }),
        onSelectionChange: (selected) =>
          emitEvent(this, "selectionchange", { selected }),
        onMarkerClick: ({ marker }) => emitEvent(this, "markerclick", { marker }),
        onMunicipalityClick: ({ municipality, province, data }) => emitEvent(this, "municipalityclick", { municipality, province, data }),
        onFocusedProvinceChange: (provinceId) => emitEvent(this, "provinceviewchange", { provinceId }),
        onZoomChange: (zoom) => emitEvent(this, "zoomchange", zoom),
        onMapClick: (event) =>
          emitEvent(this, "mapclick", { x: event.clientX, y: event.clientY }),
        onPopupOpen: (target) => emitEvent(this, "popupopen", target),
        onPopupClose: () => emitEvent(this, "popupclose", undefined),
      }),
    );
  }
}

export function registerDominicanRepublicMapElement(
  tagName = "dr-map",
): typeof DominicanRepublicMapElement {
  const registry = globalThis.customElements;
  if (!registry) {
    throw new Error(
      "registerDominicanRepublicMapElement can only run in browser environments with customElements support.",
    );
  }
  const existing = registry.get(tagName);
  if (existing) return existing as typeof DominicanRepublicMapElement;
  registry.define(tagName, DominicanRepublicMapElement);
  return DominicanRepublicMapElement;
}

declare global {
  interface HTMLElementTagNameMap {
    "dr-map": DominicanRepublicMapElement;
  }
}
