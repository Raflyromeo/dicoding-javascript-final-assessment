import { test } from "node:test";
import assert from "node:assert";
import { sum } from "./index.js";

test("sum should return the correct sum of two positive numbers", () => {
  const result = sum(2, 3);
  assert.strictEqual(result, 5);
});

test("sum should return the correct sum of two negative numbers", () => {
  const result = sum(-2, -3);
  assert.strictEqual(result, -5);
});

test("sum should return the correct sum of positive and negative numbers", () => {
  const result = sum(5, -3);
  assert.strictEqual(result, 2);
});

test("sum should return the correct sum when one number is zero", () => {
  const result = sum(0, 5);
  assert.strictEqual(result, 5);
});

test("sum should return zero when both numbers are zero", () => {
  const result = sum(0, 0);
  assert.strictEqual(result, 0);
});
