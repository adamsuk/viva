import { test } from "node:test";
import assert from "node:assert/strict";
import { hashFor, routeFromHash } from "./routes.ts";

test("views have hash routes", () => {
  assert.deepEqual(routeFromHash(""), { view: "home", anchor: null });
  assert.deepEqual(routeFromHash("#/guide"), { view: "guide", anchor: null });
  assert.deepEqual(routeFromHash("#map"), { view: "map", anchor: null });
  assert.deepEqual(routeFromHash("#skills"), { view: "skills", anchor: null });
});

test("sections in the guide have anchors", () => {
  assert.deepEqual(routeFromHash("#evidence"), { view: "guide", anchor: "evidence" });
  assert.deepEqual(routeFromHash("#prior-art"), { view: "guide", anchor: "prior-art" });
  assert.deepEqual(routeFromHash("#audit"), { view: "guide", anchor: "audit" });
  assert.deepEqual(routeFromHash("#parts"), { view: "home", anchor: "parts" });
  assert.deepEqual(routeFromHash("#nonsense"), { view: "home", anchor: null });
  // The worked example was removed. Old links land on home.
  assert.deepEqual(routeFromHash("#walk"), { view: "home", anchor: null });
});

test("hashes round trip", () => {
  for (const h of [
    "",
    "#guide",
    "#map",
    "#skills",
    "#parts",
    "#evidence",
    "#prior-art",
    "#variations",
    "#audit",
  ])
    assert.equal(hashFor(routeFromHash(h)), h);
});
