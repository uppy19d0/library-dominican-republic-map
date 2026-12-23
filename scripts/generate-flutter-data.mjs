#!/usr/bin/env node
// Generates the Flutter province dataset from the single source of truth
// (src/data/provinces.json) so the React, Web Component and Flutter packages
// never drift apart.
//
//   node scripts/generate-flutter-data.mjs          # write the file
//   node scripts/generate-flutter-data.mjs --check  # fail if it is out of date

import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const source = resolve(root, "src/data/provinces.json");
const target = resolve(root, "flutter/lib/src/data/provinces_data.dart");

const data = JSON.parse(readFileSync(source, "utf8"));

const dartString = (value) =>
  `'${String(value).replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/\$/g, "\\$")}'`;

const viewBox = data.viewBox.split(/\s+/).map(Number);
if (viewBox.length !== 4 || viewBox.some((n) => !Number.isFinite(n))) {
  throw new Error(`Unexpected viewBox: ${data.viewBox}`);
}

const provinces = data.provinces
  .map(
    (p) => `  Province(
    id: ${dartString(p.id)},
    name: ${dartString(p.name)},
    code: ${dartString(p.code)},
    iso: ${dartString(p.iso)},
    region: ${dartString(p.region)},
    capital: ${dartString(p.capital)},
    abbr: ${dartString(p.abbr)},
    path: ${dartString(p.path)},
  ),`,
  )
  .join("\n");

const output = `// GENERATED FILE - DO NOT EDIT.
// Source: src/data/provinces.json
// Regenerate with: node scripts/generate-flutter-data.mjs

import '../models.dart';

const String mapName = ${dartString(data.name)};
const String mapNameEs = ${dartString(data.nameEs)};

/// SVG viewBox of the map: minX, minY, width, height.
const List<double> mapViewBox = <double>[${viewBox.join(", ")}];
const double mapWidth = ${data.width};
const double mapHeight = ${data.height};

const List<Province> provinces = <Province>[
${provinces}
];
`;

if (process.argv.includes("--check")) {
  const current = existsSync(target) ? readFileSync(target, "utf8") : "";
  if (current !== output) {
    console.error(
      "flutter/lib/src/data/provinces_data.dart is out of date. Run: node scripts/generate-flutter-data.mjs",
    );
    process.exit(1);
  }
  console.log("Flutter province data is up to date.");
} else {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, output);
  console.log(`Wrote ${provinces.split("Province(").length - 1} provinces to ${target}`);
}
