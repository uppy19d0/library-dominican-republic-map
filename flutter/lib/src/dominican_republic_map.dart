import 'dart:math' as math;

import 'package:flutter/foundation.dart' show setEquals;
import 'package:flutter/widgets.dart';
import 'package:path_drawing/path_drawing.dart';

import 'colors.dart';
import 'data/provinces_data.dart';
import 'models.dart';

final Map<String, Path> _pathCache = <String, Path>{};

Path _pathFor(Province province) =>
    _pathCache.putIfAbsent(province.id, () => parseSvgPathData(province.path));

/// Interactive map of the 32 provinces plus the Distrito Nacional.
///
/// Mirrors the React `DominicanRepublicMap`: selection modes, choropleth data,
/// color overrides and markers. The widget is controlled through
/// [selectedProvinces] / [onSelectionChange], like the React version.
class DominicanRepublicMap extends StatefulWidget {
  const DominicanRepublicMap({
    super.key,
    this.selectionMode = SelectionMode.none,
    this.selectedProvinces = const <String>[],
    this.onSelectionChange,
    this.onProvinceTap,
    this.onProvinceHover,
    this.onMarkerTap,
    this.data = const <String, ProvinceData>{},
    this.colors = const MapColors(),
    this.colorScale = defaultColorScale,
    this.valueMin,
    this.valueMax,
    this.markers = const <MapMarker>[],
    this.strokeWidth = 0.8,
    this.zoomable = true,
    this.minScale = 1,
    this.maxScale = 8,
    this.semanticsLabel = 'Mapa de la República Dominicana',
  });

  final SelectionMode selectionMode;

  /// Currently selected province ids, for example `['DO-01', 'DO-25']`.
  final List<String> selectedProvinces;
  final ValueChanged<List<String>>? onSelectionChange;
  final void Function(Province province)? onProvinceTap;

  /// Called with the hovered province, or null when the pointer leaves.
  final void Function(Province? province)? onProvinceHover;
  final void Function(MapMarker marker)? onMarkerTap;

  /// Per-province data keyed by id (`DO-01`).
  final Map<String, ProvinceData> data;
  final MapColors colors;
  final List<Color> colorScale;
  final double? valueMin;
  final double? valueMax;
  final List<MapMarker> markers;
  final double strokeWidth;
  final bool zoomable;
  final double minScale;
  final double maxScale;
  final String semanticsLabel;

  @override
  State<DominicanRepublicMap> createState() => _DominicanRepublicMapState();
}

class _DominicanRepublicMapState extends State<DominicanRepublicMap> {
  String? _hoveredId;

  ({double min, double max})? get _domain {
    final values = widget.data.values
        .map((d) => d.value)
        .whereType<num>()
        .map((v) => v.toDouble())
        .where((v) => v.isFinite)
        .toList();
    if (values.isEmpty && widget.valueMin == null && widget.valueMax == null) {
      return null;
    }
    final min = widget.valueMin ?? values.reduce(math.min);
    final max = widget.valueMax ?? values.reduce(math.max);
    return (min: min, max: max);
  }

  /// Maps a local position to viewBox space for a given widget [size].
  Offset _toMapSpace(Offset local, Size size) {
    final scale = math.min(size.width / mapWidth, size.height / mapHeight);
    final dx = (size.width - mapWidth * scale) / 2;
    final dy = (size.height - mapHeight * scale) / 2;
    return Offset(
      (local.dx - dx) / scale + mapViewBox[0],
      (local.dy - dy) / scale + mapViewBox[1],
    );
  }

  Province? _hitTest(Offset local, Size size) {
    final point = _toMapSpace(local, size);
    // Later provinces paint on top, so test them first.
    for (final province in provinces.reversed) {
      if (_pathFor(province).contains(point)) return province;
    }
    return null;
  }

  MapMarker? _hitTestMarker(Offset local, Size size) {
    final point = _toMapSpace(local, size);
    for (final marker in widget.markers.reversed) {
      final radius = math.max(marker.size, 10);
      if ((Offset(marker.x, marker.y) - point).distance <= radius) return marker;
    }
    return null;
  }

  void _handleTap(Offset local, Size size) {
    final marker = _hitTestMarker(local, size);
    if (marker != null) {
      widget.onMarkerTap?.call(marker);
      return;
    }
    final province = _hitTest(local, size);
    if (province == null) return;
    if (widget.data[province.id]?.disabled ?? false) return;
    widget.onProvinceTap?.call(province);
    if (widget.selectionMode != SelectionMode.none) {
      widget.onSelectionChange?.call(
        toggleSelection(
          widget.selectedProvinces,
          province.id,
          widget.selectionMode,
        ),
      );
    }
  }

