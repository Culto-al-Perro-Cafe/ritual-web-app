import assert from "node:assert/strict";
import test from "node:test";
import { calculateBrew } from "../src/lib/brew.ts";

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
