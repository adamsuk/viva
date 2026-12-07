import { test } from "node:test";
import assert from "node:assert/strict";
import { GAPS, OPEN_GROUND, TOOLS, TOOLS_CHECKED } from "./model.ts";

const find = (name: string) => {
  const t = TOOLS.find((x) => x.name === name);
  assert.ok(t, name);
  return t;
};

test("know-code is recorded as a hard gate", () => {
  const t = find("know-code");
  assert.equal(t.url, "https://github.com/chtnnh/know-code");
  assert.match(t.what, /hard gate/);
  assert.match(t.what, /practice/);
  assert.equal(t.evidence, "None published.");
  assert.deepEqual(
    t.fits.map((f) => [f.rec, f.fit]),
    [["one-small-question", "Partial"]],
  );
  assert.match(t.fits[0].note, /hard gate/);
});

test("Quiz Gate (pasar6987) is recorded", () => {
  const t = find("Quiz Gate (pasar6987)");
  assert.equal(t.url, "https://github.com/pasar6987/quiz-gate");
  assert.equal(t.evidence, "None published.");
  assert.deepEqual(
    t.fits.map((f) => [f.rec, f.fit]),
    [["one-small-question", "Partial"]],
  );
  assert.match(t.fits[0].note, /required merge check/);
});

test("pr-quiz (dkamm) is recorded without a merge-block claim", () => {
  const t = find("pr-quiz (dkamm)");
  assert.equal(t.url, "https://github.com/dkamm/pr-quiz");
  assert.equal(t.evidence, "None published.");
  assert.deepEqual(
    t.fits.map((f) => [f.rec, f.fit]),
    [["quiz-reviewers", "Partial"]],
  );
  assert.doesNotMatch(t.what + t.fits[0].note, /block/i);
});

test("the check date and open-ground count moved", () => {
  assert.equal(TOOLS_CHECKED, "26 November 2026");
  assert.ok(
    OPEN_GROUND.includes(
      "Quiz gates at merge time are crowded. Eight tools were found, and none has published evidence.",
    ),
  );
});

test("GAPS is unchanged", () => {
  assert.deepEqual(Object.values(GAPS), [
    "No tool found asks the people who post AI review comments a question.",
    "No tool found builds a private, longitudinal map from many small checks. Gater tracks team performance, the opposite.",
    "No tool found reports understanding by area of code rather than by person.",
    "No comprehension gate has published evidence that it changes defects, learning, or review quality.",
    "Approval drift is measured in research only.",
    "No tool found turns a thin area into a next step."
  ]);
});
