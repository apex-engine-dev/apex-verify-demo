import { test } from "node:test";
import assert from "node:assert/strict";
import { parseDuration } from "../src/duration.js";

test("hours and minutes", () => {
  assert.equal(parseDuration("1h30m"), 5_400_000);
});

test("minutes only", () => {
  assert.equal(parseDuration("45m"), 2_700_000);
});

test("empty input throws", () => {
  assert.throws(() => parseDuration(""));
});

test("seconds", () => {
  assert.equal(parseDuration("1h30m15s"), 5_415_000);
});

test("unknown units throw", () => {
  assert.throws(() => parseDuration("5x"));
});
