import 'dart:ui' show Color;

/// A province of the Dominican Republic.
///
/// Mirrors the `Province` type of the npm package. [path] is the SVG path in
/// the map's viewBox space.
class Province {
  const Province({
    required this.id,
    required this.name,
    required this.code,
    required this.iso,
    required this.region,
    required this.capital,
    required this.abbr,
    required this.path,
  });

  /// ISO 3166-2 identifier, for example `DO-01`.
  final String id;
  final String name;
  final String code;
  final String iso;
  final String region;
  final String capital;
  final String abbr;
  final String path;
}

enum SelectionMode { none, single, multiple }

/// Per-province data: choropleth value, color overrides and state.
class ProvinceData {
  const ProvinceData({
    this.value,
    this.fill,
    this.hoverFill,
    this.selectedFill,
    this.disabledFill,
    this.disabled = false,
    this.label,
    this.metadata,
  });

  final num? value;

  /// Base fill. Overrides the choropleth color for this province.
  final Color? fill;
  final Color? hoverFill;
  final Color? selectedFill;
  final Color? disabledFill;
  final bool disabled;
  final String? label;
  final Map<String, Object?>? metadata;
}

/// Global color palette. Defaults match the React and Web Component versions.
class MapColors {
  const MapColors({
    this.defaultFill = const Color(0xFFC7DFF5),
    this.defaultStroke = const Color(0xFF0F172A),
    this.hoverFill = const Color(0xFF60A5FA),
    this.selectedFill = const Color(0xFF2563EB),
    this.disabledFill = const Color(0xFFE2E8F0),
    this.markerFill = const Color(0xFFEF4444),
    this.markerStroke = const Color(0xFFFFFFFF),
  });

  final Color defaultFill;
  final Color defaultStroke;
  final Color hoverFill;
  final Color selectedFill;
  final Color disabledFill;
  final Color markerFill;
  final Color markerStroke;
}

/// A marker positioned in map viewBox coordinates (the same `x`/`y` space used
/// by the React and Web Component markers).
class MapMarker {
  const MapMarker({
    required this.id,
    required this.x,
    required this.y,
    this.label,
    this.color,
    this.size = 8,
    this.provinceId,
    this.metadata,
  });

  final String id;
  final double x;
  final double y;
  final String? label;
  final Color? color;
  final double size;
  final String? provinceId;
  final Map<String, Object?>? metadata;
}
