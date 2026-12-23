import 'package:dominican_republic_map/dominican_republic_map.dart';
import 'package:flutter/widgets.dart';

void main() => runApp(const ExampleApp());

class ExampleApp extends StatelessWidget {
  const ExampleApp({super.key});

  @override
  Widget build(BuildContext context) => WidgetsApp(
        color: const Color(0xFF2563EB),
        debugShowCheckedModeBanner: false,
        home: const ExamplePage(),
        pageRouteBuilder: <T>(settings, builder) => PageRouteBuilder<T>(
          settings: settings,
          pageBuilder: (context, _, __) => builder(context),
        ),
      );
}

class ExamplePage extends StatefulWidget {
  const ExamplePage({super.key});

  @override
  State<ExamplePage> createState() => _ExamplePageState();
}

class _ExamplePageState extends State<ExamplePage> {
  List<String> _selected = <String>[];

  // Choropleth values, keyed by province id.
  static const _data = <String, ProvinceData>{
    'DO-01': ProvinceData(value: 90),
    'DO-25': ProvinceData(value: 60),
    'DO-23': ProvinceData(value: 30),
  };

  @override
  Widget build(BuildContext context) {
    final names = _selected.map((id) => getProvince(id)?.name ?? id).join(', ');
    return Container(
      color: const Color(0xFFFFFFFF),
      padding: const EdgeInsets.all(16),
      child: Column(
        children: [
          Expanded(
            child: DominicanRepublicMap(
              selectionMode: SelectionMode.multiple,
              selectedProvinces: _selected,
              onSelectionChange: (value) => setState(() => _selected = value),
              data: _data,
              markers: const [
                MapMarker(id: 'sdq', x: 450, y: 340, label: 'Santo Domingo'),
              ],
            ),
          ),
          Text(
            names.isEmpty ? 'Tap a province' : names,
            style: const TextStyle(color: Color(0xFF0F172A), fontSize: 16),
          ),
        ],
      ),
    );
  }
}
