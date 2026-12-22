import test from "node:test";
import assert from "node:assert/strict";
import { greet } from "../../site/lib/greeting.js";

test("greets a person by name", () => {
  assert.equal(greet("Ravi"), "Hello, Ravi!");
});

test("trims extra spaces", () => {
  assert.equal(greet("  Vinay  "), "Hello, Vinay!");
});

test("falls back to the team greeting when the name is blank", () => {
  assert.equal(greet("   "), "Hello, Mile High AI Labs!");
});
