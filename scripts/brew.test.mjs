import assert from "node:assert/strict";
import test from "node:test";
import {
  aeroRatio,
  batchPlan,
  calculateBrew,
  parseBrewLink,
  scalePour,
} from "../src/lib/brew.ts";

test("switching methods keeps the measured water instead of reusing rounded coffee", () => {
  const input = { field: "water", value: "300" };
  assert.equal(calculateBrew(input, 16).coffee, "18.8");
  const press = calculateBrew(input, 15);
  assert.equal(press.water, "300");
  assert.equal(Number(press.coffee), 20);
});

test("a custom ratio uses the full coffee measurement", () => {
  const input = { field: "coffee", value: "15.25" };
  const result = calculateBrew(input, 16.5);
  assert.equal(result.coffee, "15.25");
  assert.equal(result.water, "251.6");
});

test("an invalid ratio clears only the derived value", () => {
  for (const ratio of [9, 21, NaN]) {
    const result = calculateBrew({ field: "water", value: "300" }, ratio);
    assert.equal(result.validRatio, false);
    assert.equal(result.amountError, false);
    assert.equal(result.coffee, "");
    assert.equal(result.water, "300");
  }
});

test("invalid amounts never leave a calculated result", () => {
  for (const value of ["", "0", "-1", "Infinity"]) {
    const result = calculateBrew({ field: "coffee", value }, 16);
    assert.equal(result.amountError, true);
    assert.equal(result.validRatio, true);
    assert.equal(result.water, "");
    assert.equal(result.valid, false);
  }
});

test("all recipe links preserve exact weights, including the repeating AeroPress ratio", () => {
  for (const [method, coffee, water] of [
    ["v60", 20, 320],
    ["aeropress", 15, 230],
    ["frenchPress", 30, 450],
  ]) {
    const brew = parseBrewLink(
      new URLSearchParams({ method, coffee, water }).toString(),
    );
    assert.equal(brew.method, method);
    assert.equal(Number(brew.coffee), coffee);
    assert.equal(Number(brew.water), water);
    assert.equal(brew.ratio, water / coffee);
  }
});

test("scaled pours keep the water input and round only intermediate scale readings", () => {
  const brew = parseBrewLink("?method=v60&field=water&water=400&ratio=16");
  assert.deepEqual(
    [50, 160, 240, 320].map((g) => scalePour(g, 320, brew.water)),
    ["62.5", "200", "300", "400"],
  );
  assert.equal(scalePour(320, 320, "400.25"), "400.25");
  assert.equal(parseBrewLink("?method=v60&water=100&coffee=0"), null);
});

test("AeroPress preset and recipe use the same exact ratio", () => {
  assert.equal(
    Number(calculateBrew({ field: "coffee", value: "15" }, aeroRatio).water),
    230,
  );
});
test("split oversized brews without exceeding usable capacity", () => {
  assert.deepEqual(batchPlan("30", "450", 230).groups, [
    { from: 1, to: 2, coffee: "15", water: "225" },
  ]);
  assert.equal(batchPlan("30", "450", 450).count, 1);
  assert.equal(batchPlan("30", "450", 0).groups.length, 0);
  assert.deepEqual(batchPlan("30", "460", 180).groups, [
    { from: 1, to: 2, coffee: "10", water: "153.3" },
    { from: 3, to: 3, coffee: "10", water: "153.4" },
  ]);
});
test("rounding distributes spare tenths without losing water or exceeding capacity", () => {
  for (const target of [400, 400.25, 460, 721, 865.9]) {
    for (const limit of [100, 150, 200, 240, Infinity]) {
      const { groups } = batchPlan("31.3", String(target), limit);
      const sum = (field) =>
        groups.reduce((n, g) => n + (g.to - g.from + 1) * Number(g[field]), 0);
      assert.ok(Math.abs(sum("water") - target) < 1e-7);
      assert.ok(Math.abs(sum("coffee") - 31.3) < 1e-7);
      assert.ok(groups.every((g) => Number(g.water) <= limit));
    }
  }
});
test("recipe links keep the manual water, ratio and brewer capacity", () => {
  const brew = parseBrewLink(
    "?method=aeropress&water=450&field=water&ratio=15&capacity=240",
  );
  assert.equal(brew.input.field, "water");
  assert.equal(brew.water, "450");
  assert.equal(brew.capacity, "240");
  assert.equal(
    parseBrewLink("?method=v60&coffee=20&ratio=16&capacity=-1").capacity,
    "",
  );
});