  void _handleHover(Offset local, Size size) {
    final id = _hitTest(local, size)?.id;
    if (id == _hoveredId) return;
    setState(() => _hoveredId = id);
    widget.onProvinceHover?.call(id == null ? null : _provinceById(id));
  }

  Province? _provinceById(String id) {
    for (final p in provinces) {
      if (p.id == id) return p;
    }
    return null;
  }

  @override
  Widget build(BuildContext context) {
    return Semantics(
      label: widget.semanticsLabel,
      child: AspectRatio(
        aspectRatio: mapWidth / mapHeight,
        child: LayoutBuilder(
          builder: (context, constraints) {
            final size = Size(constraints.maxWidth, constraints.maxHeight);
            final map = MouseRegion(
              onHover: (event) => _handleHover(event.localPosition, size),
              onExit: (_) {
                if (_hoveredId == null) return;
                setState(() => _hoveredId = null);
                widget.onProvinceHover?.call(null);
              },
              child: GestureDetector(
                behavior: HitTestBehavior.opaque,
                onTapUp: (details) => _handleTap(details.localPosition, size),
                child: CustomPaint(
                  size: size,
                  painter: _MapPainter(
                    colors: widget.colors,
                    colorScale: widget.colorScale,
                    data: widget.data,
                    domain: _domain,
                    selected: widget.selectedProvinces.toSet(),
                    hoveredId: _hoveredId,
                    markers: widget.markers,
                    strokeWidth: widget.strokeWidth,
                  ),
                ),
              ),
            );
            if (!widget.zoomable) return map;
            return InteractiveViewer(
              minScale: widget.minScale,
              maxScale: widget.maxScale,
              child: map,
            );
          },
        ),
      ),
    );
  }
}

class _MapPainter extends CustomPainter {
  _MapPainter({
    required this.colors,
    required this.colorScale,
    required this.data,
    required this.domain,
    required this.selected,
    required this.hoveredId,
    required this.markers,
    required this.strokeWidth,
  });

  final MapColors colors;
  final List<Color> colorScale;
  final Map<String, ProvinceData> data;
  final ({double min, double max})? domain;
  final Set<String> selected;
  final String? hoveredId;
  final List<MapMarker> markers;
  final double strokeWidth;

  @override
  void paint(Canvas canvas, Size size) {
    final scale = math.min(size.width / mapWidth, size.height / mapHeight);
    canvas
      ..save()
      ..translate(
        (size.width - mapWidth * scale) / 2,
        (size.height - mapHeight * scale) / 2,
      )
      ..scale(scale)
      ..translate(-mapViewBox[0], -mapViewBox[1]);

    final fill = Paint()..style = PaintingStyle.fill;
    final stroke = Paint()
      ..style = PaintingStyle.stroke
      ..strokeWidth = strokeWidth
      ..strokeJoin = StrokeJoin.round
      ..color = colors.defaultStroke;

    for (final province in provinces) {
      final entry = data[province.id];
      fill.color = resolveProvinceFill(
        data: entry,
        domain: domain,
        colorScale: colorScale,
        colors: colors,
        hovered: hoveredId == province.id,
        selected: selected.contains(province.id),
        disabled: entry?.disabled ?? false,
      );
      final path = _pathFor(province);
      canvas
        ..drawPath(path, fill)
        ..drawPath(path, stroke);
    }

    final markerFill = Paint()..style = PaintingStyle.fill;
    final markerStroke = Paint()
      ..style = PaintingStyle.stroke
      ..strokeWidth = 1.5
      ..color = colors.markerStroke;
    for (final marker in markers) {
      markerFill.color = marker.color ?? colors.markerFill;
      final center = Offset(marker.x, marker.y);
      canvas
        ..drawCircle(center, marker.size, markerFill)
        ..drawCircle(center, marker.size, markerStroke);
    }
    canvas.restore();
  }

  @override
  bool shouldRepaint(_MapPainter old) =>
      old.colors != colors ||
      old.colorScale != colorScale ||
      old.data != data ||
      old.domain != domain ||
      old.hoveredId != hoveredId ||
      old.strokeWidth != strokeWidth ||
      old.markers != markers ||
      !setEquals(old.selected, selected);
}
