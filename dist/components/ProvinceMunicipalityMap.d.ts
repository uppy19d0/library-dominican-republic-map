import type { MunicipalityData, MunicipalityEvent, MunicipalityMessages, MapColors, Province } from '../types';
export declare function ProvinceMunicipalityMap({ province, onBack, onMunicipalityClick, data, messages, colors, theme }: {
    province: Province;
    onBack: () => void;
    onMunicipalityClick?: (event: MunicipalityEvent) => void;
    data?: MunicipalityData;
    messages?: Partial<MunicipalityMessages>;
    colors?: MapColors;
    theme?: "light" | "dark";
}): import("react").JSX.Element;
