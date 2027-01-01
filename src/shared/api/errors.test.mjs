import assert from "node:assert/strict";
import { test } from "node:test";

import { ApiRequestError, shouldRetryQuery } from "./errors.ts";

const failed = (status) => new ApiRequestError("Failed", status, "Error");

test("definite answers are not retried", () => {
  for (const status of [400, 401, 403, 404]) {
    assert.equal(shouldRetryQuery(0, failed(status)), false, String(status));
  }
});

test("outages are retried three times", () => {
  for (const error of [
    failed(408),
    failed(429),
    failed(500),
    failed(503),
    new Error("x"),
  ]) {
    assert.equal(shouldRetryQuery(2, error), true);
    assert.equal(shouldRetryQuery(3, error), false);
  }
});
