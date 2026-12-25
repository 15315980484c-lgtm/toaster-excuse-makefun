import { test } from "node:test";
import assert from "node:assert/strict";
import { LINE } from "./main.ts";

test("LINE is a single non-empty line within 160 characters", () => {
  assert.equal(typeof LINE, "string");
  assert.ok(LINE.trim().length > 0, "LINE must be non-empty");
  assert.ok(LINE.length >= 1 && LINE.length <= 160, `LINE length ${LINE.length} must be 1-160`);
  assert.ok(!LINE.includes("\n") && !LINE.includes("\r"), "LINE must be a single line");
});
