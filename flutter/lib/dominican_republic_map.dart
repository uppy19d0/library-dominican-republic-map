/// Interactive Dominican Republic province map for Flutter.
library dominican_republic_map;

export 'src/colors.dart'
    show
        defaultColorScale,
        interpolateColor,
        parseHexColor,
        resolveProvinceFill,
        toggleSelection;
export 'src/data/provinces_data.dart'
    show mapHeight, mapName, mapNameEs, mapViewBox, mapWidth, provinces;
export 'src/dominican_republic_map.dart' show DominicanRepublicMap;
export 'src/models.dart';
export 'src/provinces.dart'
    show findProvinceByName, getProvince, getProvincesByRegion, provinceIds, regions;
