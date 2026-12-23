# Flutter

The Flutter package lives in [`flutter/`](../../flutter) and draws the map natively
with a `CustomPainter`. It does **not** use a WebView or the Web Component, so it
works on Android, iOS, web and desktop.

Province geometry is generated from the same `src/data/provinces.json` used by the
React and Web Component packages, so all three render the same map.

## Install

```yaml
dependencies:
  dominican_republic_map:
    git:
      url: https://github.com/uppy19d0/library-dominican-republic-map
      path: flutter
```

## Usage

```dart
import 'package:dominican_republic_map/dominican_republic_map.dart';

class MapPage extends StatefulWidget {
  const MapPage({super.key});
  @override
  State<MapPage> createState() => _MapPageState();
}

class _MapPageState extends State<MapPage> {
  List<String> selected = [];

  @override
  Widget build(BuildContext context) {
    return DominicanRepublicMap(
      selectionMode: SelectionMode.multiple,
      selectedProvinces: selected,
      onSelectionChange: (value) => setState(() => selected = value),
      data: const {
        'DO-01': ProvinceData(value: 90),
        'DO-25': ProvinceData(value: 40),
      },
      colors: const MapColors(selectedFill: Color(0xFF047857)),
    );
  }
}
```

## API mapping

| React / Web Component | Flutter |
| --- | --- |
| `selectionMode="none \| single \| multiple"` | `selectionMode: SelectionMode.none / single / multiple` |
| `selectedProvinces`, `onSelectionChange` | same names, `List<String>` of ids such as `DO-01` |
| `data={{ "DO-01": { value, fill, disabled } }}` | `data: {'DO-01': ProvinceData(value:, fill:, disabled:)}` |
| `colors`, `colorScale`, `valueMin`, `valueMax` | same names (`MapColors`, `List<Color>`) |
| `markers`, `onMarkerClick` | `markers: [MapMarker(...)]`, `onMarkerTap` |
| `onProvinceClick` | `onProvinceTap` |
| `onProvinceEnter` / `onProvinceLeave` | `onProvinceHover(Province?)` (null when leaving) |

Fill priority is the same as in the other packages: disabled, selected, hover,
per-province `fill`, choropleth `value`, default.

## Not in the Flutter package yet

These exist in React / Web Component and are **not** ported:

- Municipal drill-down and `GeoJsonTerritoryMap`
- Built-in popups (use `onProvinceTap` and your own `showModalBottomSheet`/overlay)
- Marker icons other than a colored dot
- Localized zoom controls (pinch and scroll zoom come from `InteractiveViewer`)

## Keeping data in sync

```bash
node scripts/generate-flutter-data.mjs          # regenerate
node scripts/generate-flutter-data.mjs --check  # CI guard
```
