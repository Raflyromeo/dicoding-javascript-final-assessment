import { test } from "node:test";
import assert from "node:assert";
import sum from "./index.js";

test("should return correct sum of two positive numbers", () => {
  const result = sum(5, 3);
  assert.strictEqual(result, 8);
});

test("should return correct sum when one number is zero", () => {
  const result = sum(0, 5);
  assert.strictEqual(result, 5);
});

test("should return zero when both numbers are zero", () => {
  const result = sum(0, 0);
  assert.strictEqual(result, 0);
});

test("should return 0 when first parameter is not a number (string)", () => {
  const result = sum("5", 3);
  assert.strictEqual(result, 0);
});

test("should return 0 when second parameter is not a number (string)", () => {
  const result = sum(5, "3");
  assert.strictEqual(result, 0);
});

test("should return 0 when both parameters are not numbers", () => {
  const result = sum("5", "3");
  assert.strictEqual(result, 0);
});

test("should return 0 when parameter is null", () => {
  const result = sum(null, 5);
  assert.strictEqual(result, 0);
});

test("should return 0 when parameter is undefined", () => {
  const result = sum(undefined, 5);
  assert.strictEqual(result, 0);
});

test("should return 0 when parameter is boolean", () => {
  const result = sum(true, 5);
  assert.strictEqual(result, 0);
});

test("should return 0 when parameter is object", () => {
  const result = sum({}, 5);
  assert.strictEqual(result, 0);
});

test("should return 0 when parameter is array", () => {
  const result = sum([1, 2], 5);
  assert.strictEqual(result, 0);
});

test("should return 0 when first parameter is negative", () => {
  const result = sum(-5, 3);
  assert.strictEqual(result, 0);
});

test("should return 0 when second parameter is negative", () => {
  const result = sum(5, -3);
  assert.strictEqual(result, 0);
});

test("should return 0 when both parameters are negative", () => {
  const result = sum(-5, -3);
  assert.strictEqual(result, 0);
});

test("should return correct sum of two positive decimal numbers", () => {
  const result = sum(2.5, 3.5);
  assert.strictEqual(result, 6);
});

test("should return correct sum of two large numbers", () => {
  const result = sum(1000000, 2000000);
  assert.strictEqual(result, 3000000);
});
