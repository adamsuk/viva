import assert from "node:assert/strict";
import { test } from "node:test";
import { referenceById } from "./model.ts";

test("owasp-ai carries its check date, not Undated", () => {
  const ref = referenceById("owasp-ai");
  assert.notEqual(ref.date, "Undated");
  assert.equal(ref.date, "Checked 4 December 2026");
});
