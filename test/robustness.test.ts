import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { DominicanRepublicMap } from "../src/components/DominicanRepublicMap";
import { lookupProvince } from "../src/data";
import { clampPan } from "../src/hooks/useMapGestures";
import type { ProvinceId } from "../src/types";
import { interpolateColor } from "../src/utils/colors";

describe("pan limits", () => {
  it("keeps the scaled map covering its container", () => {
    assert.deepEqual(clampPan({ scale: 2, x: -5000, y: 900 }, 800, 500), { scale: 2, x: -800, y: 0 });
    assert.deepEqual(clampPan({ scale: 2, x: -100, y: -50 }, 800, 500), { scale: 2, x: -100, y: -50 });
    assert.deepEqual(clampPan({ scale: 1, x: 40, y: 40 }, 800, 500), { scale: 1, x: 0, y: 0 });
  });
});

describe("caller-supplied ids", () => {
  it("does not resolve inherited object properties as provinces", () => {
    assert.equal(lookupProvince("DO-25")?.name, "Santiago");
    for (const id of ["constructor", "__proto__", "toString", "DO-99", null, 5]) {
      assert.equal(lookupProvince(id), undefined);
    }
  });

  it("falls back to the country when the focused province is unknown", () => {
    const html = renderToStaticMarkup(
      createElement(DominicanRepublicMap, {
        drillDown: true,
        focusedProvince: "constructor" as ProvinceId,
      }),
    );
    assert.ok(html.includes("DO-25"));
  });
});

describe("color parsing", () => {
  it("rejects partially valid hex colors", () => {
    assert.equal(interpolateColor(5, 0, 10, ["#12zz45", "#ffffff"]), "#ffffff");
  });
});
