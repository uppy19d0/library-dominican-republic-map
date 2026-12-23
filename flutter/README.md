# dominican_republic_map (Flutter)

Interactive Dominican Republic province map for Flutter. Native `CustomPainter`
rendering, no WebView. Part of
[library-dominican-republic-map](https://github.com/uppy19d0/library-dominican-republic-map),
which also ships the React and Web Component versions.

```dart
DominicanRepublicMap(
  selectionMode: SelectionMode.single,
  selectedProvinces: selected,
  onSelectionChange: (value) => setState(() => selected = value),
  data: const {'DO-01': ProvinceData(value: 90)},
)
```

See the [Flutter guide](../docs/frameworks/flutter.md) for the full API mapping and
current limitations, and [`example/`](./example) for a runnable app.

Province data in `lib/src/data/provinces_data.dart` is generated; do not edit it.
Run `node scripts/generate-flutter-data.mjs` from the repository root.
