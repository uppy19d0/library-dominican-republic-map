import 'dart:math' as math;

import 'package:dominican_republic_map/dominican_republic_map.dart';
import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:path_drawing/path_drawing.dart';

/// Finds a point that is guaranteed to lie inside [province], in viewBox space.
Offset _interiorPoint(Province province) {
  final path = parseSvgPathData(province.path);
  final bounds = path.getBounds();
  for (var y = bounds.top; y < bounds.bottom; y += 1) {
    for (var x = bounds.left; x < bounds.right; x += 1) {
      if (path.contains(Offset(x, y))) return Offset(x, y);
    }
  }
  throw StateError('No interior point for ${province.id}');
}

void main() {
  testWidgets('tapping a province reports it and toggles selection',
      (tester) async {
    const size = Size(800, 800 * mapHeight / mapWidth);
    List<String>? selection;
    Province? tapped;

    await tester.pumpWidget(
      Directionality(
        textDirection: TextDirection.ltr,
        child: Center(
          child: SizedBox(
            width: size.width,
            height: size.height,
            child: DominicanRepublicMap(
              zoomable: false,
              selectionMode: SelectionMode.single,
              onSelectionChange: (value) => selection = value,
              onProvinceTap: (province) => tapped = province,
            ),
          ),
        ),
      ),
    );

    final target = getProvince('DO-01')!;
    final point = _interiorPoint(target);
    final scale = math.min(size.width / mapWidth, size.height / mapHeight);
    final local = Offset(
      (point.dx - mapViewBox[0]) * scale + (size.width - mapWidth * scale) / 2,
      (point.dy - mapViewBox[1]) * scale + (size.height - mapHeight * scale) / 2,
    );
    final origin = tester.getTopLeft(find.byType(DominicanRepublicMap));

    await tester.tapAt(origin + local);
    await tester.pump();

    expect(tapped?.id, 'DO-01');
    expect(selection, ['DO-01']);
  });

  testWidgets('disabled provinces are not selectable', (tester) async {
    const size = Size(800, 800 * mapHeight / mapWidth);
    List<String>? selection;

    await tester.pumpWidget(
      Directionality(
        textDirection: TextDirection.ltr,
        child: Center(
          child: SizedBox(
            width: size.width,
            height: size.height,
            child: DominicanRepublicMap(
              zoomable: false,
              selectionMode: SelectionMode.single,
              data: const {'DO-01': ProvinceData(disabled: true)},
              onSelectionChange: (value) => selection = value,
            ),
          ),
        ),
      ),
    );

    final point = _interiorPoint(getProvince('DO-01')!);
    final scale = math.min(size.width / mapWidth, size.height / mapHeight);
    final local = Offset(
      (point.dx - mapViewBox[0]) * scale + (size.width - mapWidth * scale) / 2,
      (point.dy - mapViewBox[1]) * scale + (size.height - mapHeight * scale) / 2,
    );
    await tester.tapAt(
      tester.getTopLeft(find.byType(DominicanRepublicMap)) + local,
    );
    await tester.pump();

    expect(selection, isNull);
  });
}
