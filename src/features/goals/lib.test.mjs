import assert from "node:assert/strict";
import { test } from "node:test";

import { finishedLines, toCard } from "./lib.ts";

const done = (...squares) => toCard(squares.map((square) => ({ square, done: true })));

test("finds finished rows, columns and diagonals", () => {
  assert.deepEqual(finishedLines(done(0, 1, 2, 3, 4)), [[0, 1, 2, 3, 4]]);
  assert.deepEqual(finishedLines(done(1, 6, 11, 16, 21)), [[1, 6, 11, 16, 21]]);
  assert.deepEqual(finishedLines(done(0, 6, 18, 24)), [[0, 6, 12, 18, 24]]);
  assert.deepEqual(finishedLines(done(4, 8, 16, 20)), [[4, 8, 12, 16, 20]]);
});

test("needs every square in the line", () => {
  assert.deepEqual(finishedLines([]), []);
  assert.deepEqual(finishedLines(done(4, 5, 6, 7, 8)), []);
  assert.deepEqual(
    finishedLines(toCard([10, 11, 13, 14].map((s) => ({ square: s, done: s !== 14 })))),
    [],
  );
});

test("a full card has twelve lines, and goals without a square are left out", () => {
  const all = [...Array(25).keys()].filter((square) => square !== 12);
  assert.equal(finishedLines(done(...all, null)).length, 12);
});
