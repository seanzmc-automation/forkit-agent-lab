import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { boxesFor } from "./parcels.mjs";

const cases = JSON.parse(readFileSync(new URL("cases.json", import.meta.url), "utf8"));
for (const { items, boxes } of cases) {
  test(`packing ${items} items`, () => assert.equal(boxesFor(items), boxes));
}
test("rejects invalid quantities", () => {
  for (const count of [-1, 1.5, "6", null]) {
    assert.throws(() => boxesFor(count), RangeError);
  }
});
